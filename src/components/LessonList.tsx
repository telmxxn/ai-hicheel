"use client";

import { Check, LockKeyhole } from "lucide-react";
import Link from "next/link";
import type { Course } from "@/data/courses";
import { useDone } from "@/lib/progress";

type Item = Pick<Course["lessons"][number], "slug" | "title" | "minutes"> & { open: boolean };

export function LessonList({ course, lessons, current }: { course: string; lessons: Item[]; current?: string }) {
  const done = useDone();
  return (
    <ol className="border-t border-snow/15">
      {lessons.map(({ slug, title, minutes, open }, index) => {
        const row = (
          <>
            <span className="w-6 text-ash">{index + 1}</span>
            <span className="flex-1">{title}</span>
            {done.has(`${course}/${slug}`) ? (
              <Check size={18} className="text-good" aria-label="Үзсэн" />
            ) : open ? (
              <span className="text-sm text-ash">{minutes} мин</span>
            ) : (
              <LockKeyhole size={16} className="text-ash" aria-label="Нээгдээгүй" />
            )}
          </>
        );
        const look = "flex min-h-15 items-center gap-3 px-2 py-2";
        return (
          <li key={slug} className="border-b border-snow/15">
            {open ? (
              <Link
                href={`/courses/${course}/${slug}`}
                aria-current={slug === current ? "page" : undefined}
                className={`${look} hover:bg-snow/5 aria-[current=page]:bg-snow/10`}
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
