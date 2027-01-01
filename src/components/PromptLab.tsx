"use client";

import { useState } from "react";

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
    <div className="object-shadow grid w-full max-w-4xl overflow-hidden rounded-2xl bg-graphite text-snow md:grid-cols-2">
      <div className="p-5 sm:p-7">
        <p className="text-sm text-ash">Таны асуулт</p>
        <p className="mt-2 md:min-h-44">
          Цайны газрынхаа Facebook постыг бич.
          {parts.map(({ key, text }) =>
            on[key] ? (
              <span key={key} className="text-[#a9b9ff]">
                {" "}
                {text}
              </span>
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
              className="min-h-11 rounded-full border border-snow/35 px-4 text-sm font-medium hover:border-snow aria-pressed:border-blue aria-pressed:bg-blue"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-snow p-5 text-charcoal sm:p-7">
        <p className="text-sm text-charcoal/65">AI-ийн хариултын жишээ</p>
        <p aria-live="polite" className="mt-2 min-h-36 text-lg leading-relaxed whitespace-pre-line">
          {sampleAnswer(on)}
        </p>
      </div>
    </div>
  );
}
