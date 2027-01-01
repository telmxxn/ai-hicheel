import type { StaticImageData } from "next/image";
import cafe from "./cafe.webp";
import city from "./city.webp";
import content from "./content.webp";
import start from "./start.webp";
import work from "./work.webp";

export { cafe, city };

/** The picture of each course. */
export const coursePhoto: Record<string, StaticImageData> = { ehlel: start, ajil: work, kontent: content };

/** All from Unsplash, free to use under the Unsplash License. Keep this in step with the pictures. */
export const credits = [
  ["uudammendsaikhan", "PLvMXk0OOcw"],
  ["windows", "rdiN0sC2RJ0"],
  ["dan__burton", "ZHHVvXNdMW0"],
  ["iamstevedaniel", "PWlf4B38YJ8"],
  ["aruntemme", "XHRaxIB8IiY"],
].map(([name, id]) => ({ name, url: `https://unsplash.com/photos/${id}` }));
