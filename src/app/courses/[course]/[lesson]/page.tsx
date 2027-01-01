import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseProgress } from "@/components/CourseProgress";
import { LessonList } from "@/components/LessonList";
import { LessonBody } from "@/components/LessonBody";
import { PaidLesson } from "@/components/PaidLesson";
import { courses, findCourse } from "@/data/courses";

type Props = PageProps<"/courses/[course]/[lesson]">;

export const dynamicParams = false;

/** A paid lesson's page sells it; its text comes from the payment server. */
export const generateStaticParams = () =>
  courses.flatMap(({ slug, lessons }) =>
    lessons.filter(({ content, price }) => content || price).map((lesson) => ({ course: slug, lesson: lesson.slug })),
  );

async function find(params: Props["params"]) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const course = findCourse(courseSlug);
  const index = course?.lessons.findIndex(({ slug }) => slug === lessonSlug) ?? -1;
  const lesson = course?.lessons[index];
  if (!course || !(lesson?.content || lesson?.price)) notFound();
  return { course, lesson, next: course.lessons[index + 1] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params)).lesson.title };
}

export default async function LessonPage({ params }: Props) {
  const { course, lesson, next } = await find(params);
  const body = {
    id: `${course.slug}/${lesson.slug}`,
    next: `/courses/${course.slug}${next ? `/${next.slug}` : ""}`,
    nextLabel: next ? "Дуусгаад дараагийнх руу" : "Курсийг дуусгах",
  };

  return (
    <div className="shell grid gap-14 py-10 lg:grid-cols-[19rem_minmax(0,43rem)] lg:gap-20 lg:py-14">
      <article className="text-[1.0625rem]">
        <h1 className="text-display text-balance">{lesson.title}</h1>
        {lesson.content ? (
          <LessonBody {...body} content={lesson.content} />
        ) : (
          <PaidLesson {...body} key={body.id} price={lesson.price!} minutes={lesson.minutes} />
        )}
      </article>
      <aside aria-label="Курсийн хичээлүүд" className="lg:sticky lg:top-28 lg:order-first lg:self-start">
        <Link href={`/courses/${course.slug}`} className="inline-flex min-h-11 items-center text-lg font-bold hover:underline">
          {course.title}
        </Link>
        <div className="mt-1 mb-4">
          <CourseProgress course={course.slug} lessons={course.lessons.map(({ slug }) => slug)} />
        </div>
        <LessonList
          course={course.slug}
          current={lesson.slug}
          lessons={course.lessons.map(({ slug, title, minutes, price, content }) => ({ slug, title, minutes, price, open: !!content }))}
        />
      </aside>
    </div>
  );
}
