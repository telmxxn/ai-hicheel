import Link from "next/link";
import { courses } from "@/data/courses";
import { Mark } from "./Mark";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="shell flex flex-wrap justify-between gap-10 py-12">
        <div>
          <p className="flex items-center gap-2.5 text-lg font-extrabold">
            <Mark />
            AI хичээл
          </p>
          <p className="mt-3 max-w-[34ch]">Анхлан суралцагчдад зориулсан монгол хичээл.</p>
        </div>
        <nav aria-label="Бүх курс">
          <ul>
            {courses.map(({ slug, title }) => (
              <li key={slug}>
                <Link
                  href={`/courses/${slug}`}
                  className="inline-flex min-h-11 items-center font-bold underline-offset-4 hover:underline"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
