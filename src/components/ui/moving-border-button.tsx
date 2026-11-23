"use client";

import { ReactNode } from "react";
import { motion } from "motion/react";

export function MovingBorder({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-block overflow-hidden rounded-full p-px ${className}`}
    >
      <motion.span
        className="absolute inset-[-1000%]"
        style={{
          background:
            "conic-gradient(from 90deg at 50% 50%, oklch(0.55 0.2 260) 0%, transparent 50%, oklch(0.65 0.15 175) 100%)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 3, ease: "linear", repeat: Infinity }}
      />
      <div className="relative rounded-full bg-background">{children}</div>
    </div>
  );
}