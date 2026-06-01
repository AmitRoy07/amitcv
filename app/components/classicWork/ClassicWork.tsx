"use client";

import { useState } from "react";
import Image from "next/image";
import { BriefcaseBusiness, CalendarDays, ExternalLink } from "lucide-react";

const projects = [
  {
    name: "ClassPoint",
    type: "React interfaces, Figma to reusable UI",
    year: "2024",
    href: "https://www.classpoint.io",
    image: "/work/classpoint.jpg",
  },
  {
    name: "GobyHomes",
    type: "React, Next.js, Tailwind, transitions",
    year: "2024",
    href: "https://gobyhomes.com",
    image: "/work/gobyhomes.jpg",
  },
  {
    name: "QuantumSoar",
    type: "Svelte, Tailwind, component systems",
    year: "2024",
    href: "https://www.quantumsoar.com",
    image: "/work/quantumsoar.jpg",
  },
  {
    name: "RainDrop Media",
    type: "Next.js, SCSS, Tailwind, Three.js",
    year: "2023",
    href: "https://raindropmediaconsultancy.com",
    image: "/work/raindrop.jpg",
  },
  {
    name: "ONUFitness",
    type: "Angular, Tailwind, PrimeNG dashboards",
    year: "2023",
    href: "https://dev.onufitness.com",
    image: "/work/onufitness.jpg",
  },
] as const;

type Project = (typeof projects)[number];

export default function ClassicWork() {
  const [activeProject, setActiveProject] = useState<Project>(projects[0]);
  const [previewPosition, setPreviewPosition] = useState({ x: 0, y: 0 });
  const [isPreviewVisible, setIsPreviewVisible] = useState(false);

  const showPreview = (project: Project) => {
    setActiveProject(project);
    setIsPreviewVisible(true);
  };

  const hidePreview = () => {
    setIsPreviewVisible(false);
  };

  return (
    <section
      id="work"
      onMouseMove={(event) => {
        setPreviewPosition({ x: event.clientX + 34, y: event.clientY - 120 });
      }}
      onMouseLeave={hidePreview}
      className="relative bg-[#f5f2eb] !text-[#1c1d20]"
    >
      <div
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden h-64 w-64 overflow-hidden rounded-md shadow-2xl transition duration-300 lg:block ${
          isPreviewVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: `translate3d(${previewPosition.x}px, ${previewPosition.y}px, 0) rotate(${
            isPreviewVisible ? 0 : -4
          }deg) scale(${isPreviewVisible ? 1 : 0.92})`,
        }}
      >
        <Image
          src={activeProject.image}
          alt={`${activeProject.name} preview`}
          fill
          sizes="256px"
          className="object-cover"
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-4 inline-flex items-center gap-3 text-sm uppercase tracking-[0.28em] !text-[#1c1d20]/45">
              <BriefcaseBusiness className="h-4 w-4" />
              Selected work
            </p>
            <h2 className="text-5xl tracking-tight !text-[#1c1d20] sm:text-7xl">Projects</h2>
          </div>
          <p className="hidden max-w-sm text-right !text-[#1c1d20]/55 md:block">
            Production work across SaaS, enterprise platforms, CMS sites, and interactive brand
            experiences.
          </p>
        </div>

        <div className="border-t border-[#1c1d20]/15">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => showPreview(project)}
              onMouseLeave={hidePreview}
              className="group grid gap-6 border-b border-[#1c1d20]/15 py-8 md:grid-cols-[1fr_260px_120px]"
            >
              <div>
                <h3 className="flex items-center gap-4 text-4xl tracking-tight !text-[#1c1d20] transition group-hover:!text-[#455ce9] sm:text-6xl">
                  {project.name}
                  <ExternalLink className="h-7 w-7 opacity-0 transition group-hover:opacity-100 sm:h-9 sm:w-9" />
                </h3>
              </div>
              <div className="relative h-36 overflow-hidden rounded-md md:h-28">
                <Image
                  src={project.image}
                  alt={`${project.name} visual`}
                  fill
                  sizes="(min-width: 768px) 260px, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex items-center justify-between gap-4 text-sm !text-[#1c1d20]/60 md:block md:text-right">
                <p className="!text-[#1c1d20]/60">{project.type}</p>
                <p className="mt-2 inline-flex items-center gap-2 !text-[#1c1d20] md:justify-end">
                  <CalendarDays className="h-4 w-4" />
                  {project.year}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
