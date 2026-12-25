"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EXPO_OUT } from "@/lib/animations";
import { DISCOVERY_CALL_URL } from "@/lib/links";
import { triggerProfileDownloadModal } from "@/components/ui/ProfileDownloadModal";

const CALL_AGENDA = [
  {
    step: "01",
    title: "Workflow & product audit",
    detail: "Map where automation, UX, or custom software moves the needle.",
  },
  {
    step: "02",
    title: "Architecture & feasibility",
    detail: "Direct technical guidance on stack, AI models, and realistic scope.",
  },
  {
    step: "03",
    title: "Clear next-step proposal",
    detail: "Receive a concise fixed-scope roadmap, timeline, and price.",
  },
] as const;

export default function CTA() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="cta"
      className="relative bg-bg-surface py-18 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 tech-grid-bg opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[860px] rounded-full opacity-65"
        style={{
          background:
            "radial-gradient(ellipse, rgba(41, 151, 255, 0.22) 0%, rgba(142, 125, 255, 0.1) 45%, transparent 72%)",
        }}
      />

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: EXPO_OUT }}
        className="relative z-10 mx-auto max-w-[1040px] px-5 sm:px-6 lg:px-10"
      >
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] border border-accent-1/35 bg-gradient-to-b from-[#111c34]/95 via-[#0b1222]/96 to-[#070b14]/98 p-6 sm:p-10 lg:p-14 shadow-[0_32px_96px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)] text-center">
          {/* Top luminous rim highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, #2997ff, #38bdf8, #30d158, transparent)",
            }}
          />

          {/* Status badge */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-accent-2/30 bg-accent-2/10 px-4 py-1.5 mb-6">
            <span className="relative flex h-2 w-2 shrink-0">
              {!prefersReduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-65" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-2" />
            </span>
            <span className="font-mono text-[0.68rem] sm:text-[0.72rem] font-medium uppercase tracking-[0.13em] text-text-primary">
              1-on-1 Discovery Call · 45 Min · Direct with Founder
            </span>
          </div>

          <h2
            className="font-display font-bold leading-[1.06] tracking-[-0.03em] text-text-primary mb-4 max-w-3xl mx-auto"
            style={{ fontSize: "clamp(2rem, 4.6vw, 3.6rem)" }}
          >
            Book a 1-on-1{" "}
            <span className="gradient-text">discovery call.</span>
          </h2>

          <p className="mx-auto mb-9 max-w-[600px] text-[0.98rem] sm:text-[1.06rem] leading-[1.7] text-text-secondary">
            Speak directly with Suhail Ahmed for 45 minutes. Walk through what
            you&apos;re building, pressure-test the architecture, and leave with
            a clear path to ship—zero sales fluff.
          </p>

          {/* 3-Step Call Agenda */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-left mb-9">
            {CALL_AGENDA.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#080d18]/85 p-4 sm:p-5"
              >
                <span className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-accent-1 block mb-1.5">
                  {item.step}
                </span>
                <p className="font-display text-[0.96rem] font-semibold text-text-primary mb-1">
                  {item.title}
                </p>
                <p className="text-[0.84rem] leading-relaxed text-text-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Primary + Secondary CTAs */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3.5 max-w-lg sm:max-w-none mx-auto mb-6">
            <a
              href={DISCOVERY_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full tech-btn-primary px-7 sm:px-8 py-4 text-[0.96rem] font-semibold text-white whitespace-nowrap transition-all duration-200 active:scale-[0.98]"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>Schedule 1-on-1 Discovery Call</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
              >
                &#8599;
              </span>
            </a>

            <button
              type="button"
              onClick={() => triggerProfileDownloadModal("engineering-profile")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-4 text-[0.92rem] font-medium text-text-primary whitespace-nowrap transition-colors hover:border-white/30 hover:bg-white/[0.08]"
            >
              Download Profile (PDF)
            </button>
          </div>

          {/* Trust & Alternative Contact Micro-Strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-mono text-[0.72rem] text-text-muted">
            <span>Free 45-min consultation</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/20">·</span>
            <span>No account managers</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/20">·</span>
            <a
              href="#contact"
              className="text-text-secondary hover:text-accent-1 transition-colors underline underline-offset-4 decoration-white/20"
            >
              Or send a written brief &darr;
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
