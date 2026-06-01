"use client";

import global from "@/theme/global/global.module.scss";
import { motion, type MotionValue, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { UTILITY_CONSTANT } from "@/utilities/utilityConstant";

type CharacterProps = {
  char: string;
  index: number;
  centerIndex: number;
  scrollYProgress: MotionValue<number>;
};

/**
 * CharacterV1 - Text character animation component
 * Animates individual characters with horizontal movement and 3D rotation
 */
const CharacterV1 = ({
  char,
  index,
  centerIndex,
  scrollYProgress,
}: CharacterProps) => {
  const isSpace = char === " ";

  // Calculate how far this character is from the center
  const distanceFromCenter = index - centerIndex;

  // Horizontal movement: characters spread out initially, then come together
  // Multiplier controls how far characters move (50px per distance unit)
  const x = useTransform(
    scrollYProgress,
    [0, 0.5], // Animation progresses from scroll start (0) to end (1)
    [distanceFromCenter * 50, 0] // Start spread out, end at position 0
  );
  
  // 3D rotation on X-axis for depth effect
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 50, 0] // Rotation matches horizontal movement
  );

  return (
    <motion.span
      className={cn(
        "inline-block consolas text-[clamp(2.1rem,5vw,4.75rem)] font-bold leading-none text-clr_text_primary tracking-wide",
        isSpace && "w-4"
      )}
      style={{
        x,
        rotateX,
      }}
    >
      {char}
    </motion.span>
  );
};

/**
 * CharacterV3 - Icon/card animation component
 * Animates icons with horizontal/vertical movement, rotation, and scaling
 */
const CharacterV3 = ({
  char,
  index,
  centerIndex,
  scrollYProgress,
}: CharacterProps) => {
  const isSpace = char === " ";
  
  // Calculate distance from center for positioning
  const distanceFromCenter = index - centerIndex;

  // Horizontal movement: wider spread (90px) for larger icon cards
  const x = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 90, 0]
  );
  
  // Z-axis rotation for spinning effect
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 50, 0]
  );

  // Vertical arc movement: icons start higher, end at baseline
  // Using abs() ensures all icons move down regardless of position
  const y = useTransform(
    scrollYProgress,
    [0, 0.5], 
    [-Math.abs(distanceFromCenter) * 20, 0]
  );
  
  // Scale animation: icons start smaller (25%), grow to full size (100%)
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.25, 1]);

  return (
    <>
      <motion.div
        className={cn(
          "inline-flex h-20 w-20 items-center justify-center rounded-md bg-clr_bg_card p-4 cursor-interact sm:h-24 sm:w-24",
          isSpace && "w-4"
        )}
        style={{
          x,
          rotate,
          y,
          scale,
          transformOrigin: "center",
        }}
      >
        <img src={char} alt="icon" />
      </motion.div>
    </>
  );
};

/**
 * Skiper31 - Main scroll animation section component
 * Displays animated text and icons that respond to scroll position
 */
const Skiper31 = () => {
  // Reference to the scroll container
  const targetRef3 = useRef<HTMLDivElement | null>(null);

  // Scroll progress tracker for text animation
  // offset: ["start end", "end start"] means:
  // - Animation starts when element's top hits viewport bottom
  // - Animation ends when element's bottom hits viewport top
  const { scrollYProgress } = useScroll({
    target: targetRef3,
    offset: ["start end", "end start"],
  });

  // Separate scroll progress tracker for icon animation
  const { scrollYProgress: scrollYProgress3 } = useScroll({
    target: targetRef3,
    offset: ["start end", "end start"],
  });

  // Split text into individual characters for animation
  const text = "All My Tech Stack";
  const characters = text.split("");
  const centerIndex = Math.floor(characters.length / 2);

  // Array of tech stack icons to display
  const macIcon = [
    UTILITY_CONSTANT.IMAGE.SVG.HTML,
    UTILITY_CONSTANT.IMAGE.SVG.JS,
    UTILITY_CONSTANT.IMAGE.SVG.REACT,
    UTILITY_CONSTANT.IMAGE.SVG.NEXT,
    UTILITY_CONSTANT.IMAGE.SVG.TAILWIND,
    UTILITY_CONSTANT.IMAGE.SVG.GIT,
    UTILITY_CONSTANT.IMAGE.SVG.SASS,
    UTILITY_CONSTANT.IMAGE.SVG.CSS,
    UTILITY_CONSTANT.IMAGE.SVG.BOOTSTRAP,
    UTILITY_CONSTANT.IMAGE.SVG.ANGULAR,
    UTILITY_CONSTANT.IMAGE.SVG.FRAMER,
    UTILITY_CONSTANT.IMAGE.SVG.FIGMA,
    UTILITY_CONSTANT.IMAGE.SVG.WORDPRESS,
    UTILITY_CONSTANT.IMAGE.SVG.SHOPIFY,
    UTILITY_CONSTANT.IMAGE.SVG.PHOTOSHOP,
    UTILITY_CONSTANT.IMAGE.SVG.ADOBE_XD,
  ];
  // Calculate center position for symmetrical animation
  const iconCenterIndex = Math.floor(macIcon.length / 2);

  return (
    <>
      <section className="w-full overflow-hidden bg-[#25262a]" id="skills">
        <div className={cn( global.custom_container)}>
          <div
            ref={targetRef3}
            className="relative box-border flex min-h-[78vh] flex-col items-center justify-center gap-8 py-20"
          >
            <p className="consolas text-center text-sm uppercase tracking-[0.28em] !text-[#fff06c]">
              Skills
            </p>
            {/* Text animation container with 3D perspective */}
            <div
              className="font-geist mb-4 w-full text-center font-bold tracking-tighter"
              style={{
                perspective: "500px", // Enables 3D rotation effect
              }}
            >
              {characters.map((char, index) => (
                <CharacterV1
                  key={index}
                  char={char}
                  index={index}
                  centerIndex={centerIndex}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </div>
            {/* Icon grid container with 3D perspective */}
            <div
              className="font-geist flex w-full max-w-5xl flex-wrap items-center justify-center gap-4 text-center font-bold uppercase tracking-tighter"
              style={{
                perspective: "500px", // Enables 3D rotation effect for icons
              }}
            >
              {macIcon.map((char, index) => (
                <CharacterV3
                  key={index}
                  char={char}
                  index={index}
                  centerIndex={iconCenterIndex}
                  scrollYProgress={scrollYProgress3}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export { CharacterV1, CharacterV3, Skiper31 };
