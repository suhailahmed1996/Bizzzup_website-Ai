"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectDetails } from "@/data/bizzzupData";
import ProjectDetailModal from "@/components/ui/ProjectDetailModal";
import { EXPO_OUT } from "@/lib/animations";

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [screenView, setScreenView] = useState<0 | 1>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectDetails | null>(null);
  const prefersReduced = useReducedMotion();

  const activeProject = PROJECTS[activeIndex];
  const currentImage = screenView === 0 ? activeProject.image : activeProject.image2;
  const currentLabel = screenView === 0 ? activeProject.imageLabel : activeProject.image2Label;

  const selectProject = (idx: number) => {
    setActiveIndex(idx);
    setScreenView(0);
  };

  return (
    <>
      <section
        id="projects"
        className="relative bg-bg-deep py-16 sm:py-22 lg:py-28 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 72% 15%, rgba(41, 151, 255, 0.12) 0%, transparent 65%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="block h-px w-6 bg-accent-1" />
                <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
                  Products in production
                </span>
              </div>
              <h2
                className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary mb-3"
                style={{ fontSize: "clamp(2rem, 4.4vw, 3.4rem)" }}
              >
                Software our clients{" "}
                <span className="gradient-text">run on every day.</span>
              </h2>
              <p className="text-[1rem] sm:text-[1.05rem] leading-relaxed text-text-secondary">
                Platforms built for healthcare, retail operations and commerce clients, alongside products we have designed and launched ourselves.
              </p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-text-muted shrink-0">
              <span className="text-text-primary">{String(activeIndex + 1).padStart(2, "0")}</span>
              <span>/</span>
              <span>{String(PROJECTS.length).padStart(2, "0")}</span>
            </div>
          </div>

          {/* Product Selector Pills — horizontal snap scroll on mobile */}
          <div className="relative mb-8">
            <div
              role="tablist"
              aria-label="Featured products"
              className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar snap-x snap-mandatory"
            >
              {PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectProject(idx)}
                    className={`shrink-0 snap-start rounded-full px-4 py-2 text-[0.82rem] sm:text-[0.84rem] font-medium transition-all duration-200 border whitespace-nowrap ${
                      isActive
                        ? "tech-btn-primary border-accent-1/60 text-white"
                        : "bg-[#0d1322] border-white/10 text-text-secondary hover:border-white/25 hover:text-text-primary"
                    }`}
                  >
                    {project.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Flagship Stage Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.slug}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EXPO_OUT }}
              className="apple-card rounded-[26px] sm:rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left: Precision Hardware Window Stage */}
              <div className="lg:col-span-7 bg-[#060911] p-4 sm:p-7 lg:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="rounded-2xl border border-white/12 bg-[#0e1423] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.75)]">
                  {/* Window chrome */}
                  <div className="flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2.5 border-b border-white/8 bg-[#12192b]">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
                    </div>
                    <span className="font-mono text-[0.64rem] sm:text-[0.68rem] uppercase tracking-[0.1em] text-text-secondary truncate">
                      {activeProject.name} · {currentLabel}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-accent-2 shrink-0">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                      {activeProject.liveUrl ? "Live" : "Prod"}
                    </span>
                  </div>

                  {/* Product screen */}
                  <div className="relative h-[220px] sm:h-[340px] lg:h-[380px] bg-[#080c16]">
                    <Image
                      src={currentImage}
                      alt={`${activeProject.name} — ${currentLabel}`}
                      fill
                      className="object-contain p-2 sm:p-3"
                      sizes="(max-width: 1024px) 92vw, 56vw"
                      priority={activeIndex === 0}
                    />
                  </div>
                </div>

                {/* Screen Toggle + Prev/Next */}
                <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="grid grid-cols-2 sm:inline-flex rounded-2xl sm:rounded-full border border-white/12 bg-[#0c111d] p-1 gap-1">
                    <button
                      type="button"
                      onClick={() => setScreenView(0)}
                      className={`rounded-xl sm:rounded-full px-3 py-1.5 font-mono text-[0.68rem] transition-colors truncate ${
                        screenView === 0
                          ? "bg-white/14 text-text-primary"
                          : "text-text-muted hover:text-text-secondary"
                      }`}
                    >
                      01 · {activeProject.imageLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => setScreenView(1)}
                      className={`rounded-xl sm:rounded-full px-3 py-1.5 font-mono text-[0.68rem] transition-colors truncate ${
                        screenView === 1
                          ? "bg-white/14 text-text-primary"
                          : "text-text-muted hover:text-text-secondary"
                      }`}
                    >
                      02 · {activeProject.image2Label}
                    </button>
                  </div>

                  <div className="flex items-center justify-end gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label="Previous product"
                      onClick={() =>
                        selectProject((activeIndex - 1 + PROJECTS.length) % PROJECTS.length)
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-text-secondary hover:border-white/28 hover:text-text-primary transition-colors"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.9} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next product"
                      onClick={() => selectProject((activeIndex + 1) % PROJECTS.length)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-text-secondary hover:border-white/28 hover:text-text-primary transition-colors"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Architectural Specs & Highlights */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="rounded-full bg-accent-1/14 border border-accent-1/30 px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-accent-1">
                      {activeProject.category}
                    </span>
                    {activeProject.client && (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[0.66rem] text-text-secondary">
                        {activeProject.client}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-text-primary mb-2">
                    {activeProject.name}
                  </h3>
                  <p className="text-[0.98rem] font-medium text-accent-2 mb-4">
                    {activeProject.tagline}
                  </p>
                  <p className="text-[0.94rem] sm:text-[0.96rem] leading-[1.72] text-text-secondary mb-6 sm:mb-7">
                    {activeProject.fullDetails.overview}
                  </p>

                  {/* 4 Key Metrics */}
                  <div className="grid grid-cols-2 gap-3 mb-6 sm:mb-7">
                    {activeProject.fullDetails.highlights.map((h) => (
                      <div
                        key={h.label}
                        className="rounded-2xl border border-white/8 bg-[#101627] px-3.5 py-3"
                      >
                        <p className="font-display text-lg font-bold text-text-primary">
                          {h.value}
                        </p>
                        <p className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-text-muted">
                          {h.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6 sm:mb-7">
                    {activeProject.tags.slice(0, 6).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[0.67rem] text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                    {activeProject.tags.length > 6 && (
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[0.67rem] text-text-muted">
                        +{activeProject.tags.length - 6}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(activeProject)}
                    className="inline-flex items-center justify-center rounded-full tech-btn-primary px-6 py-2.5 text-[0.86rem] font-medium text-white whitespace-nowrap transition-all"
                  >
                    View architecture
                  </button>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-[0.86rem] font-medium text-text-primary whitespace-nowrap transition-colors hover:border-white/30"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
