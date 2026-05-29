"use client";

import dynamic from "next/dynamic";
import ReactLenis from "lenis/react";
import { SoundProvider } from "@/app/components/soundController/SoundController";

const CinematicPreloader = dynamic(
  () => import("@/app/components/cinematicPreloader/CinematicPreloader"),
  { ssr: false }
);
const CinematicHero = dynamic(
  () => import("@/app/components/cinematicHero/CinematicHero"),
  { ssr: false }
);
const StoryTimeline = dynamic(
  () => import("@/app/components/storyTimeline/StoryTimeline"),
  { ssr: false }
);
const FeaturedWork = dynamic(
  () => import("@/app/components/featuredWork/FeaturedWork"),
  { ssr: false }
);
const SkillsUniverse = dynamic(
  () => import("@/app/components/skillsUniverse/SkillsUniverse"),
  { ssr: false }
);
const DesignPhilosophy = dynamic(
  () => import("@/app/components/designPhilosophy/DesignPhilosophy"),
  { ssr: false }
);
const AwardsCredits = dynamic(
  () => import("@/app/components/awardsCredits/AwardsCredits"),
  { ssr: false }
);
const ContactFinale = dynamic(
  () => import("@/app/components/contactFinale/ContactFinale"),
  { ssr: false }
);
const SoundController = dynamic(
  () => import("@/app/components/soundController/SoundController"),
  { ssr: false }
);

export default function CinematicHome() {
  return (
    <SoundProvider>
      <ReactLenis root options={{ lerp: 0.08, wheelMultiplier: 0.9 }}>
        <main className="cinematic-page bg-clr_bg_secondary text-clr_text_primary">
          <CinematicPreloader />
          <SoundController />
          <CinematicHero />
          <StoryTimeline />
          <FeaturedWork />
          <SkillsUniverse />
          <DesignPhilosophy />
          <AwardsCredits />
          <ContactFinale />
        </main>
      </ReactLenis>
    </SoundProvider>
  );
}
