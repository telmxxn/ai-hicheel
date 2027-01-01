"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Questions and answers written by hand. The page says they are examples. */
const talks = [
  {
    label: "Хоол",
    ask: "Гэрт өндөг, төмс, сонгино байна. 20 минутад юу хийх вэ?",
    answer:
      "Төмстэй омлет хийгээрэй.\n1. Төмс, сонгиноо нимгэн хэрчээд 10 минут шарна.\n2. Өндгөө давстай цохиод дээрээс нь хийнэ.\n3. Таглаад зөөлөн гал дээр 5 минут болгоно.",
  },
  {
    label: "Имэйл",
    ask: "Маргааш эмнэлэгт үзүүлээд 10 цагт ажилдаа очно. Захиралдаа бичих мессеж бэлд.",
    answer:
      "Сайн байна уу? Маргааш өглөө эмнэлэгт үзүүлэх тул 10:00 цагт ажилдаа очно. Өглөөний ажлаа очсон даруйдаа хийе. Баярлалаа.",
  },
  {
    label: "Тайлбар",
    ask: "Инфляц гэж юу вэ? 10 настай хүүхдэд ойлгомжтой тайлбарла.",
    answer:
      "Өнгөрсөн жил 1,000₮-өөр хоёр чихэр авдаг байсан бол одоо нэгийг л авна. Чихэр өөрчлөгдөөгүй, харин мөнгөөр авч чадах зүйл багассан. Үүнийг инфляц гэдэг.",
  },
  {
    label: "Excel",
    ask: "B1-ээс B3 хүртэлх тоог нэмэх томьёо бичиж өг.",
    answer: "=SUM(B1:B3)\nХариугаа гаргах нүдэндээ бичээд Enter дараарай. Өөр нүд нэмэх бол хаалтан доторхыг л солино.",
  },
];

const TICK = 40;
const THINKING = 20;
const REST = 110;
/** Letters that appear per tick. */
const ASK_SPEED = 1.3;
const ANSWER_SPEED = 2;

const askTicks = (index: number) => Math.ceil(talks[index].ask.length / ASK_SPEED) + 8;
const totalTicks = (index: number) =>
  askTicks(index) + THINKING + Math.ceil(talks[index].answer.length / ANSWER_SPEED);

/** A chat that types itself. Pick a topic to play it, or pause it. */
export function LiveChat() {
  const box = useRef<HTMLDivElement>(null);
  const [{ index, tick }, setPlace] = useState({ index: 0, tick: askTicks(0) - 14 });
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting));
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !seen) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setInterval(() => {
      setPlace((place) => {
        const end = totalTicks(place.index);
        if (still) return { ...place, tick: end };
        if (place.tick < end + REST) return { ...place, tick: place.tick + 1 };
        return { index: (place.index + 1) % talks.length, tick: 0 };
      });
    }, TICK);
    return () => clearInterval(timer);
  }, [playing, seen]);

  const { ask, answer } = talks[index];
  const typed = ask.slice(0, Math.floor(tick * ASK_SPEED));
  const sent = tick >= askTicks(index);
  const thinking = sent && tick < askTicks(index) + THINKING;
  const said = answer.slice(0, Math.max(0, (tick - askTicks(index) - THINKING) * ANSWER_SPEED));

  return (
    <div ref={box} className="w-full overflow-hidden rounded-2xl bg-white text-ink shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)]">
      <div className="flex items-center justify-between border-b border-line py-1.5 pr-2 pl-5">
        <p className="font-semibold">AI-тай ярилцах жишээ</p>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Түр зогсоох" : "Үргэлжлүүлэх"}
          className="grid size-11 place-items-center rounded-lg hover:bg-mist"
        >
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
      </div>

      <div className="flex h-84 flex-col gap-3 p-5 sm:h-72">
        <div className="sr-only">
          <p>{ask}</p>
          <p>{answer}</p>
        </div>
        {sent && (
          <p aria-hidden="true" className="rise ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-green px-4 py-2.5 text-white">
            {ask}
          </p>
        )}
        {thinking && (
          <p aria-hidden="true" className="thinking rise flex w-fit gap-1.5 rounded-2xl rounded-bl-md bg-mist px-4 py-4">
            <span />
            <span />
            <span />
          </p>
        )}
        {said && (
          <p aria-hidden="true" className="w-fit max-w-[94%] rounded-2xl rounded-bl-md bg-mist px-4 py-2.5 whitespace-pre-line">
            {said}
          </p>
        )}
      </div>

      <div className="border-t border-line p-4">
        <p aria-hidden="true" className="flex min-h-17 items-center rounded-xl border border-edge px-4 py-2 leading-snug">
          {sent ? (
            <span className="text-muted">Доороос өөр асуулт сонгоорой</span>
          ) : (
            <span>
              {typed}
              <span className="caret" />
            </span>
          )}
        </p>
        <div role="group" aria-label="Жишээ асуулт сонгох" className="mt-3 flex flex-wrap gap-2">
          {talks.map(({ label }, number) => (
            <button
              key={label}
              type="button"
              aria-pressed={number === index}
              onClick={() => {
                setPlace({ index: number, tick: 0 });
                setPlaying(true);
              }}
              className="min-h-11 rounded-full border border-edge px-4 text-sm font-semibold hover:bg-mist aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
