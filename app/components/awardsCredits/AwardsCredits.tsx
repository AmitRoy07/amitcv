"use client";

import { motion } from "motion/react";
import { AWARDS } from "@/utilities/portfolio.constant";

export default function AwardsCredits() {
  return (
    <section className="cinematic-section cinematic-bg-secondary relative overflow-hidden px-5 py-28 text-clr_text_primary md:px-8">
      <div className="cinematic-grain" />
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,hsl(var(--clr_bg_secondary)),transparent)]" />
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="cinematic-kicker">
            Awards / Recognition
          </p>
          <h2 className="mt-6 text-[clamp(3rem,7vw,7rem)] font-black uppercase leading-[0.9]">
            Credits earned in the making.
          </h2>
        </div>
        <div className="space-y-4">
          {AWARDS.map((award, index) => (
            <motion.article
              key={`${award.title}-${award.year}`}
              className="grid items-center gap-6 border-y border-clr_text_neutral_light/10 py-8 md:grid-cols-[0.35fr_1fr_0.4fr]"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.09 }}
            >
              <p className="cinematic-muted font-mono text-4xl font-black">{award.year}</p>
              <h3 className="text-[clamp(2rem,5vw,4.8rem)] font-black uppercase leading-none">
                {award.title}
              </h3>
              <p className="cinematic-kicker text-xs tracking-[0.32em] md:text-right">
                {award.source}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
