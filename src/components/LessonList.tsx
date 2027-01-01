"use client";

import { Check, LockKeyhole } from "lucide-react";
import Link from "next/link";
import type { Course } from "@/data/courses";
import { useDone } from "@/lib/progress";

type Item = Pick<Course["lessons"][number], "slug" | "title" | "minutes"> & { open: boolean };

export function LessonList({ course, lessons, current }: { course: string; lessons: Item[]; current?: string }) {
  const done = useDone();
  return (
    <ol className="overflow-hidden rounded-2xl border-2 border-line bg-white">
      {lessons.map(({ slug, title, minutes, open }, index) => {
        const row = (
          <>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sky text-sm font-extrabold group-aria-[current=page]:bg-ink group-aria-[current=page]:text-white">{index + 1}</span>
            <span className="flex-1 font-bold">{title}</span>
            {done.has(`${course}/${slug}`) ? (
              <Check size={18} className="text-good" aria-label="Үзсэн" />
            ) : open ? (
              <span className="text-sm whitespace-nowrap text-muted">{minutes} мин</span>
            ) : (
              <LockKeyhole size={16} className="text-muted" aria-label="Нээгдээгүй" />
            )}
          </>
        );
        const look = "flex min-h-15 items-center gap-3 px-4 py-2";
        return (
          <li key={slug} className="border-line not-last:border-b-2">
            {open ? (
              <Link
                href={`/courses/${course}/${slug}`}
                aria-current={slug === current ? "page" : undefined}
                className={`group ${look} hover:bg-sky aria-[current=page]:bg-sky`}
              >
                {row}
              </Link>
            ) : (
              <div className={look}>{row}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
