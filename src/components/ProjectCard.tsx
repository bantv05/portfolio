"use client";

import { useState } from "react";
import { ArrowUpRight, Code2, Eye, Palette } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [showColor, setShowColor] = useState(false);

  return (
    <article className="corner-ticks group h-full border border-outline bg-surface p-5 sm:p-6 transition-colors duration-300 hover:border-primary/60 flex flex-col justify-between">
      <div>
        {/* Top Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-dashed border-outline">
          <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] uppercase text-ink-muted">
            {project.index} / {project.category}
          </span>
          <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.08em] text-ink-muted">
            {project.period}
          </span>
        </div>

        {/* Interactive 16:9 Mockup Frame (Ink <-> Color Toggle) */}
        <div className="mt-5 relative">
          <button
            type="button"
            onClick={() => setShowColor((prev) => !prev)}
            aria-label={`Toggle color preview for ${project.title}`}
            aria-expanded={showColor}
            className="relative block w-full aspect-[16/9] overflow-hidden border border-outline bg-surface-low text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            <img
              src={showColor ? project.mockupColor : project.mockupInk}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-outline bg-surface/95 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10.5px] uppercase tracking-[0.08em] text-primary backdrop-blur-sm transition-colors hover:border-primary">
              {showColor ? (
                <>
                  <Eye className="h-3 w-3" />
                  Ink Sketch
                </>
              ) : (
                <>
                  <Palette className="h-3 w-3" />
                  Color Preview
                </>
              )}
            </span>
          </button>
        </div>

        {/* Title & Summary */}
        <div className="mt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-[family-name:var(--font-display)] text-[1.95rem] sm:text-[2.15rem] leading-[1.1] text-primary">
              {project.title}
            </h3>
            <span className="font-[family-name:var(--font-mono)] text-xs text-ink-muted">
              {project.role}
            </span>
          </div>
          <p className="mt-1.5 text-sm font-medium text-primary/85">
            {project.subtitle}
          </p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-ink-muted">
            {project.summary}
          </p>

          {/* Architectural Engineering Highlights */}
          <ul className="mt-4 space-y-2 border-l border-outline pl-3.5">
            {project.highlights.map((item, idx) => (
              <li
                key={idx}
                className="text-[13.5px] leading-[1.55] text-ink-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Pills */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="border border-outline bg-surface-low px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-primary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Action Bar */}
      <div className="mt-6 pt-4 border-t border-dashed border-outline flex flex-wrap items-center justify-between gap-3">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-primary bg-primary px-3.5 py-2 font-[family-name:var(--font-mono)] text-xs text-surface transition-colors hover:bg-primary-dark"
        >
          <Code2 className="h-3.5 w-3.5" />
          GitHub Repository
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <span className="font-[family-name:var(--font-mono)] text-[11px] text-ink-muted truncate max-w-[260px]">
          {project.githubLabel}
        </span>
      </div>
    </article>
  );
}
