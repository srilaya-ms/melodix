"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import type { review } from "@/Data/reviews";

interface ReviewCardProps {
  review: review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <motion.div
      className="h-full"
      style={{
        perspective: "1000px",
      }}
      whileHover={{
        y: -14,
        scale: 1.03,
        rotateX: 2,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 18,
      }}
    >
      <Card
        className=" group relative h-full min-h-80 overflow-hidden rounded-3xl border border-violet-200/50  bg-violet-400/80  text-white shadow-[0_8px_0_rgba(0,0,0,0.25)] transition-colors duration-300  hover:bg-sky-300/9 "
      >
        {/* Decorative music element */}
        <span
          className=" absolute right-6 top-5 select-none  text-3xl  opacity-50  transition-transform  duration-300  group-hover:-translate-y-1  group-hover:rotate- "
        >
          ♪
        </span>

        {/* Decorative music element */}
        <span
          className=" absolute bottom-6 left-6 select-none text-2xl opacity-40  transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-[-8deg "
        >
          ♫
        </span>

        <CardContent className="flex h-full flex-col justify-between p-8">
          <div>
            {/* Rating */}
            <div className="mb-7 flex gap-1 text-lg">
              {Array.from({ length: review.rating }).map((_, index) => (
                <span key={index}>★</span>
              ))}
            </div>

            {/* Review */}
            <blockquote className="relative max-w-md text-lg leading-8 text-white/80">
              <span className="absolute -left-4 -top-5 text-4xl font-serif opacity-30">
                “
              </span>

              {review.review}
            </blockquote>
          </div>

          {/* Student details */}
          <div className="mt-8">
            <h3 className="font-serif text-xl font-semibold">{review.name}</h3>

            <p className="mt-1 text-sm font-medium text-black/60">
              {review.instrument}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
