"use client";

import { useState, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Cpu,
  Factory,
  Search,
  ShoppingBag,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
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

interface SectorMeta {
  short: string;
  accent: string;
  icon: LucideIcon;
}

const SECTOR_META: Record<string, SectorMeta> = {
  "AI, SaaS & Technology": {
    short: "AI & Tech",
    accent: "#2997ff",
    icon: Cpu,
  },
  "E-Commerce & Consumer Brands": {
    short: "E-Commerce & D2C",
    accent: "#38bdf8",
    icon: ShoppingBag,
  },
  "Industrial, B2B & Trade": {
    short: "Industrial & B2B",
    accent: "#30d158",
    icon: Factory,
  },
  "Services, Legal & Lifestyle": {
    short: "Services & Lifestyle",
    accent: "#8e7dff",
    icon: Briefcase,
  },
};

function findCaseStudyForClient(clientName: string): CaseStudy | undefined {
  const norm = clientName.toLowerCase();
  return CASE_STUDIES.find((cs) => {
    const target = cs.client.toLowerCase();
    const firstWord = norm.split(/[\s.(]/)[0];
    return (
      target.includes(norm) ||
      norm.includes(target) ||
      (firstWord.length > 3 && target.includes(firstWord))
    );
  });
}

export default function CaseStudies() {
  const [filter, setFilter] = useState<FilterCategory>("All");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [showAllClients, setShowAllClients] = useState(true);
  const [directorySector, setDirectorySector] = useState<string>("All");
  const [directorySearch, setDirectorySearch] = useState("");
  const prefersReduced = useReducedMotion();

  const filteredStudies = useMemo(() => {
    if (filter === "All") return CASE_STUDIES;
    return CASE_STUDIES.filter((c) => c.category === filter);
  }, [filter]);

  const totalDirectoryCount = useMemo(
    () => CLIENT_GROUPS.reduce((sum, g) => sum + g.clients.length, 0),
    [],
  );

  const filteredClientGroups = useMemo(() => {
    const q = directorySearch.trim().toLowerCase();
    return CLIENT_GROUPS.filter(
      (g) => directorySector === "All" || g.sector === directorySector,
    )
      .map((g) => ({
        ...g,
        clients: q
          ? g.clients.filter((c) => c.toLowerCase().includes(q))
          : g.clients,
      }))
      .filter((g) => g.clients.length > 0);
  }, [directorySector, directorySearch]);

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
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.8} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Upgraded Interactive Full Client Ecosystem Directory */}
          <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-gradient-to-b from-[#0d1424]/96 to-[#070b14]/98 p-6 sm:p-8 lg:p-10 shadow-[0_24px_72px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #2997ff, #38bdf8, #30d158, transparent)",
              }}
            />

            {/* Directory Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 pb-6 border-b border-white/10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-accent-1/25 bg-accent-1/10 px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.13em] text-accent-1 mb-3">
                  <Sparkles className="h-3 w-3" strokeWidth={2} />
                  <span>Full Client Ecosystem · {totalDirectoryCount} Named Brands</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-text-primary mb-1.5">
                  Every brand we&apos;ve built with.
                </h3>
                <p className="text-[0.92rem] text-text-secondary">
                  Filter by sector or search by name. Highlighted brands open their full case study directly.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {/* Search box */}
                <div className="relative flex-1 sm:flex-none sm:w-[230px]">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
                    strokeWidth={1.8}
                  />
                  <input
                    type="text"
                    value={directorySearch}
                    onChange={(e) => setDirectorySearch(e.target.value)}
                    placeholder="Filter brands..."
                    aria-label="Filter client directory"
                    className="w-full rounded-full border border-white/12 bg-[#060911] pl-9 pr-8 py-2 text-[16px] sm:text-[0.82rem] text-text-primary placeholder:text-text-muted outline-none transition-colors focus:border-accent-1"
                  />
                  {directorySearch && (
                    <button
                      type="button"
                      onClick={() => setDirectorySearch("")}
                      aria-label="Clear filter"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllClients((prev) => !prev)}
                  aria-expanded={showAllClients}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-mono text-[0.72rem] text-text-secondary hover:text-text-primary hover:border-white/25 transition-colors whitespace-nowrap"
                >
                  <span>{showAllClients ? "Collapse" : "Expand"}</span>
                  {showAllClients ? (
                    <ChevronUp className="h-3.5 w-3.5" strokeWidth={2} />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" strokeWidth={2} />
                  )}
                </button>
              </div>
            </div>

            {showAllClients && (
              <>
                {/* Sector Filter Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
                  <button
                    type="button"
                    onClick={() => setDirectorySector("All")}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[0.72rem] transition-all border ${
                      directorySector === "All"
                        ? "bg-white text-[#03050a] border-white"
                        : "bg-[#080d18] border-white/10 text-text-secondary hover:border-white/25 hover:text-text-primary"
                    }`}
                  >
                    <span>All Sectors</span>
                    <span className="opacity-70">({totalDirectoryCount})</span>
                  </button>

                  {CLIENT_GROUPS.map((group) => {
                    const meta = SECTOR_META[group.sector];
                    const Icon = meta?.icon ?? Briefcase;
                    const active = directorySector === group.sector;
                    return (
                      <button
                        key={group.sector}
                        type="button"
                        onClick={() => setDirectorySector(group.sector)}
                        className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[0.72rem] transition-all border ${
                          active
                            ? "bg-accent-1/18 border-accent-1/55 text-text-primary"
                            : "bg-[#080d18] border-white/10 text-text-secondary hover:border-white/25 hover:text-text-primary"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                        <span>{meta?.short ?? group.sector}</span>
                        <span className="opacity-65">({group.clients.length})</span>
                      </button>
                    );
                  })}
                </div>

                {/* Sector Bento Cards with Interactive Brand Pills */}
                {filteredClientGroups.length > 0 ? (
                  <div
                    className={`grid grid-cols-1 ${
                      filteredClientGroups.length === 1
                        ? "md:grid-cols-1"
                        : "md:grid-cols-2"
                    } gap-4 sm:gap-5`}
                  >
                    {filteredClientGroups.map((group) => {
                      const meta = SECTOR_META[group.sector] ?? {
                        short: group.sector,
                        accent: "#2997ff",
                        icon: Briefcase,
                      };
                      const Icon = meta.icon;

                      return (
                        <div
                          key={group.sector}
                          className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#090e1b]/92 p-5 sm:p-6 transition-colors hover:border-white/20"
                        >
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-75"
                            style={{
                              background: `linear-gradient(90deg, transparent, ${meta.accent}, transparent)`,
                            }}
                          />

                          <div className="flex items-center justify-between gap-3 mb-4 pb-3.5 border-b border-white/8">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                                style={{
                                  backgroundColor: `${meta.accent}18`,
                                  borderColor: `${meta.accent}40`,
                                  color: meta.accent,
                                }}
                              >
                                <Icon className="h-4 w-4" strokeWidth={1.85} />
                              </span>
                              <div className="min-w-0">
                                <h4 className="font-display text-[0.98rem] font-semibold text-text-primary truncate">
                                  {group.sector}
                                </h4>
                                <p className="font-mono text-[0.65rem] text-text-muted">
                                  {group.clients.length} {group.clients.length === 1 ? "client" : "clients"}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {group.clients.map((client) => {
                              const linkedStudy = findCaseStudyForClient(client);
                              if (linkedStudy) {
                                return (
                                  <button
                                    key={client}
                                    type="button"
                                    onClick={() => setSelectedStudy(linkedStudy)}
                                    title={`View ${client} case study`}
                                    className="group/chip inline-flex items-center gap-1.5 rounded-full border border-accent-1/30 bg-accent-1/[0.08] px-3 py-1.5 text-[0.83rem] font-medium text-text-primary transition-all hover:border-accent-1/70 hover:bg-accent-1/18 hover:-translate-y-0.5"
                                  >
                                    <span
                                      className="h-1.5 w-1.5 rounded-full shrink-0"
                                      style={{ backgroundColor: meta.accent }}
                                    />
                                    <span>{client}</span>
                                    <ArrowUpRight
                                      className="h-3.5 w-3.5 text-accent-1 transition-transform duration-150 group-hover/chip:translate-x-0.5 group-hover/chip:-translate-y-0.5"
                                      strokeWidth={2}
                                    />
                                  </button>
                                );
                              }
                              return (
                                <span
                                  key={client}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.83rem] text-text-secondary transition-colors hover:border-white/22 hover:text-text-primary"
                                >
                                  <span className="h-1 w-1 rounded-full bg-white/35 shrink-0" />
                                  <span>{client}</span>
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="py-8 text-center font-mono text-sm text-text-muted">
                    No matching brands found for &ldquo;{directorySearch}&rdquo;.
                  </p>
                )}

                <div className="mt-5 pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.68rem] text-text-muted">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-accent-1">
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                      Highlighted pills
                    </span>
                    <span>open full project case studies</span>
                  </span>
                  <span>2021–2027 Verified Client Roster</span>
                </div>
              </>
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
