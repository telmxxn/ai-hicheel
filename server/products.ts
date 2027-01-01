import { courses, type LessonContent } from "../src/data/courses.ts";
import type { Product } from "./api.ts";

/** A lesson is for sale only once it has both a price and its text. */
export function toProducts(texts: Record<string, LessonContent>) {
  const products: Record<string, Product> = {};
  for (const course of courses) {
    for (const { slug, title, price } of course.lessons) {
      const content = texts[`${course.slug}/${slug}`];
      if (price && content) products[`${course.slug}/${slug}`] = { title, price, content };
    }
  }
  return products;
}
