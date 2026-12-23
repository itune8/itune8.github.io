"use client";

import { motion } from "framer-motion";

import { marqueeWords } from "@/data";

export function Marquee() {
  const row = [...marqueeWords, ...marqueeWords];

  return (
    <div className="relative py-6 border-y border-white/10 bg-white/[0.02] overflow-hidden" aria-label="Highlights">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-10" aria-hidden="true" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-10" aria-hidden="true" />
      <motion.div
        className="flex gap-10 whitespace-nowrap w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {row.map((word, i) => (
          <span key={i} className="flex items-center gap-10 text-lg md:text-2xl font-semibold text-white/80">
            {word}
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
