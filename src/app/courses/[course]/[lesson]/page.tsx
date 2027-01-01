import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseProgress } from "@/components/CourseProgress";
import { LessonList } from "@/components/LessonList";
import { Practice } from "@/components/Practice";
import { courses, findCourse, type Block } from "@/data/courses";

type Props = PageProps<"/courses/[course]/[lesson]">;

export const dynamicParams = false;

/** Only lessons that are open to read get a page. */
export const generateStaticParams = () =>
  courses.flatMap(({ slug, lessons }) =>
    lessons.filter(({ content }) => content).map((lesson) => ({ course: slug, lesson: lesson.slug })),
  );

async function find(params: Props["params"]) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const course = findCourse(courseSlug);
  const index = course?.lessons.findIndex(({ slug }) => slug === lessonSlug) ?? -1;
  const lesson = course?.lessons[index];
  if (!course || !lesson?.content) notFound();
  return { course, lesson, content: lesson.content, next: course.lessons[index + 1] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params)).lesson.title };
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return <p className="mt-4">{block.text}</p>;
    case "heading":
      return <h2 className="mt-10 text-2xl font-extrabold">{block.text}</h2>;
    case "points":
      return (
        <dl className="mt-4 border-t-2 border-line">
          {block.items.map(({ term, text }) => (
            <div key={term} className="grid gap-x-6 border-b-2 border-line py-3 sm:grid-cols-[11rem_1fr]">
              <dt className="font-semibold">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      );
    case "examples":
      return (
        <dl className="mt-6 grid gap-5 rounded-2xl bg-sky p-6">
          {block.items.map(({ label, text }) => (
            <div key={label}>
              <dt className="text-sm font-extrabold text-green">{label}</dt>
              <dd className="mt-1">{text}</dd>
            </div>
          ))}
        </dl>
      );
  }
}

export default async function LessonPage({ params }: Props) {
  const { course, lesson, content, next } = await find(params);

  return (
    <div className="shell grid gap-14 py-10 lg:grid-cols-[19rem_minmax(0,43rem)] lg:gap-20 lg:py-14">
      <article className="text-[1.0625rem]">
        <h1 className="text-display text-balance">{lesson.title}</h1>
        <div className="mt-6">
          {content.blocks.map((block, index) => (
            <BlockView key={index} block={block} />
          ))}
        </div>
        <Practice
          key={lesson.slug}
          id={`${course.slug}/${lesson.slug}`}
          next={`/courses/${course.slug}${next ? `/${next.slug}` : ""}`}
          nextLabel={next ? "Дуусгаад дараагийнх руу" : "Курсийг дуусгах"}
          practice={content.practice}
          quiz={content.quiz}
        />
      </article>
      <aside aria-label="Курсийн хичээлүүд" className="lg:sticky lg:top-28 lg:order-first lg:self-start">
        <Link href={`/courses/${course.slug}`} className="inline-flex min-h-11 items-center text-lg font-extrabold hover:underline">
          {course.title}
        </Link>
        <div className="mt-1 mb-4">
          <CourseProgress course={course.slug} lessons={course.lessons.map(({ slug }) => slug)} />
        </div>
        <LessonList
          course={course.slug}
          current={lesson.slug}
          lessons={course.lessons.map(({ slug, title, minutes, content }) => ({ slug, title, minutes, open: !!content }))}
        />
      </aside>
    </div>
  );
}
