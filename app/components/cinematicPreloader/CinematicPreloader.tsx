"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useSound } from "@/app/components/soundController/SoundController";

export default function CinematicPreloader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();
  const { unlockSound } = useSound();

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), reduceMotion ? 700 : 2200);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  const enterWithSound = () => {
    unlockSound();
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="cinematic-bg-primary fixed inset-0 z-[140] overflow-hidden text-clr_text_primary"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(14px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="cinematic-grain" />
          <div className="cinematic-ambient" />
          <motion.div
            className="absolute left-0 top-1/2 h-px w-full bg-clr_text_primary_yellow/35"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 1, 0] }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />
          <div className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-6 text-center">
            <motion.p
              className="cinematic-kicker mb-5 tracking-[0.55em]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Portfolio Film 2026
            </motion.p>
            <motion.h1
              className="text-[clamp(4rem,14vw,13rem)] font-black uppercase leading-[0.78] tracking-normal"
              initial={{ opacity: 0, letterSpacing: "0.18em", y: 35 }}
              animate={{ opacity: 1, letterSpacing: "0em", y: 0 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            >
              Amit Roy
            </motion.h1>
            <motion.p
              className="cinematic-copy mt-7 max-w-2xl text-base md:text-xl"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              Designing interfaces. Engineering motion. Building digital stories.
            </motion.p>
            <motion.button
              type="button"
              onClick={enterWithSound}
              className="cinematic-cta-primary cursor-interact mt-10 rounded-full px-6 py-3 text-sm uppercase tracking-[0.22em] transition"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              Enter with sound
            </motion.button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
