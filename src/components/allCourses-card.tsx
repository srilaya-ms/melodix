import Image from "next/image";
import { allCourse } from "@/Data/allcourses";
import Link from "next/link";

export function AllCoursesCard({
  allCourse,
}: {
  allCourse: allCourse;
}) {
  return (
    <article
      className="group flex h-full  min-h-82.5 flex-col
        rounded-2xl border border-white/10
        bg-[#0d0d0d] p-6
        transition-all duration-300 ease-out
        hover:-translate-y-2 hover:border-sky-300/50
        hover:bg-[#111111]"
    >
      {/* Title and instructor */}
      <div className="flex w-full items-start justify-between gap-3">
        <h3 className="min-w-0 flex-1 text-left text-xl
          font-semibold leading-snug text-white">
          {allCourse.title}
        </h3>
         
        <span className="shrink-0 rounded-full bg-white
          px-3 py-1 text-xs font-medium text-black">
          {allCourse.instructor}
        </span>
      </div>

      {/* Instrument image */}
      <div className="relative mt-5 h-36 w-full
        overflow-hidden rounded-xl">
        <Image
          src={allCourse.image}
          alt={allCourse.title}
          fill
          sizes="(max-width: 640px) 100vw,
            (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform
            duration-500 group-hover:scale-105"
        />
      </div>

      {/* Course levels */}
      <div className="mt-6 flex flex-nowrap items-center
        gap-2 whitespace-nowrap text-sm text-neutral-400">
        <span>Beginner</span>
        <span className="text-sky-300">•</span>
        <span>Advanced</span>
        <span className="text-sky-300">•</span>
        <span>Professional</span>
      </div>

      {/* Buttons */}
      <div className="mt-auto flex w-full gap-3 pt-8">
        <Link
          href={allCourse.href}
          className="flex min-h-10 min-w-0 flex-1
            items-center justify-center rounded-lg
            border border-neutral-700 bg-black px-3 py-2
            text-center text-sm font-medium text-white
            hover:bg-white/10"
        >
          Learn more
        </Link>

        <Link
          href={allCourse.videolink}
          className="flex min-h-10 min-w-0 flex-1 items-center justify-center rounded-lg
            border border-neutral-700 bg-black px-3 py-2
            text-center text-sm font-medium text-white
              hover:bg-white/10"
        >
          View video
        </Link>
      </div>
    </article>
  );
}
