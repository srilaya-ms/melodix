import React from "react";
import ReviewCard from "./reviewCards";
import { reviews } from "@/Data/reviews";
import Link from "next/link";


function ReviewSection() {
  return (
    <section className="bg-black px-6 py-24 md:px-10 lg:px-16">
        
        <div  className="mx-auto max-w-7xl rounded-[1rem] bg-black
        border px-6 py-16 md:px-10 lg:px-14">
          
          <div className="mb-14 text-center">
            {/* for section heading and info */}
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">
            Student Reviews </p>

            <h2 className="font-serif text-4xl font-semibold text-white md:text-5xl">
            What Our Students Say </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400">
            Hear from students who have grown their skills, confidence, and
            passion for music with us. </p>
        </div>

        {/*review cards*/}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        { reviews.map((review)=>(
            <ReviewCard key={review.id} review={review}/>
        ))}
        </div>
        
        </div>
          <div className="mt-7 flex justify-center">
        <Link
          href="/"
           className="flex h-14 w-full max-w-40 items-center justify-center rounded-xl border border-white/30 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
        >
          Go Back 
        </Link>
      </div>
    </section>
  )
}

export default ReviewSection