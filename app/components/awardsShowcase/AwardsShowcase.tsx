"use client";

import { motion, useReducedMotion } from "motion/react";
import { AWARDS } from "@/utilities/portfolio.constant";

export default function AwardsShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="premium-section bg-clr_bg_footer/70">
      <div className="premium-container">
        <div className="mb-10 grid gap-5 md:grid-cols-[0.45fr_1fr]">
          <p className="premium-eyebrow">Recognition</p>
          <h2 className="max-w-4xl text-[clamp(3rem,7vw,7rem)] font-black uppercase leading-[0.9]">
            Quiet proof of consistent craft.
          </h2>
        </div>

        <div className="divide-y divide-clr_text_neutral_light/10 border-y border-clr_text_neutral_light/10">
          {AWARDS.map((award, index) => (
            <motion.article
              key={`${award.year}-${award.title}`}
              className="grid items-center gap-4 py-7 md:grid-cols-[0.22fr_1fr_0.4fr]"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: index * 0.05 }}
            >
              <p className="font-mono text-xl text-clr_text_primary_yellow">{award.year}</p>
              <h3 className="text-2xl font-black uppercase md:text-4xl">{award.title}</h3>
              <p className="premium-muted font-mono text-xs uppercase tracking-[0.22em] md:text-right">
                {award.source}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
