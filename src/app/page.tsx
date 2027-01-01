import { Plus } from "lucide-react";
import Link from "next/link";
import { CourseArt, RoadScene } from "@/components/scenes";
import { PromptLab } from "@/components/PromptLab";
import { courses, firstLesson } from "@/data/courses";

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

const steps = [
  ["Уншина", "Богино тайлбар, жишээтэй нь танилцана."],
  ["Туршина", "Сурснаа шууд өөрийн ажил дээр хэрэглэнэ."],
  ["Шалгана", "Нэг асуултаар ойлгосон эсэхээ мэднэ."],
];

export default function HomePage() {
  return (
    <>
      <section className="bg-sky">
        <div className="shell grid items-center gap-10 py-12 lg:grid-cols-[6fr_7fr] lg:gap-14 lg:py-20">
          <div>
            <h1 className="text-display text-balance">AI-г монголоор, эхнээс нь сур</h1>
            <p className="mt-5 max-w-[44ch] text-lg">
              Богино хичээл үзээд шууд өөрөө туршина. Эхний гурав нь үнэгүй, бүртгэл шаардахгүй.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={firstLesson} className="button">
                Эхний хичээлийг үзэх
              </Link>
              <Link href="#courses" className="pill min-h-13">
                Курсуудыг харах
              </Link>
            </div>
          </div>
          <RoadScene />
        </div>
      </section>

      <section id="courses" aria-labelledby="courses-title" className="shell pt-16 lg:pt-24">
        <h2 id="courses-title" className="text-title">
          Курсууд
        </h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map(({ slug, title, description, free, lessons }) => (
            <li
              key={slug}
              className="relative flex flex-col overflow-hidden rounded-3xl border-2 border-line transition-colors hover:border-ink"
            >
              <CourseArt course={slug} className="w-full" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl leading-snug font-extrabold">
                  <Link href={`/courses/${slug}`} className="after:absolute after:inset-0">
                    {title}
                  </Link>
                </h3>
                <p className="mt-2 mb-5 text-muted">{description}</p>
                <p className="mt-auto flex items-center justify-between font-bold">
                  <span>
                    {lessons.length} хичээл, {lessons.reduce((sum, { minutes }) => sum + minutes, 0)} мин
                  </span>
                  <span className={`rounded-lg px-3 py-1 ${free ? "bg-green text-white" : "bg-line"}`}>
                    {free ? "Үнэгүй" : "Удахгүй"}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="try" className="shell pt-20 lg:pt-28">
        <h2 id="try" className="text-title text-balance">
          Асуултаа сайжруулаад үз
        </h2>
        <p className="mt-3 mb-8 max-w-[58ch] text-lg text-muted">
          Доорх товчнуудыг дараад асуулт тодорхой болох тусам хариулт яаж өөрчлөгдөхийг хараарай.
        </p>
        <PromptLab />
      </section>

      <section aria-labelledby="steps" className="shell pt-20 lg:pt-28">
        <h2 id="steps" className="text-title">
          Хичээл бүр гурван алхамтай
        </h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map(([name, text], index) => (
            <li key={name} className="flex gap-4">
              <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-sun text-xl font-extrabold">
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl font-extrabold">{name}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-20 bg-sky lg:mt-28">
        <div className="shell grid gap-14 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <section aria-labelledby="audience">
            <h2 id="audience" className="text-title text-balance">
              Хэнд зориулсан бэ?
            </h2>
            <dl className="mt-8 grid gap-7">
              {audience.map(([who, why]) => (
                <div key={who}>
                  <dt className="text-lg font-extrabold">{who}</dt>
                  <dd className="mt-1 max-w-[52ch]">{why}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section aria-labelledby="questions">
            <h2 id="questions" className="text-title text-balance">
              Түгээмэл асуулт
            </h2>
            <div className="mt-8 overflow-hidden rounded-2xl border-2 border-line bg-white">
              {questions.map(([question, answer]) => (
                <details key={question} className="group border-line not-last:border-b-2">
                  <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-bold hover:bg-sky focus-visible:-outline-offset-3 [&::-webkit-details-marker]:hidden">
                    {question}
                    <Plus aria-hidden="true" size={20} className="shrink-0 transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="max-w-[60ch] px-5 pt-1 pb-5">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
