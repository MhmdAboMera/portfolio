"use client";

import { motion, Variants } from "framer-motion";

import { cn } from "@/lib/utils";

interface GradualSpacingProps {
  text: string;
  duration?: number;
  delayMultiple?: number;
  framerProps?: Variants;
  className?: string;
}

export function GradualSpacing({
  text,
  duration = 0.5,
  delayMultiple = 0.04,
  framerProps = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  },
  className,
}: GradualSpacingProps) {
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: delayMultiple } },
  };

  return (
    <motion.h2
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={container}
      className={cn(
        "flex flex-wrap justify-center gap-x-[0.3em] text-center font-display font-bold tracking-tight text-black drop-shadow-sm dark:text-white",
        "text-3xl leading-tight py-3 sm:text-5xl md:text-7xl md:leading-[5rem] md:py-4",
        className
      )}
    >
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden="true" className="inline-flex whitespace-nowrap">
          {word.split("").map((char, i) => (
            <motion.span
              key={i}
              variants={framerProps}
              transition={{ duration }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h2>
  );
}
