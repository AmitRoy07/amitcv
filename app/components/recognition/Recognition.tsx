"use client";

import { motion, useReducedMotion } from "motion/react";
import { AWARDS } from "@/utilities/portfolio.constant";
import SectionDivider from "@/components/ui/SectionDivider";
import TwoToneIcon from "@/components/ui/TwoToneIcon";
import { cn } from "@/lib/utils";

type RecognitionProps = {
  compact?: boolean;
};

export default function Recognition({ compact = false }: RecognitionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="recognition" className="studio-section">
      <SectionDivider
        index="08"
        label="Recognition"
        variant="line-draw"
        className={compact ? "-mt-12 mb-12" : "-mt-20 mb-20"}
      />
      <div className="studio-container">
        <div className="mb-10 grid gap-6 lg:grid-cols-[0.28fr_1fr]">
          <p className="studio-label">Recognition</p>
          <h2
            className={cn(
              "font-black uppercase leading-[0.95]",
              compact ? "text-[clamp(2.2rem,5vw,4.5rem)]" : "text-[clamp(3rem,8vw,8rem)]"
            )}
          >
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
              <p className="inline-flex items-center gap-3 font-mono text-clr_text_primary_yellow">
                <TwoToneIcon name="award" size={24} animated />
                {award.year}
              </p>
              <h3 className={cn("font-black uppercase", compact ? "text-2xl md:text-3xl" : "text-3xl md:text-5xl")}>
                {award.title}
              </h3>
              <p className="studio-muted font-mono text-xs uppercase tracking-[0.22em] md:text-right">{award.source}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
