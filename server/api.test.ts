import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { courses } from "../src/data/courses.ts";
import { createApi, type Store } from "./api.ts";
import { fakeQPay } from "./fake-qpay.ts";
import { toProducts } from "./products.ts";
import { createQPay } from "./qpay.ts";

const content = courses[0].lessons[0].content!;
const products = toProducts({ "ajil/excel": content, "ajil/imeil": content, "ajil/unknown": content });
const price = products["ajil/excel"].price;

let bank: Awaited<ReturnType<typeof fakeQPay>>;
let api: ReturnType<typeof createApi>;
let options: Parameters<typeof createApi>[0];

before(async () => {
  bank = await fakeQPay();
});
after(() => bank.close());
beforeEach(() => {
  const data = new Map<string, string>();
  const store: Store = {
    get: async (key) => JSON.parse(data.get(key) ?? "null"),
    set: async (key, value) => data.set(key, JSON.stringify(value)),
    list: async (prefix) => [...data.keys()].filter((key) => key.startsWith(prefix)),
  };
  options = {
    store,
    products,
    origin: "https://site.example",
    qpay: createQPay(bank.settings),
    verify: async (token) => (token.startsWith("user-") ? token : undefined),
  };
  api = createApi(options);
});

async function call(path: string, user?: string, body?: object) {
  const response = await api(
    new Request(`https://api.example/api/${path}`, {
      method: body ? "POST" : "GET",
      headers: user ? { authorization: `Bearer ${user}` } : {},
      body: body && JSON.stringify(body),
    }),
  );
  const text = await response.text();
  return { status: response.status, body: text.startsWith("{") ? JSON.parse(text) : text };
}

const order = (user: string, lesson = "ajil/excel") => call("orders", user, { lesson });
const invoiceOf = (id: string) => [...bank.invoices].find(([, { callback }]) => callback.endsWith(id))![0];

test("only written and priced lessons are for sale", async () => {
  assert.deepEqual((await call("status")).body, { open: true, lessons: ["ajil/imeil", "ajil/excel"] });
  assert.equal((await order("user-a", "ehlel/ai-gej-yu-ve")).status, 404);
  assert.equal((await order("user-a", "__proto__")).status, 404);
});

test("prices stay between 20,000 and 50,000", () => {
  const paid = courses.filter(({ free }) => !free).flatMap(({ lessons }) => lessons);
  assert.equal(paid.length, 10);
  for (const { price } of paid) assert.ok(price && price >= 20_000 && price <= 50_000);
});

test("a lesson opens after QPay confirms the payment, and only for the payer", async () => {
  const { body } = await order("user-a");
  assert.equal(body.amount, price);
  const invoice = invoiceOf(body.order);
  assert.equal(bank.invoices.get(invoice)!.amount, price);
  assert.equal((await call("lessons/ajil/excel", "user-a")).status, 402);
  assert.deepEqual((await call(`orders/${body.order}`, "user-a")).body, { paid: false });

  bank.pay(invoice, price);
  assert.deepEqual((await call(`orders/${body.order}`, "user-a")).body, { paid: true });
  assert.deepEqual((await call("lessons/ajil/excel", "user-a")).body, { content });
  assert.deepEqual((await call("purchases", "user-a")).body, { lessons: ["ajil/excel"] });
  assert.deepEqual((await order("user-a")).body, { paid: true });
  assert.equal((await call("lessons/ajil/imeil", "user-a")).status, 402);
  assert.equal((await call("lessons/ajil/excel", "user-b")).status, 402);
  assert.equal((await call(`orders/${body.order}`, "user-b")).status, 404);
});

test("a callback alone unlocks nothing, a real payment behind it does", async () => {
  const { body } = await order("user-a");
  assert.equal((await call(`qpay/${body.order}`, undefined, {})).body, "SUCCESS");
  assert.equal((await call("lessons/ajil/excel", "user-a")).status, 402);
  bank.pay(invoiceOf(body.order), price);
  await call(`qpay/${body.order}`);
  assert.equal((await call("lessons/ajil/excel", "user-a")).status, 200);
  assert.equal((await call("qpay/made-up")).status, 404);
});

test("too little, refunded or pending money does not count", async () => {
  const { body } = await order("user-a");
  const invoice = invoiceOf(body.order);
  bank.pay(invoice, price - 1);
  bank.pay(invoice, price, "REFUNDED");
  bank.pay(invoice, price, "PENDING");
  assert.deepEqual((await call(`orders/${body.order}`, "user-a")).body, { paid: false });
});

test("asking again shows the same invoice", async () => {
  assert.equal((await order("user-a")).body.order, (await order("user-a")).body.order);
  assert.notEqual((await order("user-a")).body.order, (await order("user-b")).body.order);
});

test("signed-out visitors get nothing", async () => {
  for (const path of ["lessons/ajil/excel", "purchases", "orders/x"]) {
    assert.equal((await call(path)).status, 401);
    assert.equal((await call(path, "forged")).status, 401);
  }
});

test("without a merchant account nothing can be bought", async () => {
  api = createApi({ ...options, qpay: undefined });
  assert.equal((await call("status")).body.open, false);
  assert.equal((await order("user-a")).status, 503);
});

test("a QPay failure is reported, not mistaken for a payment", async () => {
  api = createApi({ ...options, qpay: createQPay({ ...bank.settings, password: "wrong" }) });
  assert.equal((await order("user-a")).status, 502);
});
