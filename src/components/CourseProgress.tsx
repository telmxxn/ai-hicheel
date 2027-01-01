"use client";

import { useDone } from "@/lib/progress";

/** How many of a course's lessons are finished. */
export function CourseProgress({ course, lessons }: { course: string; lessons: string[] }) {
  const done = useDone();
  const count = lessons.filter((slug) => done.has(`${course}/${slug}`)).length;
  return (
    <div className="flex items-center gap-3 text-sm font-bold">
      <div aria-hidden="true" className="h-3 flex-1 overflow-hidden rounded-full bg-line">
        <div
          className="h-full rounded-full bg-green transition-[width] duration-300"
          style={{ width: `${(count / lessons.length) * 100}%` }}
        />
      </div>
      <span className="whitespace-nowrap">
        {count} / {lessons.length} үзсэн
      </span>
    </div>
  );
}
