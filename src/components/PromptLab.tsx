"use client";

import { Fragment, useState } from "react";

const parts = [
  { key: "who", label: "Хэнд зориулсан", text: "Ойролцоох их сургуулийн оюутнуудад зориул." },
  { key: "facts", label: "Мэдээлэл", text: "Цуйван 9,000₮, сүүтэй цай 1,000₮, 11:00–20:00 цагт ажиллана." },
  { key: "form", label: "Хэлбэр", text: "Гурван богино мөр, найрсаг өнгө аястай." },
] as const;

type Key = (typeof parts)[number]["key"];

/** Sample answers written by hand, one sentence per line of the post. */
function sampleAnswer(on: Record<Key, boolean>) {
  const { who, facts, form } = on;
  const opening = who
    ? "Оюутнуудаа, лекцийн завсарлагаанаар өлсөж байна уу?"
    : form
      ? "Өлсөж байна уу?"
      : "Манай цайны газарт тавтай морилно уу!";
  const middle = facts
    ? form
      ? "Цуйван 9,000₮, сүүтэй цай 1,000₮."
      : "Манайд цуйван 9,000₮, сүүтэй цай 1,000₮. Бид 11:00–20:00 цагт ажиллаж байна."
    : form
      ? "Халуун хоол, цай бэлэн."
      : "Бид амттай хоол, тухтай орчин, чанартай үйлчилгээг санал болгож байна.";
  const closing = form
    ? `${who ? "Ангийнхнаа" : "Найзаа"} дагуулаад ${facts ? "11:00–20:00 цагт " : ""}хүрээд ирээрэй!`
    : "Та бүхнийг хүрэлцэн ирэхийг урьж байна.";
  return [opening, middle, closing].join(form ? "\n" : " ");
}

/** Add parts to a prompt and see the answer change. */
export function PromptLab() {
  const [on, setOn] = useState<Record<Key, boolean>>({ who: false, facts: false, form: false });

  return (
    <div className="grid w-full overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-2">
      <div className="p-5 sm:p-7">
        <p className="text-sm font-bold text-muted">Таны асуулт</p>
        <p className="mt-2 md:min-h-44">
          Цайны газрынхаа Facebook постыг бич.
          {parts.map(({ key, text }) =>
            on[key] ? (
              <Fragment key={key}>
                {" "}
                <span className="rounded bg-sun/45 box-decoration-clone px-1">
                  {text}
                </span>
              </Fragment>
            ) : null,
          )}
        </p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Асуултад нэмэх">
          {parts.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={on[key]}
              onClick={() => setOn({ ...on, [key]: !on[key] })}
              className="min-h-11 rounded-xl border border-edge px-4 font-bold hover:bg-mist aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-ink p-5 text-white sm:p-7">
        <p className="text-sm font-bold text-white/80">AI-ийн хариултын жишээ</p>
        <div aria-live="polite" className="mt-2 min-h-36">
          <p key={sampleAnswer(on)} className="rise text-lg leading-relaxed whitespace-pre-line">
            {sampleAnswer(on)}
          </p>
        </div>
      </div>
    </div>
  );
}
