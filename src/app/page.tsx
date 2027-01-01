import { ArrowUpRight } from "lucide-react";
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

const paint = ({ top, floor, glow }: Pick<Look, "top" | "floor" | "glow">) =>
  ({ "--top": top, "--floor": floor, "--glow": glow }) as CSSProperties;

export default function HomePage() {
  return (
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
  );
}
