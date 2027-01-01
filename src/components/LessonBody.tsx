import type { Block, LessonContent } from "@/data/courses";
import { Practice } from "./Practice";

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return <p className="mt-4">{block.text}</p>;
    case "heading":
      return <h2 className="mt-10 text-2xl font-bold">{block.text}</h2>;
    case "points":
      return (
        <dl className="mt-4 border-t border-line">
          {block.items.map(({ term, text }) => (
            <div key={term} className="grid gap-x-6 border-b border-line py-3 sm:grid-cols-[11rem_1fr]">
              <dt className="font-semibold">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      );
    case "examples":
      return (
        <dl className="mt-6 grid gap-5 rounded-2xl bg-mist p-6">
          {block.items.map(({ label, text }) => (
            <div key={label}>
              <dt className="text-sm font-bold text-green">{label}</dt>
              <dd className="mt-1">{text}</dd>
            </div>
          ))}
        </dl>
      );
  }
}

interface LessonBodyProps {
  id: string;
  content: LessonContent;
  next: string;
  nextLabel: string;
}

export function LessonBody({ id, content, next, nextLabel }: LessonBodyProps) {
  return (
    <>
      <div className="mt-6">
        {content.blocks.map((block, index) => (
          <BlockView key={index} block={block} />
        ))}
      </div>
      <Practice key={id} id={id} next={next} nextLabel={nextLabel} practice={content.practice} quiz={content.quiz} />
    </>
  );
}
