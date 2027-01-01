import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseProgress } from "@/components/CourseProgress";
import { LessonList } from "@/components/LessonList";
import { courses, findCourse } from "@/data/courses";
import { selling } from "@/data/server";
import { coursePhoto } from "@/photos";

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
    <>
      <div className="bg-mist">
        <div className="shell grid items-center gap-8 py-10 md:grid-cols-[1fr_26rem] lg:py-16">
          <div>
            <h1 className="text-display text-balance">{title}</h1>
            <p className="mt-4 max-w-[56ch] text-lg">{description}</p>
            {free ? (
              <Link href={`/courses/${slug}/${lessons[0].slug}`} className="button mt-7">
                Хичээлээ эхлэх
              </Link>
            ) : (
              <p className="mt-7 max-w-[48ch] font-bold">
                {selling
                  ? "Хэрэгтэй хичээлээ сонгоод QPay-ээр төлнө. Хичээл бүрийг тусад нь авна."
                  : "Курсийг бэлтгэж байна. Нээгдэхэд хичээл бүрийг тусад нь QPay-ээр төлж авна."}
              </p>
            )}
          </div>
          <Image src={coursePhoto[slug]} alt="" priority unoptimized className="aspect-[3/2] w-full rounded-2xl object-cover" />
        </div>
      </div>
      <section aria-labelledby="lessons" className="shell max-w-4xl py-12 lg:py-16">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
          <h2 id="lessons" className="text-2xl font-bold">
            Хичээлүүд
          </h2>
          {free && (
            <div className="w-full sm:w-72">
              <CourseProgress course={slug} lessons={lessons.map((lesson) => lesson.slug)} />
            </div>
          )}
        </div>
        <LessonList
          course={slug}
          lessons={lessons.map(({ slug, title, minutes, price, content }) => ({ slug, title, minutes, price, open: !!content }))}
        />
      </section>
    </>
  );
}
