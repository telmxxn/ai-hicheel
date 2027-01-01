export interface Invoice {
  id: string;
  /** PNG, base64. */
  image: string;
  banks: { name: string; link: string }[];
}

export interface QPay {
  createInvoice(order: { id: string; description: string; amount: number; callback: string }): Promise<Invoice>;
  /** Total paid on the invoice, in tugrug. */
  paid(invoiceId: string): Promise<number>;
}

interface Settings {
  url: string;
  username: string;
  password: string;
  invoiceCode: string;
}

interface Check {
  rows?: { payment_status: string; payment_amount: string | number; payment_currency?: string }[];
}

/** QPay Merchant V2: https://developer.qpay.mn/mn/docs/merchant?version=2.0.0 */
export function createQPay({ url, username, password, invoiceCode }: Settings): QPay {
  let token: { value: string; expires: number } | undefined;

  async function send<T>(path: string, authorization: string, body?: object): Promise<T> {
    const response = await fetch(`${url}/v2/${path}`, {
      method: "POST",
      headers: { authorization, "content-type": "application/json" },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) throw new Error(`QPay ${path}: ${response.status} ${(await response.text()).slice(0, 300)}`);
    return response.json() as Promise<T>;
  }

  async function call<T>(path: string, body: object) {
    if (!token || token.expires < Date.now()) {
      const basic = Buffer.from(`${username}:${password}`).toString("base64");
      const { access_token } = await send<{ access_token: string }>("auth/token", `Basic ${basic}`);
      // Tokens last a day by default; a new one each half hour is well inside that.
      token = { value: access_token, expires: Date.now() + 30 * 60_000 };
    }
    return send<T>(path, `Bearer ${token.value}`, body);
  }

  return {
    async createInvoice({ id, description, amount, callback }) {
      const invoice = await call<{ invoice_id: string; qr_image: string; urls?: Invoice["banks"] }>("invoice", {
        invoice_code: invoiceCode,
        sender_invoice_no: id,
        invoice_receiver_code: "terminal",
        invoice_description: description,
        amount,
        callback_url: callback,
      });
      return {
        id: invoice.invoice_id,
        image: invoice.qr_image,
        banks: (invoice.urls ?? []).map(({ name, link }) => ({ name, link })),
      };
    },
    async paid(invoiceId) {
      const { rows = [] } = await call<Check>("payment/check", {
        object_type: "INVOICE",
        object_id: invoiceId,
        offset: { page_number: 1, page_limit: 100 },
      });
      return rows
        .filter((row) => row.payment_status === "PAID" && (row.payment_currency ?? "MNT") === "MNT")
        .reduce((total, row) => total + Number(row.payment_amount), 0);
    },
  };
}
