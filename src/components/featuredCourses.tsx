import Link from "next/link";
import { courses } from "@/Data/courses";
import { CourseCard } from "@/components/course-card";

export default function FeaturedCourses() {
  return (
    <section className="mx-auto max-w-full px-4 py-16 sm:py-24 bg-black">
      <div className="text-center">
        <p className="text-3xl  font-bold uppercase tracking-widest text-violet-300/90">
          Featured Courses
        </p>
        <h2 className="mt-5 text-2xl  tracking-tight sm:text-5xl">
          Learn With the Best
        </h2>
      </div>

      <div className="mt-15 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      <div className="mt-15 flex justify-center">
        <Link
          href="/Our-Courses/All-Courses"
           className="flex h-14 w-full max-w-40 items-center justify-center rounded-xl border border-white/30 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
        >
          View All Courses
        </Link>
      </div>
    </section>
  );
}