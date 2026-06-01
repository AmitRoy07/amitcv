"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { PREMIUM_PROFILE, PROFILE } from "@/utilities/portfolio.constant";
import MotionShape from "@/components/ui/MotionShape";
import ScrollSvgPath from "@/components/ui/ScrollSvgPath";
import TwoToneIcon from "@/components/ui/TwoToneIcon";

export default function AgencyHero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 74, y: 28 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);
  const headlineX = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -42]);

  return (
    <section
      ref={ref}
      id="home"
      className="studio-section flex min-h-[115svh] items-end pt-36"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setSpotlight({
          x: ((event.clientX - rect.left) / rect.width) * 100,
          y: ((event.clientY - rect.top) / rect.height) * 100,
        });
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, hsl(var(--clr_text_primary_yellow) / 0.12), transparent 24rem)`,
        }}
      />
      <div className="studio-noise" />
      <ScrollSvgPath variant="orbit" className="absolute right-[2vw] top-[7svh] hidden h-[32rem] w-[32rem] md:block" opacity={0.28} />
      <ScrollSvgPath variant="curved" className="absolute bottom-[18svh] left-[4vw] hidden h-40 w-[42rem] lg:block" opacity={0.22} />
      <MotionShape variant="bracket" animation="drift" className="right-[37vw] top-[18svh]" size="lg" />
      <MotionShape variant="plus" animation="rotate" className="right-[8vw] top-[7svh]" />
      <MotionShape variant="cursor-mark" animation="float" className="left-[7vw] bottom-[22svh]" size="sm" />
      <motion.div
        className="absolute right-[4vw] top-[12svh] z-0 h-[72svh] w-[min(34vw,30rem)] min-w-[14rem] overflow-hidden rounded-[1.1rem] border border-clr_text_neutral_light/10"
        style={{ y: portraitY }}
      >
        <Image
          src={PROFILE.profileImage}
          alt="Amit Roy"
          fill
          priority
          sizes="(max-width: 768px) 70vw, 34vw"
          className="object-cover object-center grayscale-[0.12] contrast-125"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,hsl(var(--clr_bg_secondary)/0.88))]" />
      </motion.div>

      <div className="studio-container relative z-10 grid gap-10">
        <div className="grid gap-6 md:grid-cols-[0.22fr_1fr_0.28fr]">
          <p className="studio-label md:pt-4">Amit Roy</p>
          <motion.h1
            style={{ x: headlineX }}
            className="max-w-6xl text-[clamp(4.4rem,11vw,13rem)] font-black uppercase leading-[0.78] tracking-normal"
          >
            Interactive
            <br />
            Web Experiences
            <br />
            With Design
            <br />
            Intent.
          </motion.h1>
          <div className="hidden self-end md:block">
            <Link href="#work" className="studio-button">
              View Work
              <ArrowDownRight size={17} />
            </Link>
          </div>
        </div>

        <div className="grid gap-8 border-t border-clr_text_neutral_light/12 pt-8 md:grid-cols-[0.52fr_1fr]">
          <p className="studio-muted max-w-2xl text-lg leading-8 md:text-xl">
            {PREMIUM_PROFILE.supportingText.replace(
              "UI/UX Designer & Frontend Developer creating",
              "I'm Amit Roy, a UI/UX Designer and Frontend Developer creating"
            )}
          </p>
          <div className="grid gap-3 text-sm uppercase tracking-[0.14em] text-clr_text_neutral_light sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Based in Kolkata, India", icon: "responsive" as const },
              { label: "5.5+ years experience", icon: "performance" as const },
              { label: "React / Next.js / Motion / UI Design", icon: "react" as const },
              { label: "Available for selected projects", icon: "arrow" as const },
            ].map((item) => (
              <div key={item.label} className="flex gap-3 border-t border-clr_text_neutral_light/12 pt-3">
                <TwoToneIcon name={item.icon} size={22} animated />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
