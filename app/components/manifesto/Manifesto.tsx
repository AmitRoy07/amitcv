"use client";

import { motion, useReducedMotion } from "motion/react";
import MotionShape from "@/components/ui/MotionShape";
import ScrollSvgPath from "@/components/ui/ScrollSvgPath";

const lines = [
  "Design is not decoration.",
  "Motion is not noise.",
  "Interfaces should feel intentional.",
];

export default function Manifesto() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="manifesto" className="studio-section border-y studio-line">
      <ScrollSvgPath variant="curved" className="absolute left-1/2 top-1/2 hidden h-48 w-[60rem] -translate-x-1/2 -translate-y-1/2 md:block" opacity={0.26} />
      <MotionShape variant="diamond" animation="pulse" className="right-[12vw] top-[18%]" size="sm" />
      <div className="studio-container grid gap-10 lg:grid-cols-[0.24fr_1fr]">
        <p className="studio-label">Manifesto</p>
        <div>
          {lines.map((line, index) => (
            <motion.h2
              key={line}
              className="overflow-hidden text-[clamp(3rem,8vw,9rem)] font-black uppercase leading-[0.88]"
              initial={reduceMotion ? false : { opacity: 0, y: 70, filter: "blur(10px)" }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.08, duration: 0.65 }}
            >
              {line}
            </motion.h2>
          ))}
          <p className="studio-muted mt-10 max-w-3xl text-xl leading-9">
            From Figma systems to production-ready components, I build interfaces that are usable,
            scalable, and memorable.
          </p>
        </div>
      </div>
    </section>
  );
}
