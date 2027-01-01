import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { PromptLab } from "@/components/PromptLab";
import { ChatObject, PostersObject, SheetObject } from "@/components/objects";
import { courses, firstLesson } from "@/data/courses";

interface Look {
  top: string;
  floor: string;
  glow: string;
  ink: "dark" | "light";
  object: ReactNode;
}

const looks: Record<string, Look> = {
  ehlel: { top: "#55603f", floor: "#3c452b", glow: "#77845a", ink: "light", object: <ChatObject /> },
  ajil: { top: "#3b2343", floor: "#29172f", glow: "#5d3a69", ink: "light", object: <SheetObject /> },
  kontent: { top: "#d8cbbb", floor: "#bfae9a", glow: "#e9dfd3", ink: "dark", object: <PostersObject /> },
};

const audience = [
  ["AI-г анх удаа туршиж байгаа", "Юунаас эхлэхээ мэдэхгүй байсан ч болно. Урьдчилсан мэдлэг шаардахгүй."],
  ["Ажлаа хурдлуулах гэсэн", "Имэйл, урт текст, хүснэгттэй ажилдаа AI-г яаж хэрэглэхийг үзнэ."],
  ["Контент бүтээдэг", "Пост, бүтээгдэхүүний тайлбар, зургаа AI-тай хамт бэлдэж сурна."],
];

const questions = [
  ["Програмчлал мэдэх шаардлагатай юу?", "Үгүй. Бүх дадлагыг энгийн үгээр бичиж хийнэ."],
  ["Англи хэл мэдэх үү?", "Хичээл, жишээ, дадлага бүгд монгол хэл дээр. AI туслахтай ч монголоор бичиж болно."],
  ["Ямар AI хэрэгсэл хэрэгтэй вэ?", "ChatGPT, Claude, Gemini-ийн аль нэг нь хангалттай. Утсаараа ч хийж болно."],
  ["Аль хичээл нь үнэгүй вэ?", "«AI-ийн эхлэл» курсийн гурван хичээл үнэгүй, бүртгэлгүй нээлттэй."],
  ["Бусад курс хэзээ нээгдэх вэ?", "Одоо бэлтгэж байна. Үнэ, нээх өдрийг тогтсоных нь дараа энд бичнэ."],
];

const paint = ({ top, floor, glow }: Pick<Look, "top" | "floor" | "glow">) =>
  ({ "--top": top, "--floor": floor, "--glow": glow }) as CSSProperties;

export default function HomePage() {
  return (
    <>
    <div className="panels">
      <section
        data-first
        data-wide
        data-ink="dark"
        className="panel"
        style={paint({ top: "#b7bfd0", floor: "#98a2b8", glow: "#d9dee8" })}
      >
        <h1 className="text-center text-display text-balance">AI-г монголоор, эхнээс нь</h1>
        <p className="mt-3 max-w-[46ch] text-center text-balance">
          Богино хичээл үзээд шууд өөрөө туршина. Эхний гурав нь үнэгүй, бүртгэл шаардахгүй.
        </p>
        <Link href={firstLesson} className="pill mt-5">
          Эхний хичээлийг үзэх
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
        <div className="panel-object">
          <PromptLab />
        </div>
      </section>

      {courses.map(({ slug, title, line }, index) => {
        const look = looks[slug];
        return (
          <section
            key={slug}
            aria-labelledby={slug}
            data-ink={look.ink}
            data-wide={index === 2 ? true : undefined}
            className="panel"
            style={paint(look)}
          >
            <h2 id={slug} className="text-center text-title text-balance">
              {title}
            </h2>
            <p className="mt-1.5">{line}</p>
            <Link href={`/courses/${slug}`} className="pill mt-5">
              Дэлгэрэнгүй
              <ArrowUpRight aria-hidden="true" size={16} />
              <span className="sr-only">: {title}</span>
            </Link>
            <div className="panel-object">{look.object}</div>
          </section>
        );
      })}
    </div>

    <div className="shell grid gap-16 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <section aria-labelledby="audience">
        <h2 id="audience" className="text-title text-balance">
          Хэнд зориулсан бэ?
        </h2>
        <dl className="mt-8 grid gap-7">
          {audience.map(([who, why]) => (
            <div key={who}>
              <dt className="text-lg font-medium">{who}</dt>
              <dd className="mt-1 max-w-[52ch] text-ash">{why}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="questions">
        <h2 id="questions" className="text-title text-balance">
          Түгээмэл асуулт
        </h2>
        <div className="mt-6 border-t border-snow/15">
          {questions.map(([question, answer]) => (
            <details key={question} className="group border-b border-snow/15">
              <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
                {question}
                <Plus aria-hidden="true" size={18} className="shrink-0 text-ash transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-[60ch] pb-5 text-ash">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
    </>
  );
}
