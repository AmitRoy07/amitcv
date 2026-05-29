"use client";

import ReactLenis from "lenis/react";
import PremiumHero from "@/app/components/premiumHero/PremiumHero";
import SelectedWork from "@/app/components/selectedWork/SelectedWork";
import AboutExperience from "@/app/components/aboutExperience/AboutExperience";
import SkillsShowcase from "@/app/components/skillsShowcase/SkillsShowcase";
import AwardsShowcase from "@/app/components/awardsShowcase/AwardsShowcase";
import ContactCTA from "@/app/components/contactCTA/ContactCTA";

export default function PremiumPortfolio() {
  return (
    <ReactLenis root options={{ lerp: 0.09, wheelMultiplier: 0.85 }}>
      <main className="premium-page">
        <PremiumHero />
        <SelectedWork />
        <AboutExperience />
        <SkillsShowcase />
        <AwardsShowcase />
        <ContactCTA />
      </main>
    </ReactLenis>
  );
}
