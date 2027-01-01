/** The payment server (see server/). Only it holds the paid lessons. */
export const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "https://ai-hicheel-api.netlify.app";

/** Until this is on, nothing can be bought and the pages say so. Set SELLING=1 in the repository's Actions variables. */
export const selling = process.env.NEXT_PUBLIC_SELLING === "1";
