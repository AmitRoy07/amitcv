"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export default function IntroReveal() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), reduceMotion ? 450 : 1450);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[150] grid place-items-center overflow-hidden bg-clr_bg_secondary text-clr_text_primary"
          exit={{ y: "-100%", transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="studio-noise" />
          <div className="w-[min(92vw,1180px)]">
            <motion.p
              className="studio-label mb-5"
              initial={{ y: 18, opacity: 0, filter: "blur(8px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            >
              Frontend craft meets visual direction
            </motion.p>
            <motion.h1
              className="text-[clamp(4.2rem,17vw,16rem)] font-black uppercase leading-[0.78] tracking-normal"
              initial={{ y: 70, opacity: 0, filter: "blur(18px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              Amit Roy
            </motion.h1>
            <motion.div
              className="mt-7 h-px origin-left bg-clr_text_primary_yellow"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.05, ease: "easeInOut" }}
            />
            <motion.p
              className="mt-5 font-mono text-xs uppercase tracking-[0.28em] text-clr_text_neutral_light"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              UI/UX Designer & Frontend Developer
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
