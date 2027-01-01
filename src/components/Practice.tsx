"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import type { LessonContent } from "@/data/courses";
import { markDone } from "@/lib/progress";

interface PracticeProps {
  id: string;
  next: string;
  nextLabel: string;
  practice: string;
  quiz: LessonContent["quiz"];
}

export function Practice({ id, next, nextLabel, practice, quiz }: PracticeProps) {
  const router = useRouter();
  const field = useId();
  const [text, setText] = useState("");
  const [copied, setCopied] = useState<"no" | "yes" | "failed">("no");
  const [choice, setChoice] = useState<number | null>(null);
  const right = choice === quiz.answer;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  };

  return (
    <>
      <section className="mt-14">
        <h2 className="text-2xl tracking-tight">Өөрөө турш</h2>
        <label htmlFor={field} className="mt-3 block text-ash">
          {practice}
        </label>
        <textarea
          id={field}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setCopied("no");
          }}
          className="mt-4 min-h-36 w-full rounded-xl border border-snow/25 bg-graphite p-4"
        />
        <button type="button" onClick={copy} disabled={!text.trim()} className="pill mt-2 disabled:cursor-default disabled:opacity-45">
          {copied === "yes" ? "Хуулсан" : "Хуулах"}
        </button>
        <p role="status" className="mt-2 text-sm text-ash">
          {copied === "failed" && "Хуулж чадсангүй. Текстээ сонгоод Ctrl+C дарна уу."}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl tracking-tight">Ойлгосноо шалга</h2>
        <p className="mt-3">{quiz.question}</p>
        <div className="mt-4 grid gap-2">
          {quiz.options.map((option, index) => (
            <button
              key={option}
              type="button"
              aria-pressed={choice === index}
              onClick={() => setChoice(index)}
              className={`min-h-13 rounded-xl border px-4 py-3 text-left hover:border-snow ${
                choice !== index ? "border-snow/25" : right ? "border-good bg-good/10" : "border-bad bg-bad/10"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <p role="status" className="mt-4 min-h-12">
          {choice !== null && (right ? `Зөв. ${quiz.why}` : "Буруу байна. Дахин уншаад өөр хариулт сонгоорой.")}
        </p>
      </section>

      <button
        type="button"
        onClick={() => {
          markDone(id);
          router.push(next);
        }}
        className="mt-6 min-h-12 rounded-xl bg-blue px-6 font-medium hover:bg-blue-deep"
      >
        {nextLabel}
      </button>
    </>
  );
}
