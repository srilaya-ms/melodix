import Link from "next/link";
import type { Course } from "@/Data/courses";


export function CourseCard({ course }: { course: Course }) {
  return (
    <article
      className="flex flex-col m-4 items-center rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur-md text-center
        "
    >
      <h3 className="text-2xl mt-2 font-semibold">{course.title}</h3>
      <p className="mt-3 text-xl text-sky-300/80">
        Instructor: {course.instructor}
      </p>
      <p className="m-3 p-2 text-sm text-muted-foreground">{course.description}</p>

      <Link
        href={course.href}
        className="mt-auto rounded-md  bg-sky-300/80 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-400/90"
      >
        View more
      </Link>
    </article>
  );
}    

{/*import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/Data/courses";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article
      className="flex flex-col overflow-hidden rounded-2xl border border-sky-200/40 bg-card
        shadow-[0_0_24px_-6px_rgba(186,230,253,0.6)]
        transition-all duration-300
        hover:border-violet-300/70 hover:shadow-[0_0_36px_-4px_rgba(196,181,253,0.7)]"
    >
      <div className="relative h-40 w-full">
        <Image
          src={course.instrumentImage}
          alt={course.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col items-center p-6 text-center">
        <h3 className="text-xl font-semibold">{course.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Beginner &middot; Intermediate &middot; Professional
        </p>

        <Link
          href={course.href}
          className="mt-6 rounded-md bg-white px-5 py-2 text-sm font-medium text-black transition-colors hover:bg-white/85"
        >
          View More
        </Link>
      </div>
    </article>
  );
}*/}