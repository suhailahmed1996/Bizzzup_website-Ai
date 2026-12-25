"use client";

import Magnetic from "@/components/ui/Magnetic";
import WorkflowCanvas from "@/components/ui/WorkflowCanvas";
import { STUDIO_METRICS } from "@/data/bizzzupData";
import { useIdleReady } from "@/hooks/useIdleReady";
import { EXPO_OUT } from "@/lib/animations";
import { DISCOVERY_CALL_URL } from "@/lib/links";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion() ?? false;
  const workflowReady = useIdleReady(120);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-bg-deep pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-30 lg:pb-24"
    >
      {/* Engineering blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 tech-grid-bg opacity-85"
      />

      {/* Atmospheric azure & violet top spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 48% at 50% -4%, rgba(41, 151, 255, 0.22) 0%, transparent 66%), radial-gradient(ellipse 46% 42% at 86% 28%, rgba(142, 125, 255, 0.12) 0%, transparent 65%), radial-gradient(ellipse 40% 35% at 14% 72%, rgba(56, 189, 248, 0.08) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-12 items-center">
          {/* Left: Authoritative Tech Positioning */}
          <motion.div
            className="lg:col-span-6"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EXPO_OUT }}
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-accent-1/25 bg-[#0c1324]/85 px-3.5 py-1.5 mb-6 sm:mb-7 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <span className="relative flex h-2 w-2 shrink-0">
                {!prefersReduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-2" />
              </span>
              <span className="font-mono text-[0.68rem] sm:text-[0.72rem] font-medium uppercase tracking-[0.13em] text-text-primary/90">
                Design &amp; AI Engineering Studio · Since 2021
              </span>
            </div>

            <h1
              className="font-display font-bold leading-[1.03] tracking-[-0.038em] text-text-primary mb-5 sm:mb-6"
              style={{ fontSize: "clamp(2.35rem, 4.9vw, 4.45rem)" }}
            >
              Five years of shipping.
              <br />
              <span className="gradient-text">Now in production AI.</span>
            </h1>

            <p className="text-[1rem] sm:text-[1.1rem] md:text-[1.16rem] leading-[1.66] text-text-secondary max-w-xl mb-8 sm:mb-9">
              Since 2021, we&apos;ve delivered brand, product UX and software
              for more than 35 companies in healthcare, edtech, e-commerce and
              manufacturing. Today, the same team designs and builds AI that
              runs in production: voice assistants, multi-agent workflows and
              the operations software our clients use every day.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 mb-5">
              <Magnetic strength={0.18} max={10}>
                <a
                  href={DISCOVERY_CALL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full tech-btn-primary px-7 py-3.5 text-[0.94rem] font-medium text-white whitespace-nowrap transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#03050a]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>Book 1-on-1 Discovery Call</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </Magnetic>

              <a
                href="#track-record"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-7 py-3.5 text-[0.94rem] font-medium text-text-primary whitespace-nowrap transition-all duration-200 hover:border-white/28 hover:bg-white/[0.08] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                See our track record
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <div className="mb-9 sm:mb-11">
              <a
                href="#company-profile"
                className="inline-flex items-center gap-2 font-mono text-[0.76rem] text-text-secondary transition-colors hover:text-accent-1"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <span>View or download our Company Profile (PDF · 9 slides) &darr;</span>
              </a>
            </div>

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 pt-6 sm:pt-7 border-t border-white/10">
              {STUDIO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3 sm:border-0 sm:bg-transparent sm:p-0"
                >
                  <dt className="sr-only">{metric.label}</dt>
                  <dd className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight text-text-primary">
                    {metric.value}
                  </dd>
                  <dd className="text-[0.75rem] text-text-muted leading-snug mt-0.5">
                    {metric.label}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right: Interactive Engineering Console */}
          <motion.div
            className="lg:col-span-6"
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EXPO_OUT }}
          >
            <div className="relative rounded-[26px] border border-white/12 bg-gradient-to-b from-[#111829]/92 to-[#070b14]/96 p-3.5 sm:p-5 shadow-[0_32px_90px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)]">
              {/* Top luminous rim highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(41,151,255,0.75), rgba(56,189,248,0.5), transparent)",
                }}
              />

              {/* Console Window Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-3 border-b border-white/8">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="ml-1.5 font-mono text-[0.66rem] sm:text-[0.7rem] tracking-[0.06em] text-text-secondary truncate">
                    bizzzup://orchestrator
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-1/12 border border-accent-1/28 px-2.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-accent-1 shrink-0">
                  Multi-agent
                </span>
              </div>

              {workflowReady ? (
                <WorkflowCanvas inView={inView} reduced={prefersReduced} mode="entrance" />
              ) : (
                <div className="w-full min-h-[260px] sm:min-h-[310px] rounded-2xl bg-[#050811] border border-white/6" aria-hidden="true" />
              )}

              <div className="mt-3 pt-3 border-t border-white/8 flex flex-wrap items-center justify-between gap-2 text-[0.7rem] font-mono text-text-muted">
                <span>Select any node to inspect stage behavior</span>
                <span className="text-text-secondary">Illustrative architecture</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
