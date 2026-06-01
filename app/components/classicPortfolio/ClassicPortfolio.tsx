"use client";

import ReactLenis from "lenis/react";
import Intro from "@/app/components/intro/Intro";
import FAQ from "@/app/components/faq/FAQ";
import { Skiper31 } from "@/app/components/textScrollAnimation/TextScrollAnimation";
import ClassicWork from "@/app/components/classicWork/ClassicWork";
import Recognition from "@/app/components/recognition/Recognition";
import FinalContact from "@/app/components/finalContact/FinalContact";

export default function ClassicPortfolio() {
  return (
    <ReactLenis root options={{ lerp: 0.09, wheelMultiplier: 0.9 }}>
      <main className="bg-clr_bg_secondary text-clr_text_primary">
        <section id="classic-home">
          <Intro />
        </section>
        <ClassicWork />
        <section id="classic-faq">
          <FAQ />
        </section>
        <Skiper31 />
        <Recognition compact />
        <FinalContact compact />
      </main>
    </ReactLenis>
  );
}
