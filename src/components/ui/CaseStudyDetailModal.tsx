"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import { EXPO_OUT } from "@/lib/animations";
import { DISCOVERY_CALL_URL } from "@/lib/links";
import type { CaseStudy } from "@/data/bizzzupData";

export default function CaseStudyDetailModal({
  study,
  onClose,
}: {
  study: CaseStudy | null;
  onClose: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const noMotion = !!prefersReduced;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (study) {
      window.addEventListener("keydown", handler);
      return () => window.removeEventListener("keydown", handler);
    }
  }, [study, onClose]);

  useEffect(() => {
    if (study && scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [study]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          key="case-study-modal-overlay"
          ref={scrollRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-[2000] flex items-start justify-center overflow-y-auto overscroll-contain px-3 sm:px-4 py-6 sm:py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <div className="fixed inset-0 bg-black/80 backdrop-blur-2xl" aria-hidden="true" />

          <motion.div
            className="relative z-10 w-full max-w-[840px] rounded-[24px] sm:rounded-[28px] border border-white/12 bg-[#0c111d] shadow-[0_32px_100px_rgba(0,0,0,0.88)] overflow-hidden"
            initial={noMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={noMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.36, ease: EXPO_OUT }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="h-px w-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(41,151,255,0.7), rgba(48,209,88,0.6), transparent)",
              }}
            />

            <div className="relative px-5 pt-7 pb-6 sm:px-10 sm:pt-10 sm:pb-8 border-b border-white/10">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute top-5 right-5 sm:top-6 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-text-secondary transition-colors hover:border-white/25 hover:bg-white/[0.12] hover:text-text-primary"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>

              <div className="flex flex-wrap items-center gap-2.5 mb-3 pr-12">
                <span className="rounded-full bg-accent-1/15 border border-accent-1/30 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-accent-1">
                  {study.category}
                </span>
                <span className="rounded-full bg-white/[0.05] border border-white/10 px-3 py-1 font-mono text-[0.7rem] text-text-secondary">
                  {study.sector}
                </span>
                <span className="font-mono text-[0.72rem] text-text-muted">
                  {study.year}
                </span>
              </div>

              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-2 mb-1.5">
                {study.client} · {study.impact}
              </p>

              <h2
                id="case-study-modal-title"
                className="font-display font-bold text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.15] text-text-primary pr-10"
              >
                {study.title}
              </h2>
            </div>

            <div className="px-5 py-7 sm:px-10 sm:py-10 space-y-7 sm:space-y-8">
              <p className="text-[1.05rem] leading-[1.75] text-text-secondary">
                {study.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/8 bg-[#17171d] p-5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-text-muted mb-2">
                    The Challenge
                  </p>
                  <p className="text-[0.95rem] leading-[1.7] text-text-secondary">
                    {study.challenge}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-[#17171d] p-5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent-1 mb-2">
                    What We Delivered
                  </p>
                  <p className="text-[0.95rem] leading-[1.7] text-text-secondary">
                    {study.solution}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-text-muted mb-3">
                  Measured Outcomes
                </p>
                <ul className="space-y-2.5">
                  {study.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 text-[0.95rem] text-text-primary"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-2 shrink-0" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-text-muted mb-3">
                  Scope &amp; Deliverables
                </p>
                <div className="flex flex-wrap gap-2">
                  {study.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1 font-mono text-[0.72rem] text-text-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono text-[0.82rem] text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.9} />
                  <span>Back to case studies</span>
                </button>
                <div className="flex items-center gap-3">
                  {study.url && (
                    <a
                      href={study.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-[0.8rem] font-medium text-text-primary hover:border-white/30 transition-colors"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </a>
                  )}
                  <a
                    href={DISCOVERY_CALL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full tech-btn-primary px-5 py-2 text-[0.82rem] font-semibold text-white transition-all"
                  >
                    <span>Book 1-on-1 Discovery Call</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
