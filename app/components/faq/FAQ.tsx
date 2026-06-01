/* eslint-disable react-hooks/rules-of-hooks, react/no-unescaped-entities */

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * FAQ COMPONENT - Scroll-Based Testimonials with Parallax & Sequential Animations
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * OVERVIEW:
 * A testimonials/FAQ section featuring sophisticated scroll-based animations.
 * Combines smooth scrolling (Lenis) with scroll-triggered animations (Framer Motion).
 * Each testimonial animates sequentially as the user scrolls through the section.
 * 
 * ═══════════════════════════════════════════════════════════════════════════════
 * KEY FEATURES:
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * 1. SMOOTH SCROLLING (ReactLenis)
 *    - Provides buttery-smooth scroll experience
 *    - Eliminates browser's native jerky scrolling
 * 
 * 2. SCROLL PROGRESS TRACKING (useScroll)
 *    - Monitors scroll position relative to the testimonials container
 *    - Outputs value from 0 to 1 representing scroll progress
 * 
 * 3. SEQUENTIAL ANIMATIONS (useTransform)
 *    - Each testimonial has its own animation timing window
 *    - Animations trigger one after another as you scroll
 *    - Creates a waterfall/cascade effect
 * 
 * 4. THREE SIMULTANEOUS ANIMATIONS PER ITEM:
 *    a) Opacity: Fades in from 0 to 1
 *    b) Height: Expands from 0 to full height
 *    c) Parallax: Moves vertically at different speeds
 * 
 * 5. DYNAMIC HEIGHT MEASUREMENT
 *    - Uses refs to measure actual content height
 *    - Adapts to different quote lengths automatically
 * 
 * ═══════════════════════════════════════════════════════════════════════════════
 * ANIMATION FLOW EXAMPLE (6 testimonials, duration 0.15):
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Scroll Progress  │  Active Animation
 * ────────────────────────────────────────────────────────────────────────────
 * 0.00 - 0.15      │  Testimonial 1: opacity 0→1, height 0→full, parallax moves
 * 0.15 - 0.30      │  Testimonial 2: opacity 0→1, height 0→full, parallax moves
 * 0.30 - 0.45      │  Testimonial 3: opacity 0→1, height 0→full, parallax moves
 * 0.45 - 0.60      │  Testimonial 4: opacity 0→1, height 0→full, parallax moves
 * 0.60 - 0.75      │  Testimonial 5: opacity 0→1, height 0→full, parallax moves
 * 0.75 - 0.90      │  Testimonial 6: opacity 0→1, height 0→full, parallax moves
 * 
 * Note: Parallax runs continuously throughout [0, 1], not just during the item's window
 * 
 * ═══════════════════════════════════════════════════════════════════════════════
 * TECHNICAL IMPLEMENTATION:
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Libraries Used:
 * - lenis/react: Smooth scrolling
 * - framer-motion: Scroll-based animations, motion components, transforms
 * 
 * React Hooks:
 * - useRef: Store container reference and height measurements
 * - useScroll: Track scroll progress
 * - useTransform: Map scroll progress to animation values
 * 
 * Animation Technique:
 * - Scroll progress (0-1) is divided into segments for each testimonial
 * - useTransform converts scroll position to visual properties (opacity, height, y)
 * - MotionValues automatically update and re-render only what's necessary
 * 
 * Performance:
 * - Framer Motion uses GPU-accelerated transforms
 * - Only animates transform and opacity (no layout recalculation)
 * - Lenis uses requestAnimationFrame for smooth 60fps scrolling
 * 
 * ═══════════════════════════════════════════════════════════════════════════════
 */

"use client";

// React imports
import React, { useRef, useState, useLayoutEffect } from "react";

// Style imports
import global from "@/theme/global/global.module.scss";
import styles from "./FAQ.module.scss";

// Utility imports
import { cn } from "@/lib/utils"; // Utility for conditionally joining classNames

// Animation library imports
import { motion, useScroll, useTransform } from "framer-motion"; // Animation library

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * TYPE DEFINITIONS
 * ═══════════════════════════════════════════════════════════════════════════════
 */

/**
 * Testimonial data structure
 */
interface Testimonial {
  id: string;
  name: string;
  quote: string;
}

/**
 * Animation configuration constants
 * These control the three-tier speed system
 */
interface AnimationConfig {
  slowDuration: number;     // Duration for first items (slowest)
  standardDuration: number; // Duration for middle items (normal)
  fastDuration: number;     // Duration for last items (fastest)
  firstItemsCount: number;  // How many items use slow duration
  lastItemsCount: number;   // How many items use fast duration
}

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * HELPER FUNCTIONS
 * ═══════════════════════════════════════════════════════════════════════════════
 */

/**
 * Calculate animation duration for a specific item based on its position
 * 
 * @param index - The item's position in the array (0-based)
 * @param totalItems - Total number of items
 * @param config - Animation configuration object
 * @returns The duration value for this specific item
 */
const getItemDuration = (
  index: number,
  totalItems: number,
  config: AnimationConfig
): number => {
  const { slowDuration, standardDuration, fastDuration, firstItemsCount, lastItemsCount } = config;
  
  if (index < firstItemsCount) {
    // First items: SLOW
    return slowDuration;
  } else if (index >= totalItems - lastItemsCount) {
    // Last items: FAST
    return fastDuration;
  } else {
    // Middle items: STANDARD
    return standardDuration;
  }
};

/**
 * Calculate the scroll progress start point for an item
 * by summing all previous item durations
 * 
 * @param index - The item's position in the array (0-based)
 * @param totalItems - Total number of items
 * @param config - Animation configuration object
 * @returns The scroll progress value where this item's animation should start
 */
const calculateStartProgress = (
  index: number,
  totalItems: number,
  config: AnimationConfig
): number => {
  let startProgress = 0;
  
  // Sum durations of all previous items
  for (let i = 0; i < index; i++) {
    startProgress += getItemDuration(i, totalItems, config);
  }
  
  return startProgress;
};

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * MAIN COMPONENT
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const FAQ = () => {
  /**
   * REF: containerRef
   * Purpose: Tracks the testimonials container element for scroll-based animations
   * Used by: useScroll hook to measure scroll position relative to this container
   */
  const containerRef = useRef<HTMLDivElement>(null);

  /**
   * REF: HeightRefs
   * Purpose: Stores references to all testimonial quote elements
   * Type: Array that holds HTMLDivElement references (or null if not yet mounted)
   * Usage: Each quote's height is measured from this ref to create smooth expand animations
   * Why Array: We have multiple testimonials, so we need to store multiple element refs
   */
  const HeightRefs = useRef<(HTMLDivElement | null)[]>([]);

  /**
   * STATE: elementHeights
   * Purpose: Stores the measured heights of all testimonial elements
   * Why State: Heights need to trigger re-render when measured
   * Default: Array of 200 (fallback height for each testimonial)
   * 
   * This solves the "unable to find height" bug by:
   * 1. Providing a reasonable fallback height (200px)
   * 2. Re-measuring heights after mount using useLayoutEffect
   * 3. Storing measured heights in state to trigger animation updates
   */
  const [elementHeights, setElementHeights] = useState<number[]>([]);

  /**
   * SCROLL TRACKING: scrollYProgress
   * 
   * How it works:
   * - Tracks scroll position within the containerRef element
   * - Returns a value from 0 to 1 representing scroll progress
   * 
   * Offset explained:
   * - ["start end", "end start"] defines when tracking begins and ends
   * - "start end": Animation starts when the START of target enters the END of viewport (bottom)
   * - "end start": Animation ends when the END of target leaves the START of viewport (top)
   * 
   * Visual representation:
   * Viewport          Container
   * ┌──────┐         ┌──────┐
   * │      │         │      │  <- start end (tracking begins: progress = 0)
   * │      │    →    │......│  
   * │......│    →    │......│  <- middle (progress = 0.5)
   * │......│    →    │......│
   * └──────┘         │      │  <- end start (tracking ends: progress = 1)
   *                  └──────┘
   */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  /**
   * TESTIMONIALS DATA
   * 
   * Array of client testimonials/feedback to be displayed
   * Each testimonial contains:
   * - id: Unique identifier displayed on the UI
   * - name: Client/person name
   * - quote: The actual testimonial text
   */
  const testimonials: Testimonial[] = [
    {
      id: "01",
      name: "Tell me about yourself",
      quote:
        "I'm Amit Roy, a UI/UX Designer and Frontend Developer with 5.5 years of experience creating responsive, polished, and production-ready web interfaces. I enjoy working where design, frontend architecture, motion, and user experience meet.",
    },
    {
      id: "02",
      name: "What is Amit's current role?",
      quote:
        "Amit Roy is a UI/UX Designer and Frontend Developer Lead at SentientGeeks, Kolkata, with 5.5 years of experience building modern web interfaces.",
    },
    {
      id: "03",
      name: "What kind of projects does he work on?",
      quote:
        "He works on SaaS interfaces, enterprise platforms, CMS websites, dashboards, responsive product pages, and interactive brand experiences.",
    },
    {
      id: "04",
      name: "Which frontend technologies does he use?",
      quote:
        "His frontend stack includes React, Next.js, Angular, Svelte, JavaScript, TypeScript, Tailwind CSS, SCSS, Bootstrap, PrimeNG, and Material UI.",
    },
    {
      id: "05",
      name: "Does he handle UI/UX design too?",
      quote:
        "Yes. Amit works across Figma, Adobe XD, Photoshop, and Illustrator, translating design systems, layouts, and product flows into production-ready frontend experiences.",
    },
    {
      id: "06",
      name: "What motion and interaction tools does he know?",
      quote:
        "He builds polished interaction and scroll experiences with Framer Motion, GSAP, Lenis, and Three.js, using motion to make interfaces feel clear and refined.",
    },
    {
      id: "07",
      name: "What recognition has he received?",
      quote:
        "Amit received the Precious Gem Award in 2024, The Super Geeks Award in 2023, and Student Of the Batch recognition in 2019.",
    },
    {
      id: "08",
      name: "Why should we hire you?",
      quote:
        "I bring both design sense and frontend execution. I can understand product requirements, improve the UI/UX direction, build reusable components, and deliver responsive interfaces that are ready for real users.",
    },
    {
      id: "09",
      name: "What are your strengths?",
      quote:
        "My strengths are UI detail, responsive frontend development, design-to-code implementation, animation, problem solving, client communication, and leading small UI teams with a practical delivery mindset.",
    },
    {
      id: "10",
      name: "How do you handle deadlines?",
      quote:
        "I break work into clear priorities, finish the core user flow first, communicate blockers early, and keep polish focused on the parts that matter most to the product and the user.",
    },
    {
      id: "11",
      name: "How do you work with designers and developers?",
      quote:
        "I try to keep both sides connected. I understand design intent, translate it into maintainable frontend code, and collaborate with developers so the final build stays consistent, responsive, and scalable.",
    },
    {
      id: "12",
      name: "Where do you see yourself growing?",
      quote:
        "I want to keep growing as a frontend and UI/UX lead, building stronger design systems, better product experiences, and more polished web interfaces with modern frontend technology.",
    },
  ];

  /**
   * ANIMATION TIMING CONFIGURATION - THREE-TIER SPEED SYSTEM
   * 
   * Controls how much of the scroll progress each testimonial takes to animate
   * 
   * THREE-SPEED STRATEGY:
   * - First 2 items: Slow duration = 0.30 (30% of scroll - slowest, most dramatic)
   * - Middle items: Standard duration = 0.20 (20% of scroll - normal pace)
   * - Last 3 items: Fast duration = 0.08 (8% of scroll - quick reveal)
   * 
   * This creates a PROGRESSIVE ACCELERATION EFFECT:
   * 1. Opening testimonials are slow and dramatic (grab attention)
   * 2. Middle testimonials maintain steady rhythm (comfortable reading)
   * 3. Final testimonials snap in quickly (energetic finish)
   * 
   * Example with 6 testimonials:
   * - Items 0-1: duration = 0.30 each (SLOW - first 2)
   * - Item 2:    duration = 0.20 (STANDARD - middle)
   * - Items 3-5: duration = 0.08 each (FAST - last 3)
   * 
   * Total coverage: (2 × 0.30) + (1 × 0.20) + (3 × 0.08) = 0.60 + 0.20 + 0.24 = 1.04
   * 
   * Adjustable Parameters:
   * - slowDuration: How long first items take to animate
   * - standardDuration: How long middle items take to animate
   * - fastDuration: How long last items take to animate
   * - firstItemsCount: Number of items that use slow duration
   * - lastItemsCount: Number of items that use fast duration
   */
  const animationConfig: AnimationConfig = {
    slowDuration: 0.32,
    standardDuration: 0.13,
    fastDuration: 0.08,
    firstItemsCount: 1,  // First 1 items are slow
    lastItemsCount: 3,   // Last 3 items are fast
  };

  /**
   * PARALLAX CONFIGURATION
   * 
   * Controls the parallax effect intensity
   * - baseSpeed: Starting multiplier for parallax movement
   * - speedIncrement: How much faster each subsequent item moves
   * - startOffset: Initial Y position offset (positive = starts lower)
   * - endOffset: Final Y position offset (negative = ends higher)
   * 
   * The parallax effect creates depth by moving items at different speeds during scroll
   */
  const PARALLAX_BASE_SPEED = 1;
  const PARALLAX_SPEED_INCREMENT = 0.3;
  const PARALLAX_START_OFFSET = 100;
  const PARALLAX_END_OFFSET = -50;

  const totalItems = testimonials.length;

  /**
   * EFFECT: Measure Element Heights
   * 
   * Purpose: Measures the actual height of each testimonial element after render
   * Timing: useLayoutEffect runs synchronously after DOM mutations but before paint
   * 
   * Why this fixes the bug:
   * - On first render, refs might be empty or elements not yet laid out
   * - This effect measures heights AFTER elements are in the DOM
   * - Updates state with measured heights, triggering animations to use correct values
   * 
   * How it works:
   * 1. After component mounts and DOM updates, check all refs
   * 2. For each ref that exists, measure its scrollHeight
   * 3. Store all measured heights in state array
   * 4. Animation transforms will use these accurate heights
   * 
   * Fallback: If height can't be measured, uses 200px as reasonable default
   */
  useLayoutEffect(() => {
    // Measure heights after DOM is ready
    const measuredHeights = HeightRefs.current.map((ref) => {
      if (ref && ref.scrollHeight > 0) {
        return ref.scrollHeight;
      }
      // Fallback height if ref not available or height is 0
      return 200;
    });

    // Only update state if we have valid measurements
    if (measuredHeights.length > 0) {
      setElementHeights(measuredHeights);
    }
  }, [testimonials.length]); // Re-measure if number of testimonials changes

  return (
    <>
      {/* Main FAQ/Testimonials section */}
      <section className={cn(styles.faq_sec, global.padding_block)}>
        {/* Container for content with max-width constraint */}
        <div className={cn(styles.custom_container, global.custom_container)}>
          {/* Inner wrapper with sticky positioning */}
          <div className={styles.inner_faq_sec}>
            {/* FAQ heading content */}
            <div className={styles.faq_content}>
              <h2 className={cn(styles.title, global.head1, "mb-10")}>
                Frequently Asked Questions
              </h2>
            </div>

            {/* 
                      Testimonials Section 
                      - containerRef is used to track scroll progress for animations
                    */}
            {/* 
              TESTIMONIALS CONTAINER
              - This div is tracked by containerRef for scroll progress calculations
              - Each testimonial inside will have its own animation timings
            */}
            <div ref={containerRef} className={styles.testimonials_list}>
              {testimonials.map((testimonial, index) => {
                /**
                 * THREE-TIER DYNAMIC SEQUENTIAL ANIMATION TIMING
                 * 
                 * Uses helper functions to calculate animation timing based on three-tier system:
                 * - getItemDuration(): Determines duration based on item position
                 * - calculateStartProgress(): Sums all previous durations to find start point
                 * 
                 * Three tiers:
                 * 1. First items: SLOW (configurable via firstItemsCount)
                 * 2. Middle items: STANDARD (everything in between)
                 * 3. Last items: FAST (configurable via lastItemsCount)
                 * 
                 * Example with 6 testimonials:
                 * - Item 0: duration=0.30, start=0.00, end=0.30 (SLOW - first 2)
                 * - Item 1: duration=0.30, start=0.30, end=0.60 (SLOW - first 2)
                 * - Item 2: duration=0.20, start=0.60, end=0.80 (STANDARD - middle)
                 * - Item 3: duration=0.08, start=0.80, end=0.88 (FAST - last 3)
                 * - Item 4: duration=0.08, start=0.88, end=0.96 (FAST - last 3)
                 * - Item 5: duration=0.08, start=0.96, end=1.04 (FAST - last 3)
                 * 
                 * This creates a smooth acceleration: SLOW → STANDARD → FAST
                 */
                
                // Get this item's animation duration using helper function
                const animationDuration = getItemDuration(index, totalItems, animationConfig);
                
                // Calculate where this item's animation starts using helper function
                const startProgress = calculateStartProgress(index, totalItems, animationConfig);
                
                // End progress is start + current duration
                const endProgress = startProgress + animationDuration;

                /**
                 * OPACITY ANIMATION
                 * 
                 * useTransform maps scroll progress to opacity values:
                 * - scrollYProgress: The input value (0 to 1)
                 * - [startProgress, endProgress]: Input range (when this animation is active)
                 * - [0, 1]: Output range (opacity values)
                 * 
                 * How it works:
                 * When scrollYProgress reaches startProgress → opacity = 0 (invisible)
                 * When scrollYProgress reaches endProgress → opacity = 1 (fully visible)
                 * In between → opacity smoothly interpolates from 0 to 1
                 * 
                 * Result: Each testimonial fades in during its animation window
                 */
                const opacity = useTransform(
                  scrollYProgress,
                  [startProgress, endProgress],
                  [0, 1]
                );

                /**
                 * HEIGHT ANIMATION (Expand/Reveal Effect)
                 * 
                 * useTransform maps scroll progress to height values:
                 * - Input range: [startProgress, endProgress]
                 * - Output range: [0, actualHeight]
                 * 
                 * Height calculation (BUG FIX):
                 * - Uses elementHeights[index] from state (measured via useLayoutEffect)
                 * - If not yet measured, falls back to 200px
                 * - This ensures animation always has a valid height value
                 * 
                 * Previous bug:
                 * - Was reading HeightRefs.current[index]?.scrollHeight directly
                 * - On first render, refs not yet populated → height was 0 or undefined
                 * - Animation failed to work properly
                 * 
                 * Fixed approach:
                 * - Heights are measured after mount in useLayoutEffect
                 * - Stored in state to trigger re-render with correct values
                 * - Animation now always has accurate height data
                 * 
                 * How it works:
                 * At startProgress → height = 0 (collapsed)
                 * At endProgress → height = measured element height (expanded)
                 * In between → height smoothly expands
                 * 
                 * Result: Each quote expands from 0 to its full height as you scroll
                 */
                const height = useTransform(
                  scrollYProgress,
                  [startProgress, endProgress],
                  [0, elementHeights[index] || 200]
                );

                /**
                 * PARALLAX EFFECT (Vertical Movement)
                 * 
                 * Parallax creates depth by moving elements at different speeds
                 * 
                 * Speed calculation:
                 * - parallaxSpeed = PARALLAX_BASE_SPEED + (index × PARALLAX_SPEED_INCREMENT)
                 * - Item 0: speed = 1.0 + (0 × 0.3) = 1.0
                 * - Item 1: speed = 1.0 + (1 × 0.3) = 1.3
                 * - Item 2: speed = 1.0 + (2 × 0.3) = 1.6
                 * - Item 3: speed = 1.0 + (3 × 0.3) = 1.9
                 * - And so on...
                 * 
                 * Movement range:
                 * - Start position: PARALLAX_START_OFFSET × speed (items start lower)
                 * - End position: PARALLAX_END_OFFSET × speed (items move up)
                 * 
                 * Example for item 2 (speed 1.6):
                 * - Starts at: 100 × 1.6 = 160px below
                 * - Ends at: -50 × 1.6 = -80px above
                 * - Total travel: 240px
                 * 
                 * Note: This uses FULL scroll range [0, 1], not sequential like opacity/height
                 * Result: Creates a staggered parallax effect where later items move more dramatically
                 */
                const parallaxSpeed = PARALLAX_BASE_SPEED + index * PARALLAX_SPEED_INCREMENT;
                const y = useTransform(
                  scrollYProgress,
                  [0, 1],
                  [PARALLAX_START_OFFSET * parallaxSpeed, PARALLAX_END_OFFSET * parallaxSpeed]
                );

                return (
                  /**
                   * TESTIMONIAL ITEM CONTAINER (motion.div)
                   * 
                   * This is a Framer Motion animated div that applies parallax movement
                   * 
                   * Props explained:
                   * - key={testimonial.id}: Unique identifier for React list rendering
                   * - style={{ y }}: Applies the parallax vertical movement
                   *   (y is a MotionValue that changes based on scroll)
                   * - className: Applies styling for border, padding, and overflow
                   * 
                   * Animation behavior:
                   * The entire testimonial item moves up and down as you scroll,
                   * with later items (higher index) moving more dramatically
                   */
                  <motion.div
                    key={testimonial.id}
                    style={{ y }}
                    className={cn(
                      styles.testimonial_item,
                      "border-b border-[#F1E9DB] py-8 overflow-hidden"
                    )}
                  >
                    {/* TESTIMONIAL HEADER - Contains name and ID number */}
                    <div className={styles.testimonial_header}>
                      <div className={styles.testimonial_info}>
                        <span
                          className={cn(
                            styles.testimonial_name,
                            global.head2,
                            "consolas"
                          )}
                        >
                          {testimonial.name}
                        </span>
                      </div>
                      {/* Testimonial ID displayed on the right */}
                      <span className="text-2xl font-mono text-gray-500">
                        {testimonial.id}
                      </span>
                    </div>
                    {/**
                     * ANIMATED QUOTE CONTAINER (motion.div)
                     * 
                     * This motion.div creates the expand/fade-in effect for the quote text
                     * 
                     * Animated styles:
                     * - height: Expands from 0 to full height (creating reveal effect)
                     * - opacity: Fades from 0 to 1 (invisible to visible)
                     * 
                     * Both animations happen simultaneously during the scroll window
                     * defined by [startProgress, endProgress]
                     * 
                     * overflow-hidden: Ensures text doesn't show outside the animated height
                     */}
                    <motion.div
                      style={{
                        height,
                        opacity,
                      }}
                      className="overflow-hidden"
                    >
                      {/**
                       * QUOTE TEXT WITH REF
                       * 
                       * ref={(el) => { HeightRefs.current[index] = el; }}
                       * 
                       * This callback ref stores the paragraph element in our HeightRefs array
                       * 
                       * How it works:
                       * 1. When the <p> element mounts, React calls this function with the element
                       * 2. We store it in HeightRefs.current[index] (at this testimonial's position)
                       * 3. Later, we can access el.scrollHeight to get the actual height
                       * 4. This height is used in the height animation transform above
                       * 
                       * Why we need this:
                       * - Each quote has different content length → different heights
                       * - We can't hardcode heights, they must be measured dynamically
                       * - The ref gives us access to measure the real rendered height
                       */}
                      <p
                        ref={(el) => {
                          HeightRefs.current[index] = el;
                        }}
                        className="text-xl leading-relaxed text-gray-300"
                      >
                        "{testimonial.quote}"
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
