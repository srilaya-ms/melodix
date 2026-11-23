import { allCourses } from "@/Data/allcourses";
import { AllCoursesCard } from "@/components/allCourses-card";

export default function AllCoursesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Our Courses
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
          All Courses
        </h1>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {allCourses.map((course) => (
          <AllCoursesCard key={course.id} allCourse={course} />
        ))}
      </div>
    </main>
  );
}