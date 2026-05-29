"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { TIMELINE_CHAPTERS } from "@/utilities/portfolio.constant";
import { useSound } from "@/app/components/soundController/SoundController";
import { cn } from "@/lib/utils";

function TimelineFrame({
  chapter,
  index,
  onActive,
}: {
  chapter: (typeof TIMELINE_CHAPTERS)[number];
  index: number;
  onActive: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.55, margin: "-20% 0px -20% 0px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <motion.article
      ref={ref}
      className={cn(
        "relative grid min-h-[70svh] items-center border-y border-clr_text_neutral_light/10 py-16 md:grid-cols-[0.35fr_1fr]",
        "before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-clr_text_primary_yellow/35"
      )}
      initial={{ opacity: 0.35, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={{ amount: 0.45 }}
      transition={{ duration: reduceMotion ? 0 : 0.7 }}
    >
      <div className="relative pl-8">
        <span className="cinematic-token-glow absolute left-[-0.44rem] top-2 h-3 w-3 rounded-full bg-clr_text_primary_yellow" />
        <p className="cinematic-muted font-mono text-xs uppercase tracking-[0.45em]">
          {chapter.label}
        </p>
        <h3 className="mt-4 text-[clamp(3rem,8vw,8rem)] font-black leading-none text-clr_text_primary/95">
          {chapter.year}
        </h3>
      </div>
      <div className="mt-10 max-w-3xl pl-8 md:mt-0">
        <p className="cinematic-kicker text-sm">
          Chapter {String(index + 1).padStart(2, "0")}
        </p>
        <h4 className="mt-4 text-[clamp(2.2rem,5vw,5rem)] font-black uppercase leading-[0.94]">
          {chapter.title}
        </h4>
        <p className="cinematic-copy mt-6 max-w-2xl text-lg leading-8">
          {chapter.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function StoryTimeline() {
  const [active, setActive] = useState(0);
  const lastActiveRef = useRef(0);
  const { playChapter } = useSound();

  const handleActive = (index: number) => {
    setActive(index);
    if (lastActiveRef.current !== index) {
      lastActiveRef.current = index;
      playChapter();
    }
  };

  return (
    <section id="story" className="cinematic-section cinematic-bg-secondary relative px-5 py-24 text-clr_text_primary md:px-8">
      <div className="cinematic-grain" />
      <div className="mx-auto max-w-7xl">
        <div className="sticky top-0 z-10 -mx-5 border-y border-clr_text_neutral_light/10 bg-clr_bg_footer/85 px-5 py-5 backdrop-blur-xl md:-mx-8 md:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <p className="cinematic-muted font-mono text-xs uppercase tracking-[0.42em]">
              Story Timeline
            </p>
            <p className="cinematic-kicker text-xs tracking-[0.28em]">
              Reel {String(active + 1).padStart(2, "0")} /{" "}
              {String(TIMELINE_CHAPTERS.length).padStart(2, "0")}
            </p>
          </div>
        </div>
        {TIMELINE_CHAPTERS.map((chapter, index) => (
          <TimelineFrame
            key={`${chapter.year}-${chapter.title}`}
            chapter={chapter}
            index={index}
            onActive={handleActive}
          />
        ))}
      </div>
    </section>
  );
}
