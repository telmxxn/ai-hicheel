"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { courses } from "@/data/courses";
import { errorMessage, refresh, resendVerification, signOut, useAccount } from "@/lib/account";
import { useDone } from "@/lib/progress";
import { AccountForm } from "./AccountForm";

function VerifyNotice() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const check = () => {
      refresh().catch((error) => console.error("Account not refreshed", error));
    };
    window.addEventListener("focus", check);
    return () => window.removeEventListener("focus", check);
  }, []);

  return (
    <div className="mt-8 max-w-xl rounded-xl border border-snow/15 bg-graphite p-5">
      <p>Имэйлээ баталгаажуулаарай. Илгээсэн холбоос дээр дарахад хангалттай.</p>
      <button
        type="button"
        className="pill mt-4"
        onClick={() =>
          resendVerification().then(
            () => setMessage("Дахин илгээлээ. Спам хавтсаа ч шалгаарай."),
            (error) => setMessage(errorMessage(error)),
          )
        }
      >
        Дахин илгээх
      </button>
      <p role="status" className="mt-3 text-sm text-ash empty:hidden">
        {message}
      </p>
    </div>
  );
}

export function AccountView() {
  const account = useAccount();
  const done = useDone();
  const [error, setError] = useState("");

  if (account.status === "off") {
    return (
      <>
        <h1 className="text-display">Бүртгэл удахгүй нээгдэнэ</h1>
        <p className="mt-4 max-w-[52ch] text-ash">
          Одоогоор үзсэн хичээл тань энэ хөтөч дээр хадгалагдаж байна. Үнэгүй хичээлд бүртгэл хэрэггүй.
        </p>
      </>
    );
  }
  if (account.status === "loading") return <p role="status">Ачаалж байна</p>;
  if (account.status === "out") return <AccountForm />;

  return (
    <>
      <h1 className="text-display">Миний хичээл</h1>
      <p className="mt-4 break-words text-ash">{account.email}</p>
      {!account.verified && <VerifyNotice />}
      <ul className="mt-10 max-w-3xl border-t border-snow/15">
        {courses.map(({ slug, title, lessons }) => {
          const count = lessons.filter((lesson) => done.has(`${slug}/${lesson.slug}`)).length;
          return (
            <li key={slug} className="border-b border-snow/15">
              <Link href={`/courses/${slug}`} className="flex min-h-16 items-center gap-4 px-2 py-3 hover:bg-snow/5">
                <span className="flex-1 text-lg">{title}</span>
                <span className="text-ash">
                  {count} / {lessons.length}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        className="pill mt-10"
        onClick={() => signOut().catch((reason) => setError(errorMessage(reason)))}
      >
        Гарах
      </button>
      <p role="alert" className="mt-3 text-bad empty:hidden">
        {error}
      </p>
    </>
  );
}
