"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, Download } from "lucide-react";
import {
  PROFILE_SLIDES,
  PROFILE_DECKS,
  EXECUTIVE_FACTS,
  BUILD_DECISION_COMPARISON,
  KICKOFF_GATES,
} from "@/data/companyProfile";
import { MarketFlags } from "@/components/ui/CountryFlags";
import ProfileDownloadModal, {
  triggerProfileDownloadModal,
} from "@/components/ui/ProfileDownloadModal";
import { EXPO_OUT } from "@/lib/animations";

export default function CompanyProfile() {
  const [slideIdx, setSlideIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  const currentSlide = PROFILE_SLIDES[slideIdx];
  const primaryDeck = PROFILE_DECKS[0];

  const goPrev = useCallback(() => {
    setSlideIdx((prev) => (prev - 1 + PROFILE_SLIDES.length) % PROFILE_SLIDES.length);
  }, []);

  const goNext = useCallback(() => {
    setSlideIdx((prev) => (prev + 1) % PROFILE_SLIDES.length);
  }, []);

  return (
    <section
      id="company-profile"
      aria-labelledby="company-profile-heading"
      className="relative bg-bg-deep py-16 sm:py-22 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 tech-grid-bg opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 42% at 25% 15%, rgba(41, 151, 255, 0.12) 0%, transparent 65%), radial-gradient(ellipse 48% 40% at 85% 80%, rgba(142, 125, 255, 0.08) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
        {/* Header + Quick Download Actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="block h-px w-6 bg-accent-1" />
              <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
                Company profile · Executive dossier
              </span>
            </div>
            <h2
              id="company-profile-heading"
              className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary mb-3"
              style={{ fontSize: "clamp(2rem, 4.4vw, 3.4rem)" }}
            >
              Our official profile,{" "}
              <span className="gradient-text">ready to share.</span>
            </h2>
            <p className="text-[1rem] sm:text-[1.05rem] leading-relaxed text-text-secondary">
              Preview the Bizzzup AI Labs company profile slide by slide, or
              fill in our quick form to unlock and download the complete PDF
              deck for your leadership team.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => triggerProfileDownloadModal(primaryDeck.id)}
              className="inline-flex items-center justify-center gap-2 rounded-full tech-btn-primary px-6 py-3 text-[0.88rem] font-medium text-white whitespace-nowrap transition-all active:scale-[0.98]"
            >
              <Download className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span>Download 2027 Company Profile (PDF)</span>
            </button>
          </div>
        </div>

        {/* Interactive Slide Deck Console + Executive Dossier Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 sm:mb-16">
          {/* Left: Interactive Deck Viewer */}
          <div className="lg:col-span-8 apple-card rounded-[26px] sm:rounded-[28px] overflow-hidden flex flex-col">
            {/* Console Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-white/10 bg-[#0d1322]">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/75" />
                </div>
                <span className="ml-1.5 font-mono text-[0.68rem] tracking-[0.06em] text-text-secondary truncate">
                  bizzzup-company-profile-2027.pdf
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-[0.68rem] text-accent-1">
                  Slide {currentSlide.number} / {String(PROFILE_SLIDES.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous profile slide"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-text-secondary hover:border-white/30 hover:text-text-primary transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.9} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next profile slide"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-text-secondary hover:border-white/30 hover:text-text-primary transition-colors"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
                </button>
              </div>
            </div>

            {/* 16:9 Slide Stage */}
            <div
              className="relative aspect-[16/9] w-full bg-[#050811] overflow-hidden"
              tabIndex={0}
              aria-label={`Company Profile Slide ${currentSlide.number}: ${currentSlide.title}. Use left and right arrow keys to navigate slides.`}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  goNext();
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  goPrev();
                }
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.number}
                  initial={prefersReduced ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.24, ease: EXPO_OUT }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={currentSlide.src}
                    alt={`Bizzzup AI Labs Company Profile — Slide ${currentSlide.number}: ${currentSlide.title}`}
                    fill
                    sizes="(max-width: 1024px) 96vw, 64vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slide Chapter Strip (horizontal scroll pills) */}
            <div className="border-t border-white/10 bg-[#080c16] px-4 sm:px-5 py-3">
              <div
                role="tablist"
                aria-label="Company profile slides"
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
              >
                {PROFILE_SLIDES.map((slide, idx) => {
                  const active = idx === slideIdx;
                  return (
                    <button
                      key={slide.number}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSlideIdx(idx)}
                      className={`shrink-0 rounded-full px-3 py-1.5 font-mono text-[0.68rem] transition-all border whitespace-nowrap ${
                        active
                          ? "bg-accent-1/18 border-accent-1/50 text-text-primary"
                          : "bg-white/[0.03] border-white/8 text-text-muted hover:border-white/20 hover:text-text-secondary"
                      }`}
                    >
                      {slide.number} · {slide.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Slide Caption */}
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-t border-white/8 bg-[#0b101d] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-text-primary">
                  {currentSlide.title}
                </p>
                <p className="text-[0.86rem] leading-relaxed text-text-secondary mt-0.5">
                  {currentSlide.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => triggerProfileDownloadModal(primaryDeck.id)}
                className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[0.74rem] text-accent-1 hover:underline whitespace-nowrap"
              >
                <span>Download PDF</span>
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Right: Downloadable Decks + Executive Fact Sheet */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {/* Downloadable PDF Decks */}
            <div className="apple-card rounded-[24px] p-5 sm:p-6">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent-1 mb-4">
                Downloadable PDF decks
              </p>
              <div className="space-y-3">
                {PROFILE_DECKS.map((deck) => (
                  <div
                    key={deck.id}
                    className={`rounded-2xl border p-4 transition-colors ${
                      deck.primary
                        ? "border-accent-1/35 bg-accent-1/[0.07]"
                        : "border-white/10 bg-[#070b14]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-display text-[0.98rem] font-semibold text-text-primary leading-snug">
                        {deck.title}
                      </h3>
                      <span className="shrink-0 rounded-md border border-white/12 bg-white/[0.05] px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-text-secondary">
                        PDF
                      </span>
                    </div>
                    <p className="text-[0.82rem] leading-relaxed text-text-secondary mb-3">
                      {deck.subtitle}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/8">
                      <span className="font-mono text-[0.66rem] text-text-muted">
                        {deck.meta}
                      </span>
                      <button
                        type="button"
                        onClick={() => triggerProfileDownloadModal(deck.id)}
                        className="inline-flex items-center gap-1 font-mono text-[0.72rem] text-accent-1 font-medium hover:underline"
                      >
                        <span>Unlock &amp; Download PDF</span>
                        <ArrowDown className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Studio Fact Sheet */}
            <div className="apple-card rounded-[24px] p-5 sm:p-6 flex-1">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-text-muted mb-4">
                Company fact sheet
              </p>
              <dl className="space-y-3">
                {EXECUTIVE_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col border-b border-white/8 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-text-muted">
                      {fact.label}
                    </dt>
                    <dd className="text-[0.88rem] font-medium text-text-primary mt-0.5">
                      {fact.label === "Markets Served" ? (
                        <MarketFlags includeGermany compact />
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* The Build Decision, Side by Side (from Bizzzup Labs Company Deck) */}
        <div className="apple-card rounded-[26px] sm:rounded-[28px] p-6 sm:p-8 lg:p-10 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent-1 mb-2">
                Why teams choose Bizzzup
              </p>
              <h3
                className="font-display font-bold leading-[1.1] tracking-[-0.025em] text-text-primary"
                style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.35rem)" }}
              >
                The build decision,{" "}
                <span className="gradient-text">side by side.</span>
              </h3>
            </div>
            <p className="font-mono text-[0.72rem] text-text-muted">
              Ask us to put any line in the Bizzzup column in writing.
            </p>
          </div>

          {/* Desktop & Tablet Comparison Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3.5 pr-4 font-mono text-[0.68rem] uppercase tracking-[0.13em] text-text-muted w-[24%]">
                    Dimension
                  </th>
                  <th className="py-3.5 px-4 font-mono text-[0.68rem] uppercase tracking-[0.13em] text-text-muted w-[24%]">
                    Hire in-house
                  </th>
                  <th className="py-3.5 px-4 font-mono text-[0.68rem] uppercase tracking-[0.13em] text-text-muted w-[24%]">
                    Typical agency
                  </th>
                  <th className="py-3.5 pl-5 pr-4 font-mono text-[0.7rem] uppercase tracking-[0.13em] text-accent-1 bg-accent-1/[0.09] rounded-t-xl border-x border-t border-accent-1/30 w-[28%]">
                    Bizzzup AI Labs
                  </th>
                </tr>
              </thead>
              <tbody>
                {BUILD_DECISION_COMPARISON.map((row, idx) => {
                  const isLast = idx === BUILD_DECISION_COMPARISON.length - 1;
                  return (
                    <tr key={row.dimension} className="border-b border-white/8 last:border-b-0">
                      <td className="py-4 pr-4 font-display text-[0.94rem] font-semibold text-text-primary">
                        {row.dimension}
                      </td>
                      <td className="py-4 px-4 text-[0.9rem] text-text-muted">
                        {row.inHouse}
                      </td>
                      <td className="py-4 px-4 text-[0.9rem] text-text-muted">
                        {row.agency}
                      </td>
                      <td
                        className={`py-4 pl-5 pr-4 text-[0.92rem] font-medium text-text-primary bg-accent-1/[0.07] border-x border-accent-1/25 ${
                          isLast ? "rounded-b-xl border-b border-accent-1/30" : ""
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent-2 shrink-0" />
                          <span>{row.bizzzup}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Comparison Cards (zero cramped horizontal scrolling) */}
          <div className="grid grid-cols-1 gap-3.5 md:hidden">
            {BUILD_DECISION_COMPARISON.map((row) => (
              <div
                key={row.dimension}
                className="rounded-2xl border border-white/10 bg-[#080c16] p-4 space-y-2.5"
              >
                <p className="font-display text-[0.96rem] font-semibold text-text-primary">
                  {row.dimension}
                </p>
                <div className="rounded-xl border border-accent-1/30 bg-accent-1/[0.09] px-3.5 py-2.5">
                  <span className="block font-mono text-[0.62rem] uppercase tracking-[0.12em] text-accent-1 mb-0.5">
                    Bizzzup AI Labs
                  </span>
                  <span className="text-[0.9rem] font-medium text-text-primary">
                    {row.bizzzup}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 pt-1 text-[0.8rem]">
                  <div>
                    <span className="block font-mono text-[0.6rem] uppercase tracking-[0.1em] text-text-muted">
                      In-house
                    </span>
                    <span className="text-text-secondary">{row.inHouse}</span>
                  </div>
                  <div>
                    <span className="block font-mono text-[0.6rem] uppercase tracking-[0.1em] text-text-muted">
                      Agency
                    </span>
                    <span className="text-text-secondary">{row.agency}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What Happens After You Say Yes — 10-Day Kickoff Gate */}
        <div className="rounded-[24px] border border-white/10 bg-[#090e1a] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent-1">
              What happens after you say yes
            </p>
            <p className="font-mono text-[0.72rem] text-text-muted">
              Structured 10-day kickoff before full commitment
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {KICKOFF_GATES.map((gate, i) => (
              <div
                key={gate.title}
                className={`rounded-2xl border p-4 sm:p-5 ${
                  i === KICKOFF_GATES.length - 1
                    ? "border-accent-1/35 bg-accent-1/[0.07]"
                    : "border-white/8 bg-[#0c1220]"
                }`}
              >
                <span className="inline-flex rounded-full border border-accent-1/30 bg-accent-1/10 px-2.5 py-0.5 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-accent-1 mb-3">
                  {gate.step}
                </span>
                <h4 className="font-display text-base font-semibold text-text-primary mb-1">
                  {gate.title}
                </h4>
                <p className="text-[0.86rem] leading-relaxed text-text-secondary">
                  {gate.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ProfileDownloadModal />
    </section>
  );
}
