import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  CAPABILITIES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
} from "@/data/portfolio";
import { HeroHeadline } from "@/components/HeroHeadline";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-surface text-primary">
      {/* Sticky Minimal Architectural Header */}
      <header className="sticky top-0 z-40 border-b border-outline/80 bg-surface/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8 h-16">
          <a href="#top" className="flex items-baseline gap-2.5 group">
            <span className="font-[family-name:var(--font-display)] text-2xl tracking-tight text-primary">
              {PROFILE.name}
            </span>
            <span className="hidden sm:inline-block font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.14em] text-ink-muted">
              {PROFILE.shortLocation}
            </span>
          </a>

          <nav className="flex items-center gap-5 sm:gap-7">
            <a
              href="#work"
              className="hidden md:inline-block text-[13.5px] text-ink-muted transition-colors hover:text-primary"
            >
              Work
            </a>
            <a
              href="#experience"
              className="hidden md:inline-block text-[13.5px] text-ink-muted transition-colors hover:text-primary"
            >
              Experience
            </a>
            <a
              href="#about"
              className="hidden md:inline-block text-[13.5px] text-ink-muted transition-colors hover:text-primary"
            >
              About
            </a>
            <a
              href="#contact"
              className="hidden md:inline-block text-[13.5px] text-ink-muted transition-colors hover:text-primary"
            >
              Contact
            </a>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-primary px-4 py-1.5 font-[family-name:var(--font-mono)] text-[11.5px] tracking-[0.04em] text-primary transition-colors hover:bg-primary hover:text-surface"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume / CV
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* HERO SECTION */}
        <section className="py-14 sm:py-20 lg:py-24 border-b border-dashed border-outline">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy (7 cols) */}
            <div className="md:col-span-7">
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="border border-outline bg-surface-low px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.1em] text-ink-muted">
                  [{PROFILE.locationBadge}]
                </span>
                <span className="border border-outline bg-surface-low px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.1em] text-ink-muted">
                  [{PROFILE.roleBadge}]
                </span>
                <span className="border border-outline bg-surface-low px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.1em] text-ink-muted">
                  [{PROFILE.gradBadge}]
                </span>
              </div>

              <HeroHeadline text={PROFILE.headline} />

              <p className="mt-6 max-w-xl text-[15.5px] leading-[1.68] text-ink-muted">
                {PROFILE.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 border border-primary bg-surface px-5 py-2.5 text-[13.5px] font-medium text-primary transition-colors hover:bg-primary hover:text-surface"
                >
                  View Projects
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-outline bg-surface px-5 py-2.5 text-[13.5px] font-medium text-primary transition-colors hover:border-primary"
                >
                  Contact Me
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Editorial Portrait (5 cols — refined minimalist framing) */}
            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="relative flex justify-center md:justify-end w-full">
                <img
                  src={PROFILE.portraitPath}
                  alt="Trinh Van Ban — Editorial Portrait"
                  className="h-auto w-auto max-h-[400px] sm:max-h-[430px] max-w-full object-contain border border-outline/80 select-none"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 01 / SELECTED WORK */}
        <section
          id="work"
          className="py-16 sm:py-22 border-b border-dashed border-outline"
        >
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11.5px] tracking-[0.14em] uppercase text-ink-muted">
                  01 / Selected Work — Backend &amp; Full-Stack Systems
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[2.4rem] sm:text-[3rem] leading-[1.06] text-primary">
                  Engineered Systems &amp; Web Products
                </h2>
              </div>
              <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.1em] uppercase text-ink-muted">
                INDEX 01–04 • CODE &amp; INK ARCHIVE
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 items-stretch">
            {PROJECTS.map((project, idx) => (
              <ScrollReveal
                key={project.index}
                delayMs={idx * 80}
                className={project.featured ? "lg:col-span-2" : "h-full"}
              >
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* 02 / EXPERIENCE & CAPABILITIES */}
        <section
          id="experience"
          className="py-16 sm:py-22 border-b border-dashed border-outline"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
            {/* Left Column: Experience */}
            <div className="lg:col-span-6">
              <ScrollReveal>
                <p className="font-[family-name:var(--font-mono)] text-[11.5px] tracking-[0.14em] uppercase text-ink-muted">
                  02 / Experience — Practice &amp; Training
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[2.25rem] sm:text-[2.65rem] leading-[1.08] text-primary">
                  Career &amp; Engineering Practice
                </h2>
              </ScrollReveal>

              <div className="mt-8 space-y-8">
                {EXPERIENCES.map((exp, idx) => (
                  <ScrollReveal key={exp.organization} delayMs={idx * 100}>
                    <div className="border-l-2 border-primary/70 pl-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-[family-name:var(--font-display)] text-[1.55rem] leading-tight text-primary">
                          {exp.role}
                        </h3>
                        <span className="font-[family-name:var(--font-mono)] text-[11.5px] text-ink-muted">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-primary/85">
                        {exp.organization}
                      </p>
                      <p className="font-[family-name:var(--font-mono)] text-[11.5px] text-ink-muted mt-0.5">
                        {exp.location}
                      </p>
                      <ul className="mt-3 space-y-2">
                        {exp.points.map((pt, i) => (
                          <li
                            key={i}
                            className="text-[14px] leading-relaxed text-ink-muted"
                          >
                            • {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Right Column: About, Capabilities & Education */}
            <div id="about" className="lg:col-span-6">
              <ScrollReveal>
                <p className="font-[family-name:var(--font-mono)] text-[11.5px] tracking-[0.14em] uppercase text-ink-muted">
                  03 / Capabilities — Core Stack &amp; Education
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[2.25rem] sm:text-[2.65rem] leading-[1.08] text-primary">
                  Technical Stack &amp; Background
                </h2>
              </ScrollReveal>

              <div className="mt-8 space-y-5">
                {CAPABILITIES.map((cap, idx) => (
                  <ScrollReveal key={cap.group} delayMs={idx * 70}>
                    <div className="border-b border-dashed border-outline pb-4">
                      <h3 className="font-[family-name:var(--font-mono)] text-[11.5px] tracking-[0.12em] uppercase text-primary font-medium">
                        {cap.group}
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {cap.items.map((item) => (
                          <span
                            key={item}
                            className="border border-outline bg-surface-low px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11.5px] text-primary"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}

                {/* Education Block */}
                <ScrollReveal delayMs={260}>
                  <div className="corner-ticks border border-outline bg-surface-low/65 p-5 mt-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] uppercase text-ink-muted">
                        Education
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[11.5px] text-primary">
                        {EDUCATION.period}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-[1.55rem] leading-snug text-primary">
                      {EDUCATION.school}
                    </h3>
                    <p className="mt-1 text-[14px] text-ink-muted">
                      {EDUCATION.degree}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-primary">
                      {EDUCATION.gpa}
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT & ARCHITECTURAL FOOTER */}
        <footer id="contact" className="pt-16 pb-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-dashed border-outline">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-primary">
                  {PROFILE.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Open to Backend (Java / Spring Boot) and Full-Stack Developer
                  opportunities nationwide (Hanoi, Da Nang, HCMC) or remote.
                </p>
              </div>

              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] uppercase text-ink-muted mb-3">
                  Navigation
                </p>
                <ul className="space-y-2 text-sm text-primary">
                  <li>
                    <a href="#top" className="hover:underline">
                      Overview
                    </a>
                  </li>
                  <li>
                    <a href="#work" className="hover:underline">
                      Selected Work
                    </a>
                  </li>
                  <li>
                    <a href="#experience" className="hover:underline">
                      Experience
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="hover:underline">
                      Capabilities &amp; Education
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] uppercase text-ink-muted mb-3">
                  Direct Contact
                </p>
                <ul className="space-y-2.5 text-sm text-primary">
                  <li>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {PROFILE.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="inline-flex items-center gap-2 hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {PROFILE.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:underline"
                    >
                      <Github className="h-3.5 w-3.5" />
                      {PROFILE.githubHandle}
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] uppercase text-ink-muted mb-3">
                  Resume &amp; Location
                </p>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-primary px-4 py-2 font-[family-name:var(--font-mono)] text-xs text-primary transition-colors hover:bg-primary hover:text-surface"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Download CV (PDF)
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <p className="mt-4 inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11.5px] text-ink-muted">
                  <MapPin className="h-3.5 w-3.5" />
                  {PROFILE.timezone}
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Copyright + Vietnam 3-Hub Architectural Skyline Ink Artwork */}
          <div className="pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.08em] text-ink-muted">
              <span>
                © 2026 Trinh Van Ban • Crafted with code and ink.
              </span>
              <span>HANOI • DA NANG • HO CHI MINH CITY • REMOTE</span>
            </div>
            <div className="mt-4 overflow-hidden">
              <img
                src={PROFILE.footerIllustrationPath}
                alt="Vietnam Tech Hubs Architectural Ink Skyline — Hanoi, Da Nang, Ho Chi Minh City"
                className="w-full h-auto max-h-[220px] object-contain opacity-95 mix-blend-multiply select-none"
              />
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
