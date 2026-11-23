
import React from "react"
import { MovingBorder } from "./ui/moving-border-button"
import Link from "next/link"
import { cn } from "cn"
import { buttonVariants } from "./ui/button"

 function Herosection(){
   return (
   <div className="relative z-10 max-w-4xl">
    <h1 className="text-9xl font-bold tracking-tight sm:text-5xl md:text-7xl">
      Master the Art of Music
    </h1>
    <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:mt-6 sm:text-lg">
      Dive into our comprehensive music courses and transform your
      musical journey today. Whether you are a beginner or looking
      to refine your skills, join us to unlock your true potential.
    </p>
    <MovingBorder className="mt-6 sm:mt-8">
        <Link
          href="/Our-Courses/All-Courses"
          className={cn(
            buttonVariants({ variant: "ghost", size: "lg" }),
            "rounded-full px-8 py-6"
          )}
        >
          Explore Courses
        </Link>
      </MovingBorder>
  </div>
  )
}
export default Herosection