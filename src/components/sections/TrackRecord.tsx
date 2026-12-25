"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TRACK_RECORD } from "@/data/bizzzupData";
import { EXPO_OUT } from "@/lib/animations";

const INDUSTRY_EXPERIENCE = [
  {
    code: "01",
    name: "Healthcare",
    work: "AI voice consultations, scheduling and prescriptions for Cogniverse. A multi-branch operations platform for Priya Natural Care.",
  },
  {
    code: "02",
    name: "Edtech",
    work: "Gradebook UX for Digival. Engagement and training work for Heydu and Evam Sideways.",
  },
  {
    code: "03",
    name: "E-commerce & D2C",
    work: "The MERIDIAN marketplace in Saudi Arabia. Brand and storefront work for Vaanature, Woooys.in and consumer food brands.",
  },
  {
    code: "04",
    name: "Manufacturing & B2B",
    work: "Web, SEO and brand programmes for SLM Containers and Multi Techtools. Vendor UX and custom ML for VSOLV.",
  },
];

export default function TrackRecord() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="track-record"
      className="relative bg-bg-deep py-16 sm:py-22 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 tech-dot-bg opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="block h-px w-6 bg-accent-1" />
              <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
                Track record · 2021–Present
              </span>
            </div>
            <h2
              className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary"
              style={{ fontSize: "clamp(2rem, 4.4vw, 3.4rem)" }}
            >
              We earned our AI work{" "}
              <span className="gradient-text">one project at a time.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 self-end text-[1rem] sm:text-[1.04rem] leading-relaxed text-text-secondary">
            We started with websites, brands and product UX for working
            businesses. Each engagement taught us how our clients actually
            operate, which is why the AI systems we build today get adopted
            rather than abandoned.
          </p>
        </div>

        {/* Chronological Engineering Timeline — spans cleanly on tablet (no orphan 5th card) */}
        <ol className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12 sm:mb-14">
          {TRACK_RECORD.map((m, i) => {
            const isCurrent = i === TRACK_RECORD.length - 1;
            return (
              <motion.li
                key={m.period}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
                transition={{ duration: 0.32, delay: i * 0.04, ease: EXPO_OUT }}
                className={`apple-card apple-card-hover rounded-[22px] p-6 flex flex-col ${
                  isCurrent
                    ? "md:col-span-2 lg:col-span-1 border-accent-1/45 bg-gradient-to-b from-[#111d36]/95 to-[#0a101d]/98 shadow-[0_20px_56px_rgba(41,151,255,0.14)]"
                    : ""
                }`}
              >
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-px"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, #2997ff, #38bdf8, transparent)",
                    }}
                  />
                )}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`font-display text-2xl font-bold tracking-tight ${
                      isCurrent ? "text-accent-1" : "text-text-primary"
                    }`}
                  >
                    {m.period}
                  </span>
                  <span className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-[1.02rem] font-semibold text-text-primary mb-2">
                  {m.title}
                </h3>
                <p className="text-[0.89rem] leading-[1.64] text-text-secondary mb-5">
                  {m.summary}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-3 border-t border-white/8">
                  {m.tags.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[0.64rem] ${
                        isCurrent
                          ? "border-accent-1/30 bg-accent-1/10 text-accent-1"
                          : "border-white/10 bg-white/[0.03] text-text-muted"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.li>
            );
          })}
        </ol>

        {/* Industry Domain Matrix */}
        <div className="relative rounded-[26px] border border-white/10 bg-gradient-to-b from-[#0d1322]/95 to-[#080c16]/98 p-6 sm:p-8 lg:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7 pb-5 border-b border-white/8">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent-1">
              Hands-on industry experience
            </p>
            <p className="font-mono text-[0.72rem] text-text-muted">
              4 vertical domains · Production software &amp; UX
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {INDUSTRY_EXPERIENCE.map((ind) => (
              <div
                key={ind.name}
                className="flex flex-col border-t border-white/10 pt-4 sm:border-t-0 sm:pt-0"
              >
                <span className="font-mono text-[0.68rem] tracking-[0.14em] text-accent-1/85 mb-2">
                  {ind.code}
                </span>
                <h3 className="font-display text-lg font-semibold text-text-primary mb-2">
                  {ind.name}
                </h3>
                <p className="text-[0.9rem] leading-[1.64] text-text-secondary">
                  {ind.work}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
