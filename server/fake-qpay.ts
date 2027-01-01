import { createServer } from "node:http";

/** Answers like QPay's Merchant V2 API, for tests and local work. Payments are added by hand. */
export async function fakeQPay() {
  const invoices = new Map<string, { amount: number; callback: string }>();
  const rows = new Map<string, object[]>();
  const server = createServer(async (request, response) => {
    let text = "";
    for await (const chunk of request) text += chunk;
    const body = text ? JSON.parse(text) : {};
    const reply = (value: unknown, status = 200) => {
      response.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(value));
    };
    const basic = `Basic ${Buffer.from("shop:secret").toString("base64")}`;
    if (request.url === "/v2/auth/token") {
      return request.headers.authorization === basic ? reply({ access_token: "t" }) : reply({}, 401);
    }
    if (request.headers.authorization !== "Bearer t") return reply({}, 401);
    if (request.url === "/v2/invoice") {
      const id = `inv-${invoices.size + 1}`;
      invoices.set(id, { amount: body.amount, callback: body.callback_url });
      return reply({ invoice_id: id, qr_text: "q", qr_image: pixel, urls: [{ name: "Khan bank", link: "khanbank://q?x=1" }] });
    }
    if (request.url === "/v2/payment/check") {
      const found = rows.get(body.object_id) ?? [];
      return reply({ count: found.length, rows: found });
    }
    reply({}, 404);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as { port: number };
  return {
    invoices,
    settings: { url: `http://127.0.0.1:${port}`, username: "shop", password: "secret", invoiceCode: "TEST" },
    pay(id: string, amount: number, status = "PAID") {
      const row = { payment_status: status, payment_amount: amount.toFixed(2), payment_currency: "MNT" };
      rows.set(id, [...(rows.get(id) ?? []), row]);
    },
    close: () => server.close(),
  };
}

const pixel = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";
