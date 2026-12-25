"use client";

import { useState, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CASE_STUDIES,
  CLIENT_GROUPS,
  type CaseStudy,
} from "@/data/bizzzupData";
import CaseStudyDetailModal from "@/components/ui/CaseStudyDetailModal";
import { EXPO_OUT } from "@/lib/animations";

const CATEGORIES = [
  "All",
  "AI & Automation",
  "UX & Product",
  "E-Commerce & Web",
  "Branding & Strategy",
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

export default function CaseStudies() {
  const [filter, setFilter] = useState<FilterCategory>("All");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [showAllClients, setShowAllClients] = useState(true);
  const prefersReduced = useReducedMotion();

  const filteredStudies = useMemo(() => {
    if (filter === "All") return CASE_STUDIES;
    return CASE_STUDIES.filter((c) => c.category === filter);
  }, [filter]);

  return (
    <>
      <section
        id="case-studies"
        className="relative bg-bg-surface py-16 sm:py-22 lg:py-28 overflow-hidden"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="block h-px w-6 bg-accent-1" />
                <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
                  Client work
                </span>
              </div>
              <h2
                className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary mb-3"
                style={{ fontSize: "clamp(2rem, 4.4vw, 3.4rem)" }}
              >
                Hands-on delivery for{" "}
                <span className="gradient-text">35+ brands since 2021.</span>
              </h2>
              <p className="text-[1rem] sm:text-[1.04rem] leading-relaxed text-text-secondary">
                A selection of engagements across product UX, AI engineering, web and brand. Each summary describes the work we delivered, in the order it happened.
              </p>
            </div>

            <p className="font-mono text-[0.74rem] text-text-muted shrink-0">
              Showing {filteredStudies.length} of {CASE_STUDIES.length} engagements
            </p>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-[0.82rem] font-medium whitespace-nowrap transition-all duration-200 border ${
                    active
                      ? "bg-white text-[#03050a] border-white shadow-[0_4px_16px_rgba(255,255,255,0.16)]"
                      : "bg-[#0d1322] border-white/10 text-text-secondary hover:border-white/25 hover:text-text-primary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Case Study Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14 sm:mb-16">
            {filteredStudies.map((study, idx) => (
              <motion.article
                key={study.id}
                role="button"
                tabIndex={0}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
                transition={{ duration: 0.32, delay: Math.min(idx * 0.03, 0.15), ease: EXPO_OUT }}
                onClick={() => setSelectedStudy(study)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedStudy(study);
                  }
                }}
                className="apple-card apple-card-hover group cursor-pointer rounded-[24px] p-6 sm:p-7 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="rounded-full bg-accent-1/12 border border-accent-1/25 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-accent-1">
                      {study.category}
                    </span>
                    <span className="font-mono text-[0.7rem] text-text-muted">
                      {study.year}
                    </span>
                  </div>

                  <p className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.08em] text-accent-2 mb-1.5">
                    {study.client} · {study.impact}
                  </p>

                  <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-text-primary mb-2.5 group-hover:text-accent-1 transition-colors">
                    {study.title}
                  </h3>

                  <p className="text-[0.92rem] leading-[1.66] text-text-secondary line-clamp-3 mb-5">
                    {study.summary}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {study.deliverables.slice(0, 3).map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[0.66rem] text-text-muted"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-white/8 flex items-center justify-between text-[0.8rem] font-mono text-text-secondary group-hover:text-accent-1 transition-colors">
                    <span>Read case study</span>
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Selected Clients Roster Wall */}
          <div className="rounded-[26px] border border-white/10 bg-gradient-to-b from-[#0d1322]/95 to-[#080c16]/98 p-6 sm:p-9 lg:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-7 pb-5 border-b border-white/10">
              <div>
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent-1 mb-1">
                  Full client directory
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
                  Every brand we&apos;ve worked with
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAllClients((prev) => !prev)}
                aria-expanded={showAllClients}
                className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-mono text-[0.72rem] text-text-secondary hover:text-text-primary hover:border-white/25 transition-colors"
              >
                {showAllClients ? "Collapse Directory" : "Expand Directory"}
              </button>
            </div>

            {showAllClients && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
                {CLIENT_GROUPS.map((group) => (
                  <div key={group.sector}>
                    <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-white/8">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-accent-1/90">
                        {group.sector}
                      </p>
                      <span className="font-mono text-[0.65rem] text-text-muted">
                        {group.clients.length}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {group.clients.map((client) => (
                        <li
                          key={client}
                          className="flex items-center gap-2 text-[0.91rem] text-text-primary/90"
                        >
                          <span className="h-1 w-1 rounded-full bg-accent-1/80 shrink-0" />
                          <span>{client}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <CaseStudyDetailModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />
    </>
  );
}
