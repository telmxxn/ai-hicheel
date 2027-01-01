/** Resolved by build.mjs to a file outside the repository. */
declare module "paid-lessons" {
  const texts: Record<string, import("../src/data/courses.ts").LessonContent>;
  export default texts;
}
