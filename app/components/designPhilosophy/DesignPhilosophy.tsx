"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { PHILOSOPHY_LINES } from "@/utilities/portfolio.constant";

export default function DesignPhilosophy() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineX = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="cinematic-section cinematic-bg-primary relative overflow-hidden px-5 py-32 text-clr_text_primary md:px-8">
      <div className="cinematic-grain" />
      <div className="mx-auto max-w-7xl">
        <p className="cinematic-kicker mb-14">
          Design Philosophy
        </p>
        <div className="space-y-8">
          {PHILOSOPHY_LINES.map((line, index) => (
            <motion.h2
              key={line}
              className="text-[clamp(3.2rem,8.6vw,9rem)] font-black uppercase leading-[0.88] tracking-normal text-clr_text_primary"
              style={{ x: index % 2 === 0 ? lineX : undefined }}
              initial={{ opacity: 0, y: 70, filter: "blur(14px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ amount: 0.35 }}
              transition={{ duration: 0.8, delay: index * 0.08 }}
            >
              {line}
            </motion.h2>
          ))}
        </div>
      </div>
    </section>
  );
}
