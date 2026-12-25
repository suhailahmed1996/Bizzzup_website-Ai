"use client";

import { ArrowDown, Download, FileText } from "lucide-react";
import { PROFILE_DECKS, KICKOFF_GATES } from "@/data/companyProfile";
import ProfileDownloadModal, {
  triggerProfileDownloadModal,
} from "@/components/ui/ProfileDownloadModal";

export default function CompanyProfile() {
  const primaryDeck = PROFILE_DECKS[0];

  return (
    <section
      id="company-profile"
      aria-labelledby="company-profile-heading"
      className="relative bg-bg-deep py-16 sm:py-22 lg:py-26 overflow-hidden"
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
        {/* Header + Primary Download Action */}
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
              Complete a quick form to unlock and download our official 2027
              company profile decks for your leadership team.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => triggerProfileDownloadModal(primaryDeck.id)}
              className="inline-flex items-center justify-center gap-2 rounded-full tech-btn-primary px-6 py-3.5 text-[0.9rem] font-medium text-white whitespace-nowrap transition-all active:scale-[0.98]"
            >
              <Download className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span>Download 2027 Company Profile (PDF)</span>
            </button>
          </div>
        </div>

        {/* Downloadable PDF Decks — Crisp 2-Column Executive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 mb-8">
          {PROFILE_DECKS.map((deck) => (
            <div
              key={deck.id}
              className={`apple-card apple-card-hover relative overflow-hidden rounded-[26px] p-6 sm:p-8 flex flex-col justify-between ${
                deck.primary
                  ? "border-accent-1/40 bg-gradient-to-b from-[#111e38]/95 to-[#090f1d]/98"
                  : ""
              }`}
            >
              {deck.primary && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #2997ff, #38bdf8, transparent)",
                  }}
                />
              )}

              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      deck.primary
                        ? "border-accent-1/40 bg-accent-1/16 text-accent-1"
                        : "border-white/12 bg-white/[0.04] text-text-secondary"
                    }`}
                  >
                    <FileText className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-text-secondary">
                    {deck.meta}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-text-primary mb-2.5">
                  {deck.title}
                </h3>

                <p className="text-[0.95rem] leading-relaxed text-text-secondary mb-7">
                  {deck.subtitle}
                </p>
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[0.72rem] text-text-muted">
                  Instant PDF after quick form
                </span>
                <button
                  type="button"
                  onClick={() => triggerProfileDownloadModal(deck.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.84rem] font-medium transition-all ${
                    deck.primary
                      ? "tech-btn-primary text-white"
                      : "border border-white/15 bg-white/[0.05] text-text-primary hover:border-white/30 hover:bg-white/[0.1]"
                  }`}
                >
                  <span>Unlock &amp; Download PDF</span>
                  <ArrowDown className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              </div>
            </div>
          ))}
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
