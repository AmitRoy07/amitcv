export type PortfolioProject = {
  id: string;
  name: string;
  role: string;
  contribution: string;
  techStack: string[];
  poster: string;
  accent: string;
};

export type TimelineChapter = {
  year: string;
  label: string;
  title: string;
  description: string;
};

export type SkillNode = {
  name: string;
  description: string;
  projects: string[];
  orbit: number;
};

export type AwardCredit = {
  title: string;
  year: string;
  source: string;
};

export type PremiumProject = {
  id: string;
  number: string;
  name: string;
  description: string;
  role: string;
  techStack: string[];
  poster: string;
  accent: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type ExperienceStat = {
  value: string;
  label: string;
};

export type Capability = {
  title: string;
  description: string;
};

export const PROFILE = {
  name: "Amit Roy",
  role: "UI/UX Designer & Frontend Developer",
  roleLine: "UI/UX Designer · Frontend Developer · Web Motion Specialist",
  experience: "5.5 years",
  currentPosition:
    "UI/UX Designer & Frontend Developer Lead at SentientGeeks, Kolkata",
  email: "amitroy2383@gmail.com",
  phone: "+91 7003046697",
  linkedin: "https://www.linkedin.com/in/Amit-roy",
  profileImage: "/assets/images/Intro/profile.webp",
  cvPath: "/amit-roy-cv.pdf",
} as const;

export const CINEMATIC_ASSETS = {
  heroDepthBg: "/assets/cinematic/hero-depth-bg.webp",
  filmGrain: "/assets/cinematic/film-grain.webp",
  audioAmbient: "/assets/audio/ambient-loop.mp3",
  audioClick: "/assets/audio/soft-click.mp3",
  audioChapter: "/assets/audio/chapter-transition.mp3",
} as const;

export const PREMIUM_PROFILE = {
  headline: "I design and build interactive web experiences.",
  supportingText:
    "UI/UX Designer & Frontend Developer creating scalable, motion-rich interfaces for modern digital products.",
  bio: "I'm Amit Roy, a UI/UX Designer and Frontend Developer with 5.5 years of experience turning design systems, product ideas, and client requirements into scalable web interfaces. I work across design and development, creating responsive, animated, and production-ready experiences using modern frontend technologies.",
  positioning:
    "Amit Roy is a UI/UX Designer and Frontend Developer with 5.5 years of experience building modern web applications, scalable user interfaces, and interactive digital products. He translates Figma designs into production-ready frontend experiences using React, Next.js, Angular, Svelte, TypeScript, Tailwind CSS, SCSS, Framer Motion, GSAP, Lenis, and Three.js.",
  roleChips: ["UI/UX Design", "Frontend Architecture", "React", "Next.js", "Motion"],
  strengths: [
    "UI/UX design",
    "frontend architecture",
    "design-to-code implementation",
    "responsive web apps",
    "reusable component systems",
    "animation and interaction",
    "cross-browser compatibility",
    "client communication",
    "small team leadership",
  ],
} as const;

export const EXPERIENCE_STATS: ExperienceStat[] = [
  { value: "5.5+", label: "Years Experience" },
  { value: "20+", label: "Web Projects" },
  { value: "6+", label: "Major Product Builds" },
  { value: "Lead", label: "UI/UX Role" },
];

export const PREMIUM_PROJECTS: PremiumProject[] = [
  {
    id: "classpoint",
    number: "01",
    name: "ClassPoint",
    description:
      "Responsive React interfaces, reusable UI components, and web platform work for a PowerPoint extension ecosystem.",
    role: "Responsive React interfaces, reusable UI components, web platform and PowerPoint extension UI.",
    techStack: ["React", "TypeScript", "SCSS", "Reusable UI"],
    poster: "/assets/cinematic/project-classpoint-poster.webp",
    accent: "hsl(var(--clr_text_info))",
  },
  {
    id: "gobyhomes",
    number: "02",
    name: "GobyHomes",
    description:
      "React and Next.js frontend architecture with smooth page transitions and a refined real-estate browsing experience.",
    role: "Frontend architecture, transitions, responsive UI, motion implementation.",
    techStack: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Lenis"],
    poster: "/assets/cinematic/project-gobyhomes-poster.webp",
    accent: "hsl(var(--clr_text_primary_yellow))",
  },
  {
    id: "quantumsoar",
    number: "03",
    name: "QuantumSoar",
    description:
      "Svelte.js UI implementation with Tailwind CSS and a reusable component structure for a modern product interface.",
    role: "Svelte UI implementation, reusable component structure, responsive frontend.",
    techStack: ["Svelte", "Tailwind CSS", "Components"],
    poster: "/assets/cinematic/project-quantumsoar-poster.webp",
    accent: "hsl(var(--clr_bg_neutral_dark))",
  },
  {
    id: "raindrop",
    number: "04",
    name: "RainDrop Media Consultancy",
    description:
      "Next.js frontend using Tailwind CSS, SCSS, and Three.js interactive animations for a polished consultancy presence.",
    role: "Next.js frontend, styling system, Three.js interactive animation.",
    techStack: ["Next.js", "Tailwind CSS", "SCSS", "Three.js"],
    poster: "/assets/cinematic/project-raindrop-poster.webp",
    accent: "hsl(var(--clr_text_success))",
  },
  {
    id: "onufitness",
    number: "05",
    name: "ONUFitness",
    description:
      "Angular application interface with Tailwind CSS and PrimeNG for dashboard and post-login product flows.",
    role: "Angular interface, dashboard UI, post-login flows, responsive implementation.",
    techStack: ["Angular", "Tailwind CSS", "PrimeNG", "Dashboard"],
    poster: "/assets/cinematic/project-onufitness-poster.webp",
    accent: "hsl(var(--clr_text_error))",
  },
  {
    id: "noir",
    number: "06",
    name: "Noir Automotive",
    description:
      "Next.js and Strapi CMS platform with responsive UI delivery and frontend performance optimization.",
    role: "Next.js frontend, Strapi integration, responsive UI, performance optimization.",
    techStack: ["Next.js", "Strapi", "Performance", "Responsive UI"],
    poster: "/assets/cinematic/project-noir-poster.webp",
    accent: "hsl(var(--clr_text_warn))",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Angular", "Svelte", "JavaScript", "TypeScript"],
  },
  {
    title: "Styling",
    skills: ["Tailwind CSS", "SCSS/SASS", "Bootstrap", "PrimeNG", "Material UI"],
  },
  {
    title: "Motion",
    skills: ["Framer Motion", "GSAP", "Three.js", "Lenis"],
  },
  {
    title: "Design",
    skills: ["Figma", "Adobe XD", "Photoshop", "Illustrator"],
  },
  {
    title: "CMS",
    skills: ["WordPress", "Shopify", "Strapi"],
  },
];

export const CAPABILITIES: Capability[] = [
  {
    title: "Website Development",
    description:
      "High-performance marketing sites, product pages, and portfolio experiences built with modern frontend foundations.",
  },
  {
    title: "Frontend Architecture",
    description:
      "Scalable structures, reusable patterns, typed components, and maintainable implementation systems.",
  },
  {
    title: "UI/UX Design",
    description:
      "Interface direction, Figma systems, user flows, visual hierarchy, and production-ready design decisions.",
  },
  {
    title: "Design System Implementation",
    description:
      "Turning design tokens, component rules, and interaction states into usable frontend libraries.",
  },
  {
    title: "Motion & Interaction",
    description:
      "Purposeful microinteractions, scroll reveals, transition systems, and motion that clarifies the product.",
  },
  {
    title: "WebGL / Three.js Interfaces",
    description:
      "Lightweight spatial moments, interactive visuals, and 3D details where they improve the experience.",
  },
  {
    title: "CMS Websites",
    description:
      "Flexible content-driven websites with clean admin workflows using WordPress, Shopify, or Strapi.",
  },
  {
    title: "Dashboard & Web App UI",
    description:
      "Post-login product interfaces, data-heavy layouts, and responsive application screens.",
  },
  {
    title: "Responsive Optimization",
    description:
      "Cross-device polish, browser consistency, performance tuning, and production QA.",
  },
];

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    year: "2020",
    label: "First Frame",
    title: "Frontend foundations",
    description:
      "Amit began sharpening production UI skills across responsive layouts, interaction craft, and component-driven frontend delivery.",
  },
  {
    year: "2021",
    label: "Systems",
    title: "Design and code converge",
    description:
      "Interface design, brand detail, and reusable frontend patterns started becoming one connected workflow.",
  },
  {
    year: "2022",
    label: "Motion",
    title: "Interfaces gain rhythm",
    description:
      "Animation, scroll behavior, and high-fidelity UI transitions became part of the experience strategy.",
  },
  {
    year: "2023",
    label: "Recognition",
    title: "The Super Geeks Award",
    description:
      "Recognized at SentientGeeks while leading stronger UI execution across client-facing digital products.",
  },
  {
    year: "2024",
    label: "Lead",
    title: "Precious Gem Award",
    description:
      "Stepped deeper into leadership as a UI/UX Designer & Frontend Developer Lead at SentientGeeks, Kolkata.",
  },
  {
    year: "Present",
    label: "Now",
    title: "Cinematic product interfaces",
    description:
      "Building memorable web experiences with React, Next.js, design systems, motion, and frontend craft.",
  },
];

export const FEATURED_PROJECTS: PortfolioProject[] = [
  {
    id: "classpoint",
    name: "ClassPoint",
    role: "UI engineering and interaction design",
    contribution:
      "Designed polished learning-product interfaces with reusable frontend patterns and motion-ready layouts.",
    techStack: ["React", "TypeScript", "SCSS", "Framer Motion"],
    poster: "/assets/cinematic/project-classpoint-poster.webp",
    accent: "hsl(var(--clr_text_info))",
  },
  {
    id: "gobyhomes",
    name: "GobyHomes",
    role: "Frontend development and UX refinement",
    contribution:
      "Built real-estate discovery flows with strong scanning, responsive layouts, and guided conversion moments.",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    poster: "/assets/cinematic/project-gobyhomes-poster.webp",
    accent: "hsl(var(--clr_text_primary_yellow))",
  },
  {
    id: "quantumsoar",
    name: "QuantumSoar",
    role: "Creative frontend and visual systems",
    contribution:
      "Created a technology-facing visual language with atmospheric sections and modern web interactions.",
    techStack: ["React", "GSAP", "SCSS"],
    poster: "/assets/cinematic/project-quantumsoar-poster.webp",
    accent: "hsl(var(--clr_bg_neutral_dark))",
  },
  {
    id: "raindrop",
    name: "RainDrop Media Consultancy",
    role: "UI/UX design and frontend delivery",
    contribution:
      "Shaped a media consultancy presence with editorial rhythm, brand-forward layouts, and responsive sections.",
    techStack: ["Next.js", "Figma", "Tailwind CSS"],
    poster: "/assets/cinematic/project-raindrop-poster.webp",
    accent: "hsl(var(--clr_text_success))",
  },
  {
    id: "onufitness",
    name: "ONUFitness",
    role: "Product UI and interaction design",
    contribution:
      "Designed energetic fitness interfaces focused on progress, clarity, and repeat-use motivation.",
    techStack: ["Angular", "TypeScript", "SCSS"],
    poster: "/assets/cinematic/project-onufitness-poster.webp",
    accent: "hsl(var(--clr_text_error))",
  },
  {
    id: "noir",
    name: "Noir Automotive",
    role: "Luxury web experience design",
    contribution:
      "Built a refined automotive presentation language with dramatic contrast and premium interaction cues.",
    techStack: ["React", "Three.js", "Framer Motion"],
    poster: "/assets/cinematic/project-noir-poster.webp",
    accent: "hsl(var(--clr_text_warn))",
  },
];

export const SKILL_NODES: SkillNode[] = [
  {
    name: "React",
    description: "Component systems, stateful interfaces, and product UI.",
    projects: ["ClassPoint", "QuantumSoar", "Noir Automotive"],
    orbit: 0,
  },
  {
    name: "Next.js",
    description: "App Router sites, performance, SEO, and server-first delivery.",
    projects: ["GobyHomes", "RainDrop Media Consultancy"],
    orbit: 1,
  },
  {
    name: "Angular",
    description: "Structured enterprise interfaces and typed product flows.",
    projects: ["ONUFitness"],
    orbit: 2,
  },
  {
    name: "Svelte",
    description: "Lightweight reactive interface experiments.",
    projects: ["Creative prototypes"],
    orbit: 0,
  },
  {
    name: "TypeScript",
    description: "Safer component contracts and scalable frontend systems.",
    projects: ["ClassPoint", "GobyHomes", "ONUFitness"],
    orbit: 1,
  },
  {
    name: "Tailwind CSS",
    description: "Fast responsive composition with design-token discipline.",
    projects: ["GobyHomes", "RainDrop Media Consultancy"],
    orbit: 2,
  },
  {
    name: "SCSS",
    description: "Modular styling, layout helpers, and expressive section systems.",
    projects: ["ClassPoint", "QuantumSoar"],
    orbit: 0,
  },
  {
    name: "Framer Motion",
    description: "High-fidelity UI transitions and scroll-driven choreography.",
    projects: ["ClassPoint", "Noir Automotive"],
    orbit: 1,
  },
  {
    name: "GSAP",
    description: "Timeline-based motion for cinematic web sequences.",
    projects: ["QuantumSoar"],
    orbit: 2,
  },
  {
    name: "Three.js",
    description: "Depth, particles, and spatial interaction for visual storytelling.",
    projects: ["Noir Automotive"],
    orbit: 0,
  },
  {
    name: "Lenis",
    description: "Smooth scroll foundations for controlled narrative pacing.",
    projects: ["Portfolio", "Cinematic prototypes"],
    orbit: 1,
  },
  {
    name: "Figma",
    description: "Design systems, prototypes, and high-fidelity product thinking.",
    projects: ["RainDrop Media Consultancy", "ONUFitness"],
    orbit: 2,
  },
  {
    name: "Adobe XD",
    description: "Rapid screen design and interaction exploration.",
    projects: ["Portfolio systems"],
    orbit: 0,
  },
];

export const PHILOSOPHY_LINES = [
  "Motion is not decoration. It is direction.",
  "Interfaces should feel alive, but never get in the way.",
  "Design systems are stories made reusable.",
] as const;

export const AWARDS: AwardCredit[] = [
  {
    title: "Precious Gem Award",
    year: "2024",
    source: "SentientGeeks",
  },
  {
    title: "The Super Geeks Award",
    year: "2023",
    source: "SentientGeeks",
  },
  {
    title: "Student Of the Batch",
    year: "2019",
    source: "Ejobindia",
  },
];
