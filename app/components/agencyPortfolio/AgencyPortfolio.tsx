"use client";

import ReactLenis from "lenis/react";
import IntroReveal from "@/app/components/introReveal/IntroReveal";
import AgencyHero from "@/app/components/agencyHero/AgencyHero";
import Manifesto from "@/app/components/manifesto/Manifesto";
import ProjectIndex from "@/app/components/projectIndex/ProjectIndex";
import ExperienceStudio from "@/app/components/experienceStudio/ExperienceStudio";
import Capabilities from "@/app/components/capabilities/Capabilities";
import TechnologyIndex from "@/app/components/technologyIndex/TechnologyIndex";
import Recognition from "@/app/components/recognition/Recognition";
import FinalContact from "@/app/components/finalContact/FinalContact";

export default function AgencyPortfolio() {
  return (
    <ReactLenis root options={{ lerp: 0.08, wheelMultiplier: 0.9 }}>
      <main className="studio-page">
        <IntroReveal />
        <AgencyHero />
        <Manifesto />
        <ProjectIndex />
        <ExperienceStudio />
        <Capabilities />
        <TechnologyIndex />
        <Recognition />
        <FinalContact />
      </main>
    </ReactLenis>
  );
}
