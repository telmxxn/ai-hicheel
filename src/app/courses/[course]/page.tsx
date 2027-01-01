import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonList } from "@/components/LessonList";
import { courses, findCourse } from "@/data/courses";

export const dynamicParams = false;

export const generateStaticParams = () => courses.map(({ slug }) => ({ course: slug }));

export async function generateMetadata({ params }: PageProps<"/courses/[course]">): Promise<Metadata> {
  const course = findCourse((await params).course);
  return { title: course?.title, description: course?.description };
}

export default async function CoursePage({ params }: PageProps<"/courses/[course]">) {
  const course = findCourse((await params).course);
  if (!course) notFound();
  const { slug, title, description, free, lessons } = course;

  return (
    <div className="shell grid gap-12 pt-36 pb-28 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <div>
        <h1 className="text-display text-balance">{title}</h1>
        <p className="mt-5 max-w-[52ch] text-lg text-ash">{description}</p>
        {free ? (
          <Link
            href={`/courses/${slug}/${lessons[0].slug}`}
            className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-blue px-6 font-medium hover:bg-blue-deep"
          >
            Хичээлээ эхлэх
          </Link>
        ) : (
          <p className="mt-8 max-w-[44ch] rounded-xl border border-snow/15 bg-graphite p-5">
            Курсийг бэлтгэж байна. Нээгдэхэд QPay-ээр нэг удаа төлж авна.
          </p>
        )}
      </div>
      <section aria-labelledby="lessons">
        <h2 id="lessons" className="mb-4 text-2xl tracking-tight">
          Хичээлүүд
        </h2>
        <LessonList
          course={slug}
          lessons={lessons.map(({ slug, title, minutes, content }) => ({ slug, title, minutes, open: !!content }))}
        />
      </section>
    </div>
  );
}
