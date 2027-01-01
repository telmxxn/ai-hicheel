"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { courses, firstLesson } from "@/data/courses";
import { useAccount } from "@/lib/account";

export function Header() {
  const path = usePathname();
  const { status } = useAccount();
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-1.5 pt-2 text-snow sm:px-3 sm:pt-3">
      <div className="nav-bar pointer-events-auto mx-auto flex h-15 max-w-[100rem] items-center gap-3 rounded-2xl pr-2 pl-4 lg:h-16 lg:pl-5">
        <Link
          href="/"
          className="flex min-h-11 items-center text-lg font-semibold tracking-tight whitespace-nowrap"
        >
          AI хичээл
        </Link>
        <nav aria-label="Курсууд" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex text-sm">
            {courses.map(({ slug, title }) => {
              const href = `/courses/${slug}`;
              return (
                <li key={slug}>
                  <Link
                    href={href}
                    aria-current={path.startsWith(href) ? "page" : undefined}
                    className="flex min-h-11 items-center px-3 decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
                  >
                    {title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {status !== "off" && (
          <Link
            href="/account"
            className="ml-auto flex min-h-11 items-center px-1 text-sm whitespace-nowrap decoration-2 underline-offset-8 hover:underline sm:px-3"
          >
            {status === "in" ? "Миний хичээл" : "Нэвтрэх"}
          </Link>
        )}
        <Link
          href={firstLesson}
          className={`${status === "off" ? "ml-auto " : ""}flex min-h-11 items-center rounded-xl bg-blue px-4 text-sm font-medium whitespace-nowrap hover:bg-blue-deep`}
        >
          Үнэгүй эхлэх
        </Link>
      </div>
    </header>
  );
}
