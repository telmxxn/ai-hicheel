import type { LessonContent } from "../src/data/courses.ts";
import type { Invoice, QPay } from "./qpay.ts";

export interface Store {
  get(key: string): Promise<unknown>;
  set(key: string, value: unknown): Promise<unknown>;
  list(prefix: string): Promise<string[]>;
}

export interface Product {
  title: string;
  price: number;
  content: LessonContent;
}

interface Order {
  id: string;
  user: string;
  lesson: string;
  amount: number;
  invoice: Invoice;
  created: number;
}

interface Options {
  store: Store;
  /** Missing until the merchant account is connected; nothing can be bought without it. */
  qpay?: QPay;
  /** Lessons that are written and for sale, by "course/lesson". */
  products: Record<string, Product>;
  /** The user's id, or undefined when the token is not valid. */
  verify(token: string): Promise<string | undefined>;
  /** The website, which is the only page allowed to call this. */
  origin: string;
}

const reuseFor = 60 * 60_000;

export function createApi({ store, qpay, products, verify, origin }: Options) {
  const headers = {
    "access-control-allow-origin": origin,
    "access-control-allow-headers": "authorization, content-type",
    "access-control-max-age": "86400",
    "cache-control": "no-store",
    vary: "origin",
  };
  const json = (body: unknown, status = 200) => Response.json(body, { status, headers });
  const fail = (error: string, status: number) => json({ error }, status);

  const find = (lesson: string) => (Object.hasOwn(products, lesson) ? products[lesson] : undefined);
  const owns = async (user: string, lesson: string) => !!(await store.get(`paid/${user}/${lesson}`));

  /** Asks QPay itself, so neither the browser nor a forged callback can unlock a lesson. */
  async function settle(order: Order, qpay: QPay) {
    if (await owns(order.user, order.lesson)) return true;
    if ((await qpay.paid(order.invoice.id)) < order.amount) return false;
    await store.set(`paid/${order.user}/${order.lesson}`, { order: order.id, amount: order.amount, at: Date.now() });
    return true;
  }

  async function buy(user: string, lesson: string, product: Product, qpay: QPay, base: string) {
    if (await owns(user, lesson)) return json({ paid: true });

    // Opening the page again shows the same QR, so nobody pays twice.
    const openKey = `open/${user}/${lesson}`;
    const previous = (await store.get(openKey)) as Order | null;
    if (previous) {
      if (await settle(previous, qpay)) return json({ paid: true });
      if (previous.amount === product.price && Date.now() - previous.created < reuseFor) return json(show(previous));
    }

    const id = crypto.randomUUID();
    const invoice = await qpay.createInvoice({
      id,
      description: `AI хичээл: ${product.title}`,
      amount: product.price,
      callback: `${base}/api/qpay/${id}`,
    });
    const order: Order = { id, user, lesson, amount: product.price, invoice, created: Date.now() };
    await store.set(`order/${id}`, order);
    await store.set(openKey, order);
    return json(show(order));
  }

  const show = ({ id, amount, invoice }: Order) => ({
    paid: false,
    order: id,
    amount,
    image: invoice.image,
    banks: invoice.banks,
  });

  async function route(request: Request) {
    const { pathname, origin: base } = new URL(request.url);
    const [, , area, ...rest] = pathname.split("/").map(decodeURIComponent);
    const { method } = request;

    if (method === "OPTIONS") return new Response(null, { status: 204, headers });

    if (area === "status" && method === "GET") {
      return json({ open: !!qpay, lessons: Object.keys(products) });
    }

    if (area === "qpay" && (method === "GET" || method === "POST")) {
      const order = (await store.get(`order/${rest[0]}`)) as Order | null;
      if (!order || !qpay) return fail("not-found", 404);
      await settle(order, qpay);
      return new Response("SUCCESS");
    }

    const token = request.headers.get("authorization")?.replace(/^Bearer /, "");
    const user = token && (await verify(token));
    if (!user) return fail("signed-out", 401);

    if (area === "purchases" && method === "GET") {
      const prefix = `paid/${user}/`;
      return json({ lessons: (await store.list(prefix)).map((key) => key.slice(prefix.length)) });
    }

    if (area === "lessons" && method === "GET") {
      const lesson = rest.join("/");
      const product = find(lesson);
      if (!product) return fail("not-found", 404);
      return (await owns(user, lesson)) ? json({ content: product.content }) : fail("unpaid", 402);
    }

    if (area === "orders" && method === "POST") {
      const { lesson } = (await request.json().catch(() => ({}))) as { lesson?: unknown };
      const product = typeof lesson === "string" ? find(lesson) : undefined;
      if (!product) return fail("not-found", 404);
      if (!qpay) return fail("closed", 503);
      return buy(user, lesson as string, product, qpay, base);
    }

    if (area === "orders" && method === "GET") {
      const order = (await store.get(`order/${rest[0]}`)) as Order | null;
      if (!order || order.user !== user) return fail("not-found", 404);
      if (!qpay) return fail("closed", 503);
      return json({ paid: await settle(order, qpay) });
    }

    return fail("not-found", 404);
  }

  return async (request: Request) => {
    try {
      return await route(request);
    } catch (error) {
      console.error(error);
      return fail("unavailable", 502);
    }
  };
}
