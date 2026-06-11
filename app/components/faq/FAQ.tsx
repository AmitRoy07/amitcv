/* eslint-disable react/no-unescaped-entities */

"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";

import { cn } from "@/lib/utils";
import global from "@/theme/global/global.module.scss";
import styles from "./FAQ.module.scss";

interface Testimonial {
  id: string;
  name: string;
  quote: string;
}

interface AnimationConfig {
  slowDuration: number;
  standardDuration: number;
  fastDuration: number;
  firstItemsCount: number;
  lastItemsCount: number;
}

interface TestimonialItemProps {
  testimonial: Testimonial;
  index: number;
  totalItems: number;
  animationConfig: AnimationConfig;
  elementHeight: number;
  scrollYProgress: MotionValue<number>;
  setHeightRef: (index: number, element: HTMLParagraphElement | null) => void;
}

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
    name: "What motion and interaction tools does he know?",
    quote:
      "He builds polished interaction and scroll experiences with Framer Motion, GSAP, Lenis, and Three.js, using motion to make interfaces feel clear and refined.",
  },
  {
    id: "06",
    name: "Why should we hire you?",
    quote:
      "I bring both design sense and frontend execution. I can understand product requirements, improve the UI/UX direction, build reusable components, and deliver responsive interfaces that are ready for real users.",
  },
  {
    id: "07",
    name: "What are your strengths?",
    quote:
      "My strengths are UI detail, responsive frontend development, design-to-code implementation, animation, problem solving, client communication, and leading small UI teams with a practical delivery mindset.",
  },
  {
    id: "08",
    name: "How do you handle deadlines?",
    quote:
      "I break work into clear priorities, finish the core user flow first, communicate blockers early, and keep polish focused on the parts that matter most to the product and the user.",
  },
  {
    id: "09",
    name: "Where do you see yourself growing?",
    quote:
      "I want to keep growing as a frontend and UI/UX lead, building stronger design systems, better product experiences, and more polished web interfaces with modern frontend technology.",
  },
];

const animationConfig: AnimationConfig = {
  slowDuration: 0.32,
  standardDuration: 0.13,
  fastDuration: 0.08,
  firstItemsCount: 1,
  lastItemsCount: 3,
};

const getItemDuration = (
  index: number,
  totalItems: number,
  config: AnimationConfig,
) => {
  if (index < config.firstItemsCount) {
    return config.slowDuration;
  }

  if (index >= totalItems - config.lastItemsCount) {
    return config.fastDuration;
  }

  return config.standardDuration;
};

const getAnimationWindow = (
  index: number,
  totalItems: number,
  config: AnimationConfig,
) => {
  const rawDurations = Array.from({ length: totalItems }, (_, itemIndex) =>
    getItemDuration(itemIndex, totalItems, config),
  );
  const totalDuration = rawDurations.reduce(
    (sum, duration) => sum + duration,
    0,
  );
  const startDuration = rawDurations
    .slice(0, index)
    .reduce((sum, duration) => sum + duration, 0);

  return {
    startProgress: startDuration / totalDuration,
    endProgress: (startDuration + rawDurations[index]) / totalDuration,
  };
};

const TestimonialItem = ({
  testimonial,
  index,
  totalItems,
  animationConfig,
  elementHeight,
  scrollYProgress,
  setHeightRef,
}: TestimonialItemProps) => {
  const { startProgress, endProgress } = getAnimationWindow(
    index,
    totalItems,
    animationConfig,
  );
  const opacity = useTransform(
    scrollYProgress,
    [startProgress, endProgress],
    [0, 1],
  );
  const height = useTransform(
    scrollYProgress,
    [startProgress, endProgress],
    [0, elementHeight],
  );

  const parallaxSpeed = 1 + index * 0.3;
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [100 * parallaxSpeed, -50 * parallaxSpeed],
  );

  return (
    <motion.div
      style={{ y }}
      className={cn(
        styles.testimonial_item,
        "border-b border-[#F1E9DB] py-8 overflow-hidden",
      )}
    >
      <div className={styles.testimonial_header}>
        <div className={styles.testimonial_info}>
          <span
            className={cn(styles.testimonial_name, global.head2, "consolas")}
          >
            {testimonial.name}
          </span>
        </div>
        <span className="text-2xl font-mono text-gray-500">
          {testimonial.id}
        </span>
      </div>

      <motion.div style={{ height, opacity }} className="overflow-hidden">
        <p
          ref={(el) => {
            setHeightRef(index, el);
          }}
          className="text-xl leading-relaxed text-gray-300"
        >
          "{testimonial.quote}"
        </p>
      </motion.div>
    </motion.div>
  );
};

const FAQ = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heightRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const [elementHeights, setElementHeights] = useState<number[]>(
    testimonials.map(() => 200),
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  useLayoutEffect(() => {
    const measuredHeights = testimonials.map((_, index) => {
      const element = heightRefs.current[index];
      return element?.scrollHeight || 200;
    });

    setElementHeights(measuredHeights);
  }, []);

  return (
    <section className={cn(styles.faq_sec, global.padding_block)}>
      <div className={cn(styles.custom_container, global.custom_container)}>
        <div className={styles.inner_faq_sec}>
          <div className={styles.faq_content}>
            <h2 className={cn(styles.title, global.head1, "mb-10")}>
              Frequently Asked Questions
            </h2>
          </div>

          <div ref={containerRef} className={styles.testimonials_list}>
            {testimonials.map((testimonial, index) => (
              <TestimonialItem
                key={testimonial.id}
                testimonial={testimonial}
                index={index}
                totalItems={testimonials.length}
                animationConfig={animationConfig}
                elementHeight={elementHeights[index] || 200}
                scrollYProgress={scrollYProgress}
                setHeightRef={(itemIndex, element) => {
                  heightRefs.current[itemIndex] = element;
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
