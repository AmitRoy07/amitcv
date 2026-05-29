"use client";

import { motion, useReducedMotion } from "motion/react";
import { AWARDS } from "@/utilities/portfolio.constant";

export default function Recognition() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="recognition" className="studio-section">
      <div className="studio-container">
        <div className="mb-10 grid gap-6 lg:grid-cols-[0.28fr_1fr]">
          <p className="studio-label">Recognition</p>
          <h2 className="text-[clamp(3rem,8vw,8rem)] font-black uppercase leading-[0.88]">
            Awards, credits, proof.
          </h2>
        </div>
        <div className="divide-y divide-clr_text_neutral_light/12 border-y border-clr_text_neutral_light/12">
          {AWARDS.map((award, index) => (
            <motion.div
              key={`${award.year}-${award.title}`}
              className="grid gap-4 py-7 md:grid-cols-[0.2fr_1fr_0.4fr] md:items-center"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: index * 0.05 }}
            >
              <p className="font-mono text-clr_text_primary_yellow">{award.year}</p>
              <h3 className="text-3xl font-black uppercase md:text-5xl">{award.title}</h3>
              <p className="studio-muted font-mono text-xs uppercase tracking-[0.22em] md:text-right">{award.source}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
