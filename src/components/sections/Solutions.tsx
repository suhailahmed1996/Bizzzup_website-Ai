"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EXPO_OUT } from "@/lib/animations";

interface Pillar {
  number: string;
  tag: string;
  title: string;
  description: string;
  proof: string;
  capabilities: string[];
  accent: string;
  span?: string;
}

const PILLARS: Pillar[] = [
  {
    number: "01",
    tag: "AI engineering",
    title: "AI agents and automation",
    description:
      "Agents that carry out research, support, sales and operations work, built with Google ADK, CrewAI and MCP and connected to the tools your team already uses.",
    proof: "Built in: MediConsult, Legal Assistant",
    capabilities: ["Research agents", "Support automation", "Lead generation", "MCP integrations"],
    accent: "#2997ff",
    span: "lg:col-span-7",
  },
  {
    number: "02",
    tag: "Voice & retrieval",
    title: "Voice AI and RAG platforms",
    description:
      "Voice assistants and document intelligence grounded in your own data, from patient consultations to legal research.",
    proof: "Built in: MediConsult, MediScribe",
    capabilities: ["Voice consultations", "Speech to notes", "Document search", "Cited answers"],
    accent: "#30d158",
    span: "lg:col-span-5",
  },
  {
    number: "03",
    tag: "Product engineering",
    title: "AI-ready MVPs and business software",
    description:
      "Web and mobile products, POS, CRM, inventory and marketplaces, built around how your business actually runs.",
    proof: "Built in: Priya Natural Care platform, MERIDIAN",
    capabilities: ["45-day MVPs", "POS & CRM", "Marketplaces", "Cloud deployment"],
    accent: "#8e7dff",
    span: "lg:col-span-5",
  },
  {
    number: "04",
    tag: "Design",
    title: "Product UX, brand and packaging",
    description:
      "User research, heuristic audits, interface design, brand identity and packaging. This is where our practice began in 2021.",
    proof: "For: VSOLV, Digival, Dropp, Siam Computing",
    capabilities: ["UX consulting", "Heuristic evaluation", "Brand identity", "Packaging"],
    accent: "#38bdf8",
    span: "lg:col-span-7",
  },
  {
    number: "05",
    tag: "Growth",
    title: "E-commerce and digital growth",
    description:
      "Storefronts, conversion work and search visibility across Google and AI answer engines, measured against revenue, not traffic.",
    proof: "For: SLM Containers, Multi Techtools, Vaanature",
    capabilities: ["E-commerce builds", "Conversion", "SEO, AEO & GEO", "Paid search"],
    accent: "#2997ff",
    span: "lg:col-span-6",
  },
  {
    number: "06",
    tag: "Operations",
    title: "Integrations and business readiness",
    description:
      "CRM and WhatsApp journeys, API integrations and workflow automation, plus brand protection such as trademark registration.",
    proof: "For: Multi Techtools, Priya Natural Care",
    capabilities: ["API & CRM sync", "WhatsApp journeys", "Workflow automation", "Trademark support"],
    accent: "#30d158",
    span: "lg:col-span-6",
  },
];

const DELIVERY_STEPS = [
  { day: "Days 1–5", title: "Discovery", copy: "Business analysis, workflows and requirements." },
  { day: "Days 6–10", title: "Strategy", copy: "Solution architecture and a fixed-scope roadmap." },
  { day: "Days 11–18", title: "UX & prototype", copy: "User flows, interface design and validation." },
  { day: "Days 19–35", title: "Engineering", copy: "Development, integrations and AI, with a demo every Friday." },
  { day: "Days 36–40", title: "Testing", copy: "QA, security and end-to-end workflow testing." },
  { day: "Days 41–45", title: "Launch", copy: "Deployment, training and handover of code and IP." },
];

export default function Solutions() {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"capabilities" | "framework">("capabilities");

  return (
    <section
      id="solutions"
      className="relative bg-bg-deep py-16 sm:py-22 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{ background: "var(--gradient-mesh)" }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 mb-11 sm:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="block h-px w-6 bg-accent-1" />
              <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
                Capabilities
              </span>
            </div>
            <h2
              className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary mb-4"
              style={{ fontSize: "clamp(2rem, 4.4vw, 3.4rem)" }}
            >
              One team from strategy{" "}
              <span className="gradient-text">to production.</span>
            </h2>
            <p className="text-[1rem] sm:text-[1.05rem] leading-relaxed text-text-secondary">
              No handoffs between a strategy firm, a design agency and a dev
              shop. The people who research your problem also design and build
              the solution, and stay accountable for the outcome.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Capabilities view"
            className="inline-flex self-start lg:self-auto rounded-full border border-white/12 bg-[#0c111d] p-1"
          >
            {(
              [
                { id: "capabilities", label: "What we do" },
                { id: "framework", label: "How we deliver" },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-4 py-2 text-[0.82rem] font-medium whitespace-nowrap transition-all duration-200 ${
                    selected
                      ? "tech-btn-primary text-white"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === "capabilities" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.number}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
                transition={{ duration: 0.32, delay: i * 0.04, ease: EXPO_OUT }}
                className={`apple-card apple-card-hover relative flex flex-col justify-between rounded-[26px] p-6 sm:p-8 ${pillar.span ?? "lg:col-span-6"}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px opacity-75"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${pillar.accent}, transparent)`,
                  }}
                />
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span
                      className="inline-flex items-center rounded-full border px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em]"
                      style={{
                        color: pillar.accent,
                        borderColor: `color-mix(in srgb, ${pillar.accent} 32%, transparent)`,
                        background: `color-mix(in srgb, ${pillar.accent} 10%, transparent)`,
                      }}
                    >
                      {pillar.tag}
                    </span>
                    <span className="font-mono text-xs text-text-muted">{pillar.number}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-text-primary mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-[0.95rem] sm:text-[0.98rem] leading-[1.68] text-text-secondary mb-4">
                    {pillar.description}
                  </p>
                  <p className="font-mono text-[0.74rem] text-text-primary/85 mb-6">
                    {pillar.proof}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/8">
                  {pillar.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[0.7rem] text-text-secondary"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === "framework" && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {DELIVERY_STEPS.map((step, i) => (
                <motion.div
                  key={step.day}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.05, ease: EXPO_OUT }}
                  className="apple-card rounded-[26px] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex items-center rounded-full bg-accent-1/14 border border-accent-1/30 px-3 py-1 font-mono text-[0.7rem] text-accent-1 mb-5">
                      {step.day}
                    </span>
                    <h3 className="font-display text-xl font-bold text-text-primary mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-[0.95rem] leading-relaxed text-text-secondary">
                      {step.copy}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/8 font-mono text-[0.7rem] text-text-muted">
                    Phase {String(i + 1).padStart(2, "0")} of 06
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="mt-6 text-[0.86rem] text-text-muted">
              Larger enterprise platforms may continue beyond the first 45 days in phased releases.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
