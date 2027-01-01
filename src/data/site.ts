import { courses } from "@/data/courses";

/** Where the site is published. Change it here when it gets its own domain. */
export const siteUrl = "https://telmxxn.github.io/ai-hicheel";

export const openPaths = [
  "/",
  ...courses.flatMap(({ slug, lessons }) => [
    `/courses/${slug}/`,
    ...lessons.filter(({ content }) => content).map((lesson) => `/courses/${slug}/${lesson.slug}/`),
  ]),
];
