import { getStore } from "@netlify/blobs";
import { createRemoteJWKSet, jwtVerify } from "jose";
import texts from "paid-lessons";
import { createApi } from "./api.ts";
import { toProducts } from "./products.ts";
import { createQPay } from "./qpay.ts";

const project = "ai-hicheel";
const keys = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"),
);

const { QPAY_USERNAME, QPAY_PASSWORD, QPAY_INVOICE_CODE, QPAY_URL = "https://merchant.qpay.mn" } = process.env;

const qpay =
  QPAY_USERNAME && QPAY_PASSWORD && QPAY_INVOICE_CODE
    ? createQPay({ url: QPAY_URL, username: QPAY_USERNAME, password: QPAY_PASSWORD, invoiceCode: QPAY_INVOICE_CODE })
    : undefined;

const handler = async (request: Request) => {
  const blobs = getStore({ name: "payments", consistency: "strong" });
  return createApi({
    origin: "https://telmxxn.github.io",
    qpay,
    products: toProducts(texts),
    store: {
      get: (key) => blobs.get(key, { type: "json" }),
      set: (key, value) => blobs.setJSON(key, value),
      list: async (prefix) => (await blobs.list({ prefix })).blobs.map(({ key }) => key),
    },
    verify: async (token) => {
      try {
        const { payload } = await jwtVerify(token, keys, {
          algorithms: ["RS256"],
          audience: project,
          issuer: `https://securetoken.google.com/${project}`,
        });
        return payload.sub;
      } catch (error) {
        // Google's keys being unreachable is our problem; anything else is a bad token.
        const code = error instanceof Error && "code" in error ? String(error.code) : "";
        if (!code.startsWith("ERR_J") || code === "ERR_JWKS_TIMEOUT" || code === "ERR_JOSE_GENERIC") throw error;
        return undefined;
      }
    },
  })(request);
};

export default handler;
export const config = { path: "/api/*" };
