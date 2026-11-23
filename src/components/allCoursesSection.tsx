
import { AllCoursesCard } from "@/components/allCourses-card";
import { allCourses } from "@/Data/allcourses";

export default function AllCoursesSection() {
  return (
    <section className="w-full bg-black px-6 py-12">
      <div className="mb-12 text-center">
        <p className="mb-3 text-sm font-semibold uppercase
          tracking-[0.2em] text-white">
          Our Courses
        </p>

        <h1 className="text-2xl font-md text-white md:text-5xl">
          All Courses
        </h1>
      </div>

      <div className="mx-auto grid w-full max-w-362.5
        grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {allCourses.map((course) => (
          <AllCoursesCard
            key={course.id}
            allCourse={course}
          />
        ))}
      </div>
    </section>
  );
}
