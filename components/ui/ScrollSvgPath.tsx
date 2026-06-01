"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type ScrollSvgPathProps = {
  variant?: "vertical" | "curved" | "zigzag" | "orbit" | "underline";
  className?: string;
  stroke?: string;
  strokeWidth?: number;
  delay?: number;
  opacity?: number;
};

const paths = {
  vertical: { viewBox: "0 0 80 520", d: "M40 0 V520" },
  curved: { viewBox: "0 0 520 220", d: "M10 180 C130 20 260 250 510 52" },
  zigzag: { viewBox: "0 0 520 180", d: "M10 90 L95 20 L180 150 L265 42 L350 138 L510 64" },
  orbit: {
    viewBox: "0 0 260 260",
    d: "M130 18 C192 18 242 68 242 130 C242 192 192 242 130 242 C68 242 18 192 18 130 C18 68 68 18 130 18Z",
  },
  underline: { viewBox: "0 0 520 70", d: "M10 42 C150 12 340 68 510 30" },
};

export default function ScrollSvgPath({
  variant = "vertical",
  className,
  stroke = "var(--accent)",
  strokeWidth = 1.5,
  delay = 0,
  opacity = 0.65,
}: ScrollSvgPathProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 20%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 1 : 0, 1]);
  const path = paths[variant];

  return (
    <span ref={ref} className={cn("pointer-events-none block", className)}>
      <svg
        aria-hidden="true"
        viewBox={path.viewBox}
        preserveAspectRatio="none"
        className="svg-line-system h-full w-full"
        style={{ opacity }}
      >
        <motion.path
          d={path.d}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength }}
          transition={{ delay, duration: reduceMotion ? 0 : 0.8, ease: "easeOut" }}
        />
      </svg>
    </span>
  );
}
