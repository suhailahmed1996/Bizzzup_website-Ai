"use client";

import Magnetic from "@/components/ui/Magnetic";
import WorkflowCanvas from "@/components/ui/WorkflowCanvas";
import { MarketFlags } from "@/components/ui/CountryFlags";
import { STUDIO_METRICS } from "@/data/bizzzupData";
import { useIdleReady } from "@/hooks/useIdleReady";
import { EXPO_OUT } from "@/lib/animations";
import { DISCOVERY_CALL_URL } from "@/lib/links";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Calendar, FileText, Globe } from "lucide-react";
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
              Six years of shipping.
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
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full tech-btn-primary px-7 py-3.5 text-[0.94rem] font-medium text-white whitespace-nowrap transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#03050a]"
                >
                  <Calendar className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                  <span>Book 1-on-1 Discovery Call</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </a>
              </Magnetic>

              <a
                href="#track-record"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-7 py-3.5 text-[0.94rem] font-medium text-text-primary whitespace-nowrap transition-all duration-200 hover:border-white/28 hover:bg-white/[0.08] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span>See our track record</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.9}
                />
              </a>
            </div>

            <div className="mb-9 sm:mb-11">
              <a
                href="#company-profile"
                className="group inline-flex items-center gap-2 font-mono text-[0.76rem] text-text-secondary transition-colors hover:text-accent-1"
              >
                <FileText className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} />
                <span>Download our 2027 Company Profile (PDF)</span>
                <ArrowDown
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                  strokeWidth={2}
                />
              </a>
            </div>

            <div className="pt-6 sm:pt-7 border-t border-white/10">
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-y-5 gap-x-6 sm:gap-0 sm:divide-x sm:divide-white/[0.08]">
                {STUDIO_METRICS.map((metric, idx) => {
                  const isFirst = idx === 0;
                  const isLast = idx === STUDIO_METRICS.length - 1;
                  return (
                    <div
                      key={metric.label}
                      className={
                        isFirst
                          ? "sm:pr-3.5 xl:pr-5"
                          : isLast
                            ? "sm:pl-3.5 xl:pl-5"
                            : "sm:px-3.5 xl:px-5"
                      }
                    >
                      <dt className="sr-only">{metric.ariaLabel}</dt>
                      <dd className="font-display text-[1.55rem] sm:text-[1.7rem] font-bold tracking-[-0.03em] tabular-nums text-text-primary leading-none">
                        {metric.value}
                      </dd>
                      <dd className="mt-1.5 text-[0.74rem] text-text-muted leading-snug">
                        {metric.label}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-x-2.5 gap-y-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-text-muted mr-0.5">
                  <Globe className="h-3.5 w-3.5 text-accent-1/80 shrink-0" strokeWidth={1.8} />
                  <span>Markets</span>
                </span>
                <MarketFlags compact variant="pills" />
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Engineering Console */}
          <motion.div
            className="lg:col-span-6"
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EXPO_OUT }}
          >
            <div className="relative rounded-[26px] border border-white/12 bg-gradient-to-b from-[#111829]/92 to-[#070b14]/96 p-3.5 sm:p-5 shadow-[0_32px_90px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(41,151,255,0.75), rgba(56,189,248,0.5), transparent)",
                }}
              />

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
