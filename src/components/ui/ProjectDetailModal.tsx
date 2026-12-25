"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { EXPO_OUT } from "@/lib/animations";
import type { ProjectDetails } from "@/data/bizzzupData";

export type { ProjectDetails };

export default function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectDetails | null;
  onClose: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const noMotion = !!prefersReduced;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      window.addEventListener("keydown", handler);
      return () => window.removeEventListener("keydown", handler);
    }
  }, [project, onClose]);

  useEffect(() => {
    if (project && scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-overlay"
          ref={scrollRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[2000] flex items-start justify-center overflow-y-auto overscroll-contain px-3 sm:px-4 py-6 sm:py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-2xl"
            aria-hidden="true"
          />

          <motion.div
            className="relative z-10 w-full max-w-[980px] rounded-[24px] sm:rounded-[28px] border border-white/12 bg-[#0c111d] shadow-[0_32px_100px_rgba(0,0,0,0.88)] overflow-hidden"
            initial={noMotion ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={noMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.38, ease: EXPO_OUT }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle top prism hairline */}
            <div
              className="h-px w-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(41,151,255,0.7), rgba(142,125,255,0.6), transparent)",
              }}
            />

            {/* Header */}
            <div className="relative px-5 pt-7 pb-6 sm:px-11 sm:pt-10 sm:pb-9 border-b border-white/10">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-5 right-5 sm:top-6 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-text-secondary transition-colors hover:border-white/25 hover:bg-white/[0.12] hover:text-text-primary"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>

              <div className="flex flex-wrap items-center gap-2.5 mb-3 pr-12">
                <span className="inline-flex items-center rounded-full bg-accent-1/15 border border-accent-1/30 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent-1">
                  {project.category}
                </span>
                {project.client && (
                  <span className="inline-flex items-center rounded-full bg-white/[0.05] border border-white/10 px-3 py-1 font-mono text-[0.7rem] tracking-wide text-text-secondary">
                    {project.client}
                  </span>
                )}
              </div>

              <h2
                id="project-modal-title"
                className="font-display font-bold text-[clamp(1.75rem,3.6vw,2.6rem)] leading-[1.1] tracking-tight text-text-primary pr-12 mb-2"
              >
                {project.name}
              </h2>
              <p className="text-[1.05rem] font-medium text-accent-1">
                {project.tagline}
              </p>
            </div>

            {/* Dual Device/Window Frames */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 sm:p-8 bg-[#09090c] border-b border-white/10">
              {[
                { src: project.image, label: project.imageLabel },
                { src: project.image2, label: project.image2Label },
              ].map(({ src, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-[#16161c] overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.5)]"
                >
                  <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/8 bg-[#1b1b22]">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                    </div>
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-text-secondary">
                      {label}
                    </span>
                  </div>
                  <div className="relative h-56 sm:h-64 bg-[#0e0e13]">
                    <Image
                      src={src}
                      alt={`${project.name} — ${label}`}
                      fill
                      className="object-contain p-2"
                      sizes="(max-width: 768px) 92vw, 440px"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Body */}
            <div className="px-5 py-7 sm:px-11 sm:py-11 space-y-8 sm:space-y-10">
              <p className="text-[1.05rem] leading-[1.78] text-text-secondary">
                {project.fullDetails.overview}
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {project.fullDetails.highlights.map(({ label, value }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-[#18181f] px-4 py-4 text-center"
                  >
                    <p className="font-display font-bold text-[1.6rem] text-text-primary leading-none mb-1.5">
                      {value}
                    </p>
                    <p className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-text-muted">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Architectural sections */}
              <div className="space-y-8">
                {project.fullDetails.sections.map((section, i) => (
                  <div key={section.heading} className="pt-6 border-t border-white/8 first:border-t-0 first:pt-0">
                    <div className="flex items-baseline gap-3 mb-2.5">
                      <span className="font-mono text-[0.72rem] text-accent-1 tracking-widest">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display font-semibold text-xl text-text-primary">
                        {section.heading}
                      </h3>
                    </div>
                    <p className="text-[0.95rem] sm:text-[0.98rem] leading-[1.75] text-text-secondary pl-0 sm:pl-8">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tech stack */}
              <div>
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-text-muted mb-3.5">
                  Architecture &amp; Stack
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.fullDetails.techStack.map(({ layer, tech }) => (
                    <div
                      key={layer}
                      className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#17171d] px-4 py-3"
                    >
                      <span className="font-mono text-[0.68rem] text-accent-1 uppercase tracking-wider shrink-0 w-24 pt-0.5">
                        {layer}
                      </span>
                      <span className="text-[0.88rem] text-text-secondary leading-snug">
                        {tech}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[0.7rem] text-text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono text-[0.82rem] text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
                >
                  <span>&larr;</span> Back to products
                </button>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-5 py-2.5 text-[0.82rem] font-semibold text-white transition-colors hover:bg-[#0077ed]"
                  >
                    Open Live Deployment
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 2H2a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V8" />
                      <path d="M8 1h4v4" />
                      <path d="M12 1L5.5 7.5" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
