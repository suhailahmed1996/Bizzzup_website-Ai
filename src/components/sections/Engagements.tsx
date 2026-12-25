"use client";

import { ENGAGEMENT_MODELS } from "@/data/bizzzupData";
import { EXPO_OUT } from "@/lib/animations";
import { DISCOVERY_CALL_URL } from "@/lib/links";
import { motion, useReducedMotion } from "framer-motion";

const GUARANTEES = [
  "Fixed price agreed upfront. No hourly billing.",
  "A working demo every Friday. No black box.",
  "You own the code, designs, accounts and IP.",
  "No lock-in. Leave with everything documented.",
];

export default function Engagements() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="engagements"
      className="relative bg-bg-surface py-16 sm:py-22 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="block h-px w-6 bg-accent-1" />
            <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
              Engagement models
            </span>
            <span className="block h-px w-6 bg-accent-1" />
          </div>
          <h2
            className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary mb-4"
            style={{ fontSize: "clamp(2rem, 4.4vw, 3.4rem)" }}
          >
            Fixed scope. Weekly demos.{" "}
            <span className="gradient-text">No surprises.</span>
          </h2>
          <p className="text-[1rem] sm:text-[1.04rem] leading-relaxed text-text-secondary">
            Every engagement starts with a 45-minute 1-on-1 discovery call and a two-page proposal. Fixed scope, fixed price, and a working demo every Friday.
          </p>
        </div>

        {/* Clean stacked layout on mobile/tablet so 3 pricing cards never squeeze on 768px */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 max-w-xl mx-auto lg:max-w-none mb-10">
          {ENGAGEMENT_MODELS.map((model, i) => (
            <motion.div
              key={model.name}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
              transition={{ duration: 0.35, delay: i * 0.05, ease: EXPO_OUT }}
              className={`relative rounded-[26px] sm:rounded-[28px] p-7 sm:p-8 xl:p-9 flex flex-col justify-between transition-all duration-300 ${
                model.featured
                  ? "bg-gradient-to-b from-[#132342] to-[#0a111f] border border-accent-1/50 shadow-[0_24px_72px_rgba(41,151,255,0.2),inset_0_1px_0_rgba(255,255,255,0.16)]"
                  : "apple-card apple-card-hover"
              }`}
            >
              {model.featured && (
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
                <div className="flex items-center justify-between gap-2 mb-5">
                  <h3 className="font-display text-xl font-bold text-text-primary">
                    {model.name}
                  </h3>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.12em] whitespace-nowrap ${
                      model.featured
                        ? "bg-[#0071e3] text-white"
                        : "border border-white/12 bg-white/[0.05] text-text-secondary"
                    }`}
                  >
                    {model.badge}
                  </span>
                </div>

                <div className="mb-4">
                  <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
                    {model.price}
                  </p>
                  <p className="font-mono text-xs text-text-muted mt-1">
                    {model.altPrice}
                  </p>
                </div>

                <p className="text-[0.95rem] leading-relaxed text-text-secondary mb-6">
                  {model.description}
                </p>

                <ul className="space-y-3 mb-8 pt-5 border-t border-white/10">
                  {model.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[0.92rem] text-text-primary/90"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="mt-1 shrink-0 text-accent-2"
                        aria-hidden="true"
                      >
                        <path
                          d="M3.5 8.5L6.5 11.5L12.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={DISCOVERY_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.9rem] font-medium transition-all ${
                  model.featured
                    ? "tech-btn-primary text-white"
                    : "border border-white/15 bg-white/[0.04] text-text-primary hover:border-white/30 hover:bg-white/[0.08]"
                }`}
              >
                <span>Book call for {model.name}</span>
                <span aria-hidden="true">&#8599;</span>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom Guarantee Strip */}
        <div className="rounded-2xl border border-white/10 bg-[#0b101d] px-6 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GUARANTEES.map((g) => (
            <div key={g} className="flex items-start gap-2.5 text-[0.84rem] text-text-secondary">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-1 shrink-0" />
              <span>{g}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
