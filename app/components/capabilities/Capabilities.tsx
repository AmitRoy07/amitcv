"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { CAPABILITIES } from "@/utilities/portfolio.constant";

export default function Capabilities() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="capabilities" className="studio-section">
      <div className="studio-container">
        <div className="mb-14 grid gap-6 lg:grid-cols-[0.28fr_1fr]">
          <p className="studio-label">Capabilities</p>
          <h2 className="text-[clamp(3.6rem,9vw,10rem)] font-black uppercase leading-[0.82]">
            What I can build
          </h2>
        </div>

        <div className="border-t border-clr_text_neutral_light/12">
          {CAPABILITIES.map((item, index) => {
            const isActive = active === index;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                className="group w-full border-b border-clr_text_neutral_light/12 py-6 text-left"
              >
                <div className="grid gap-4 md:grid-cols-[0.12fr_1fr_auto] md:items-start">
                  <p className="font-mono text-sm text-clr_text_primary_yellow">{String(index + 1).padStart(2, "0")}</p>
                  <div>
                    <h3 className="text-[clamp(2rem,5vw,5rem)] font-black uppercase leading-[0.9] transition group-hover:translate-x-2 group-hover:text-clr_text_primary_yellow">
                      {item.title}
                    </h3>
                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <motion.p
                          className="studio-muted max-w-2xl overflow-hidden text-lg leading-8"
                          initial={reduceMotion ? false : { height: 0, opacity: 0, y: -8 }}
                          animate={reduceMotion ? undefined : { height: "auto", opacity: 1, y: 0 }}
                          exit={reduceMotion ? undefined : { height: 0, opacity: 0, y: -8 }}
                        >
                          {item.description}
                        </motion.p>
                      ) : null}
                    </AnimatePresence>
                  </div>
                  <ArrowUpRight className="mt-2 text-clr_text_neutral_light transition group-hover:rotate-45 group-hover:text-clr_text_primary_yellow" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
