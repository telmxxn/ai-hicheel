import Link from "next/link";
import { courses } from "@/data/courses";

export function Footer() {
  return (
    <footer className="mx-1.5 mb-1.5 rounded-[0.625rem] border border-snow/8 bg-graphite">
      <div className="shell grid gap-10 py-14 md:grid-cols-2">
        <div>
          <p className="text-lg font-semibold tracking-tight">AI хичээл</p>
          <p className="mt-2 max-w-[36ch] text-ash">
            Анхлан суралцагчдад зориулсан монгол хичээл.
          </p>
        </div>
        <nav aria-label="Бүх курс">
          <ul>
            {courses.map(({ slug, title }) => (
              <li key={slug}>
                <Link
                  href={`/courses/${slug}`}
                  className="inline-flex min-h-11 items-center decoration-2 underline-offset-8 hover:underline"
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
