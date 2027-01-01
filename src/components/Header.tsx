"use client";

import Link from "next/link";
import { firstLesson } from "@/data/courses";
import { useAccount } from "@/lib/account";
import { Mark } from "./Mark";

const link = "flex min-h-11 items-center px-3 font-bold whitespace-nowrap hover:text-green";

export function Header() {
  const { status } = useAccount();
  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-white">
      <div className="shell flex h-17 items-center gap-1 sm:gap-2">
        <Link href="/" className="mr-auto flex min-h-11 items-center gap-2.5 text-lg font-extrabold whitespace-nowrap">
          <Mark />
          <span className={status === "off" ? undefined : "max-sm:sr-only"}>AI хичээл</span>
        </Link>
        <nav aria-label="Үндсэн цэс" className="hidden md:flex">
          <Link href="/#courses" className={link}>
            Курсууд
          </Link>
          <Link href="/#questions" className={link}>
            Асуулт, хариулт
          </Link>
        </nav>
        {status !== "off" && (
          <Link href="/account" className={link}>
            {status === "in" ? "Миний хичээл" : "Нэвтрэх"}
          </Link>
        )}
        <Link
          href={firstLesson}
          className="flex min-h-11 items-center rounded-xl bg-green px-4 font-extrabold whitespace-nowrap text-white hover:bg-green-deep"
        >
          Үнэгүй эхлэх
        </Link>
      </div>
    </header>
  );
}
