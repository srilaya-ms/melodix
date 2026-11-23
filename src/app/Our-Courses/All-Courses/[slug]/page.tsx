import Image from "next/image";
import { notFound } from "next/navigation";
import { courses } from "@/Data/courses";
import { InstructorAvatar } from "@/components/instructor-avatar";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find(
    (c) => c.slug.toLowerCase() === slug.toLowerCase()
  );

  if (!course) {
    notFound();
  }

  return (
    <main>
      

      <div className="mx-auto mt-15 max-w-3xl px-4 pb-24">
        

        <div className="mt-6 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            {course.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {course.information}
          </p>
          <p className="flex justify-center m-10">
            <Link
             href={`/book-demo?course=${course.slug}`}
             className="flex  h-14 w-full max-w-40 items-center justify-center rounded-xl border border-white/30 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
            > Book Demo </Link>
          </p>
        </div>

        <Accordion className="mt-11 w-full">
          {course.levels.map((level) => (
            <AccordionItem
              key={level.title}
              value={level.title}
              className="rounded-2xl border border-white/15 bg-white/5 px-6 backdrop-blur-md
                data-[state=open]:border-sky-200/40
                data-[state=open]:shadow-[0_0_24px_-6px_rgba(186,230,253,0.6)]
                not-last:mb-4"
            >
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                <span>
                  {level.title}{" "}
                  <span className="text-sm font-normal text-muted-foreground">
                    &middot; {level.duration}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2 pb-2 text-muted-foreground">
                  {level.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        
      </div>
      
    </main>
  );
}