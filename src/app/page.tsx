import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LiveChat } from "@/components/LiveChat";
import { PromptLab } from "@/components/PromptLab";
import { courses, firstLesson, tugrug } from "@/data/courses";
import { selling } from "@/data/server";
import { cafe, city, coursePhoto } from "@/photos";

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
  ["Бусад хичээл ямар үнэтэй вэ?", "Хичээл бүр 20,000₮-50,000₮. Зөвхөн хэрэгтэй хичээлээ авч болно."],
  selling
    ? ["Яаж төлөх вэ?", "Имэйлээр бүртгүүлээд, хичээлээ сонгож QPay-ээр төлнө. Төлмөгц хичээл нээгдэнэ."]
    : ["Төлбөртэй хичээл хэзээ нээгдэх вэ?", "Одоо бэлтгэж байна. Нээгдэхэд QPay-ээр төлнө."],
];

const steps = [
  ["Уншина", "Богино тайлбар, жишээтэй нь танилцана."],
  ["Туршина", "Сурснаа шууд өөрийн ажил дээр хэрэглэнэ."],
  ["Шалгана", "Нэг асуултаар ойлгосон эсэхээ мэднэ."],
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-night text-white">
        <Image src={city} alt="" priority unoptimized placeholder="blur" className="drift absolute inset-0 -z-20 size-full object-cover object-top" />
        <div className="absolute inset-0 -z-10 bg-night/65 lg:bg-transparent lg:bg-linear-to-r lg:from-night/90 lg:via-night/60 lg:to-transparent" />
        <div className="shell grid items-center gap-10 py-12 lg:min-h-[min(46rem,calc(100svh-4.25rem))] lg:grid-cols-[6fr_6fr] lg:gap-16 lg:py-16">
          <div>
            <h1 className="text-display text-balance">AI-г монголоор, эхнээс нь сур</h1>
            <p className="mt-5 max-w-[42ch] text-lg">
              Хоол хийхээс эхлээд ажлын имэйл хүртэл AI-аас яаж асуухыг сурна. Эхний гурван хичээл үнэгүй, бүртгэл
              шаардахгүй.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={firstLesson} className="inline-flex min-h-13 items-center rounded-xl bg-white px-6 font-semibold text-ink hover:bg-mist">
                Эхний хичээлийг үзэх
              </Link>
              <Link href="#courses" className="inline-flex min-h-13 items-center rounded-xl border border-white/70 px-6 font-semibold hover:bg-white/15">
                Курсуудыг харах
              </Link>
            </div>
          </div>
          <LiveChat />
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
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-line transition-colors hover:border-ink"
            >
              <div className="overflow-hidden">
                <Image
                  src={coursePhoto[slug]}
                  alt=""
                  unoptimized
                  className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl leading-snug font-bold">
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
                    {free ? "Үнэгүй" : selling ? `${tugrug(Math.min(...lessons.map(({ price }) => price ?? 0)))}-өөс` : "Удахгүй"}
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

      <section aria-labelledby="steps" className="shell grid items-center gap-10 pt-20 lg:grid-cols-2 lg:gap-16 lg:pt-28">
        <Image src={cafe} alt="Кафед зөөврийн компьютер дээр ажиллаж буй хүн" unoptimized className="aspect-[4/3] w-full rounded-2xl object-cover" />
        <div>
          <h2 id="steps" className="text-title text-balance">
            Хичээл бүр гурван алхамтай
          </h2>
          <ol className="mt-6">
            {steps.map(([name, text], index) => (
              <li key={name} className="flex gap-5 border-line py-5 not-last:border-b">
                <span aria-hidden="true" className="w-6 text-3xl leading-none font-bold text-green">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl leading-tight font-bold">{name}</h3>
                  <p className="mt-1.5 text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="mt-20 bg-mist lg:mt-28">
        <div className="shell grid gap-14 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <section aria-labelledby="audience">
            <h2 id="audience" className="text-title text-balance">
              Хэнд зориулсан бэ?
            </h2>
            <dl className="mt-8 grid gap-7">
              {audience.map(([who, why]) => (
                <div key={who}>
                  <dt className="text-lg font-bold">{who}</dt>
                  <dd className="mt-1 max-w-[52ch]">{why}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section aria-labelledby="questions">
            <h2 id="questions" className="text-title text-balance">
              Түгээмэл асуулт
            </h2>
            <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-white">
              {questions.map(([question, answer]) => (
                <details key={question} className="group border-line not-last:border-b">
                  <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-bold hover:bg-mist focus-visible:-outline-offset-3 [&::-webkit-details-marker]:hidden">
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
