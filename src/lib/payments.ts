import type { LessonContent } from "@/data/courses";
import { apiUrl, selling } from "@/data/server";
import { idToken } from "./account";

export interface Order {
  paid: false;
  order: string;
  amount: number;
  image: string;
  banks: { name: string; link: string }[];
}

async function call(path: string, init: RequestInit = {}) {
  return fetch(`${apiUrl}/api/${path}`, {
    ...init,
    headers: { authorization: `Bearer ${await idToken()}`, "content-type": "application/json" },
  });
}

async function read<T>(response: Response): Promise<T> {
  if (!response.ok) throw new Error(`Payment server: ${response.status}`);
  return response.json();
}

/** Whether this lesson can be bought right now. */
export async function forSale(lesson: string) {
  if (!selling) return false;
  const { open, lessons } = await read<{ open: boolean; lessons: string[] }>(await fetch(`${apiUrl}/api/status`));
  return open && lessons.includes(lesson);
}

/** The lesson's text, or null when this account has not paid for it. */
export async function paidContent(lesson: string): Promise<LessonContent | null> {
  const response = await call(`lessons/${lesson}`);
  return response.status === 402 ? null : (await read<{ content: LessonContent }>(response)).content;
}

export const startOrder = async (lesson: string) =>
  read<Order | { paid: true }>(await call("orders", { method: "POST", body: JSON.stringify({ lesson }) }));

export const isPaid = async (order: string) => (await read<{ paid: boolean }>(await call(`orders/${order}`))).paid;
