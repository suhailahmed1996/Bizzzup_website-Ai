"use client";

import { useState, type KeyboardEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  ArrowUpRight,
  ChevronRight,
  Globe,
  Layers,
  Lock,
  Maximize2,
  Scale,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Store,
  Subtitles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { PROJECTS, type ProjectDetails } from "@/data/bizzzupData";
import ProjectDetailModal from "@/components/ui/ProjectDetailModal";
import { EXPO_OUT } from "@/lib/animations";

interface ProductTheme {
  accent: string;
  glow: string;
  badgeBg: string;
  badgeBorder: string;
  Icon: LucideIcon;
  shortName: string;
}

const PRODUCT_THEMES: Record<string, ProductTheme> = {
  meridian: {
    accent: "#2997ff",
    glow: "rgba(41, 151, 255, 0.16)",
    badgeBg: "rgba(41, 151, 255, 0.12)",
    badgeBorder: "rgba(41, 151, 255, 0.32)",
    Icon: ShoppingBag,
    shortName: "MERIDIAN",
  },
  "doctor-ai": {
    accent: "#30d158",
    glow: "rgba(48, 209, 88, 0.14)",
    badgeBg: "rgba(48, 209, 88, 0.12)",
    badgeBorder: "rgba(48, 209, 88, 0.3)",
    Icon: Stethoscope,
    shortName: "MediConsult",
  },
  "optima-flow": {
    accent: "#8e7dff",
    glow: "rgba(142, 125, 255, 0.16)",
    badgeBg: "rgba(142, 125, 255, 0.14)",
    badgeBorder: "rgba(142, 125, 255, 0.34)",
    Icon: Workflow,
    shortName: "Optima-Flow",
  },
  saloon: {
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.15)",
    badgeBg: "rgba(56, 189, 248, 0.12)",
    badgeBorder: "rgba(56, 189, 248, 0.32)",
    Icon: Store,
    shortName: "Salon Suite",
  },
  "lawyer-ai": {
    accent: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.15)",
    badgeBg: "rgba(167, 139, 250, 0.14)",
    badgeBorder: "rgba(167, 139, 250, 0.34)",
    Icon: Scale,
    shortName: "Lawyer AI",
  },
  "caption-cc": {
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.15)",
    badgeBg: "rgba(56, 189, 248, 0.12)",
    badgeBorder: "rgba(56, 189, 248, 0.32)",
    Icon: Subtitles,
    shortName: "Caption CC",
  },
  designt: {
    accent: "#2997ff",
    glow: "rgba(41, 151, 255, 0.16)",
    badgeBg: "rgba(41, 151, 255, 0.12)",
    badgeBorder: "rgba(41, 151, 255, 0.32)",
    Icon: Sparkles,
    shortName: "DesignT",
  },
};

const DEFAULT_THEME: ProductTheme = {
  accent: "#2997ff",
  glow: "rgba(41, 151, 255, 0.15)",
  badgeBg: "rgba(41, 151, 255, 0.12)",
  badgeBorder: "rgba(41, 151, 255, 0.32)",
  Icon: Layers,
  shortName: "Product",
};

function getDisplayHost(project: ProjectDetails): string {
  if (project.liveUrl) {
    try {
      return new URL(project.liveUrl).host;
    } catch {
      return project.slug;
    }
  }
  return `${project.slug} · production`;
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [screenView, setScreenView] = useState<0 | 1>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectDetails | null>(
    null,
  );
  const prefersReduced = useReducedMotion() ?? false;

  const activeProject = PROJECTS[activeIndex];
  const theme = PRODUCT_THEMES[activeProject.slug] ?? DEFAULT_THEME;
  const currentImage =
    screenView === 0 ? activeProject.image : activeProject.image2;
  const currentLabel =
    screenView === 0 ? activeProject.imageLabel : activeProject.image2Label;
  const screens = [
    { idx: 0 as const, src: activeProject.image, label: activeProject.imageLabel },
    { idx: 1 as const, src: activeProject.image2, label: activeProject.image2Label },
  ];

  const selectProject = (idx: number) => {
    setActiveIndex(idx);
    setScreenView(0);
  };

  const stepProject = (delta: number) => {
    selectProject((activeIndex + delta + PROJECTS.length) % PROJECTS.length);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      stepProject(1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      stepProject(-1);
    }
  };

  return (
    <>
      <section
        id="projects"
        className="relative bg-bg-deep py-16 sm:py-22 lg:py-28 overflow-hidden"
      >
        {/* Subtle blueprint dot grid + dynamic domain-tinted ambient aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tech-dot-bg opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(ellipse 58% 48% at 72% 24%, ${theme.glow} 0%, transparent 68%)`,
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9 lg:mb-11">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="block h-px w-6 bg-accent-1" />
                <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
                  Products in production
                </span>
              </div>
              <h2
                className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary mb-3"
                style={{ fontSize: "clamp(2rem, 4.4vw, 3.4rem)" }}
              >
                Software our clients{" "}
                <span className="gradient-text">run on every day.</span>
              </h2>
              <p className="text-[1rem] sm:text-[1.05rem] leading-relaxed text-text-secondary">
                Platforms built for healthcare, retail operations and commerce
                clients, alongside products we have designed and launched
                ourselves.
              </p>
            </div>

            {/* Header Stepper + Index Counter */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0b101c] px-3.5 py-2 font-mono text-[0.74rem] tabular-nums">
                <span className="font-semibold text-text-primary">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-white/25">/</span>
                <span className="text-text-muted">
                  {String(PROJECTS.length).padStart(2, "0")}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous product"
                  onClick={() => stepProject(-1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#0c111d] text-text-secondary transition-all hover:border-white/30 hover:bg-white/[0.06] hover:text-text-primary"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.9} />
                </button>
                <button
                  type="button"
                  aria-label="Next product"
                  onClick={() => stepProject(1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#0c111d] text-text-secondary transition-all hover:border-white/30 hover:bg-white/[0.06] hover:text-text-primary"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile / Tablet Compact Product Dock (< lg) */}
          <div className="lg:hidden mb-6">
            <div
              role="tablist"
              aria-label="Featured products"
              onKeyDown={handleTabKeyDown}
              className="flex items-stretch gap-2.5 overflow-x-auto pb-2 no-scrollbar snap-x snap-mandatory"
            >
              {PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex;
                const itemTheme = PRODUCT_THEMES[project.slug] ?? DEFAULT_THEME;
                const Icon = itemTheme.Icon;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectProject(idx)}
                    className={`group shrink-0 snap-start rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-200 ${
                      isActive
                        ? "border-white/25 bg-[#121a2d] shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                        : "border-white/8 bg-[#0b101c]/90 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="flex h-5 w-5 items-center justify-center rounded-md"
                        style={{
                          background: isActive
                            ? itemTheme.badgeBg
                            : "rgba(255,255,255,0.05)",
                          color: isActive ? itemTheme.accent : "#a1a8b8",
                        }}
                      >
                        <Icon className="h-3 w-3" strokeWidth={2} />
                      </span>
                      <span className="font-mono text-[0.64rem] tabular-nums text-text-muted">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {project.liveUrl && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent-2" />
                      )}
                    </div>
                    <p
                      className={`text-[0.82rem] font-semibold whitespace-nowrap ${
                        isActive ? "text-text-primary" : "text-text-secondary"
                      }`}
                    >
                      {itemTheme.shortName}
                    </p>
                    <p className="font-mono text-[0.64rem] text-text-muted whitespace-nowrap">
                      {project.category}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Flagship Dual-Column Studio Cockpit */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Desktop Left Rail: All 7 Production Platforms Visible Simultaneously */}
            <aside className="hidden lg:flex lg:col-span-4 flex-col justify-between rounded-[26px] border border-white/10 bg-gradient-to-b from-[#0e1424]/95 to-[#080c16]/98 p-3.5 shadow-[0_24px_64px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div>
                <div className="flex items-center justify-between px-3 pt-1.5 pb-3 mb-2 border-b border-white/[0.07]">
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-text-muted">
                    Shipped Systems ({PROJECTS.length})
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] text-accent-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                    Production
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Featured products"
                  aria-orientation="vertical"
                  onKeyDown={handleTabKeyDown}
                  className="space-y-1.5"
                >
                  {PROJECTS.map((project, idx) => {
                    const isActive = idx === activeIndex;
                    const itemTheme =
                      PRODUCT_THEMES[project.slug] ?? DEFAULT_THEME;
                    const Icon = itemTheme.Icon;

                    return (
                      <button
                        key={project.slug}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => selectProject(idx)}
                        className={`group relative w-full rounded-2xl px-3.5 py-3 text-left transition-all duration-200 border ${
                          isActive
                            ? "border-white/16 bg-[#141d31] shadow-[0_12px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]"
                            : "border-transparent bg-transparent hover:border-white/[0.08] hover:bg-white/[0.03]"
                        }`}
                      >
                        {/* Active left luminous bar */}
                        {isActive && (
                          <motion.span
                            layoutId={
                              prefersReduced ? undefined : "active-product-bar"
                            }
                            transition={{ duration: 0.28, ease: EXPO_OUT }}
                            className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
                            style={{ backgroundColor: itemTheme.accent }}
                          />
                        )}

                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors"
                            style={{
                              background: isActive
                                ? itemTheme.badgeBg
                                : "rgba(255,255,255,0.03)",
                              borderColor: isActive
                                ? itemTheme.badgeBorder
                                : "rgba(255,255,255,0.08)",
                              color: isActive ? itemTheme.accent : "#8c95a8",
                            }}
                          >
                            <Icon className="h-4 w-4" strokeWidth={1.9} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`font-display text-[0.92rem] font-semibold tracking-tight truncate transition-colors ${
                                  isActive
                                    ? "text-text-primary"
                                    : "text-text-secondary group-hover:text-text-primary"
                                }`}
                              >
                                {project.name}
                              </span>
                              <span className="font-mono text-[0.64rem] tabular-nums text-text-muted shrink-0">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                            </div>

                            <div className="mt-0.5 flex items-center justify-between gap-2">
                              <span className="font-mono text-[0.67rem] text-text-muted truncate">
                                {project.category}
                                {project.client ? ` · ${project.client}` : ""}
                              </span>
                              {project.liveUrl ? (
                                <span className="inline-flex items-center gap-1 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-accent-2 shrink-0">
                                  <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                                  Live
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-text-muted shrink-0">
                                  <span className="h-1.5 w-1.5 rounded-full bg-accent-1/70" />
                                  Prod
                                </span>
                              )}
                            </div>
                          </div>

                          <ChevronRight
                            className={`h-4 w-4 shrink-0 transition-all ${
                              isActive
                                ? "text-text-primary translate-x-0 opacity-100"
                                : "text-text-muted -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                            }`}
                            strokeWidth={2}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Active Stack Snapshot (fills rail cleanly with useful architecture telemetry) */}
              <div className="mt-4 pt-4 border-t border-white/[0.08]">
                <div className="rounded-2xl border border-white/[0.08] bg-[#070b14]/90 p-3.5">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-text-muted">
                      <Layers className="h-3 w-3 text-accent-1" strokeWidth={2} />
                      <span>Stack Snapshot</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeProject)}
                      className="inline-flex items-center gap-1 font-mono text-[0.62rem] text-accent-1 hover:underline"
                    >
                      <span>All {activeProject.fullDetails.techStack.length} layers</span>
                      <ArrowRight className="h-3 w-3" strokeWidth={2} />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {activeProject.fullDetails.techStack.slice(0, 3).map((row) => (
                      <div
                        key={row.layer}
                        className="flex items-start gap-2.5 text-[0.72rem] leading-snug"
                      >
                        <span
                          className="font-mono text-[0.62rem] uppercase tracking-wider shrink-0 w-16 pt-0.5"
                          style={{ color: theme.accent }}
                        >
                          {row.layer}
                        </span>
                        <span className="text-text-secondary line-clamp-1">
                          {row.tech}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 px-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[0.64rem] text-text-muted">
                    Weekly Friday demos · 100% client IP
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[0.64rem] text-text-muted">
                    <ArrowUpDown className="h-3 w-3 text-accent-1/80" strokeWidth={2} />
                    <span>Keys</span>
                  </span>
                </div>
              </div>
            </aside>

            {/* Right Flagship Stage: Hardware Frame + Dual-Screen Previews + Specs */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.slug}
                  role="tabpanel"
                  aria-label={`${activeProject.name} overview`}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EXPO_OUT }}
                  className="apple-card h-full rounded-[26px] overflow-hidden flex flex-col justify-between"
                >
                  {/* Top Domain Accent Rim Line */}
                  <div
                    aria-hidden="true"
                    className="h-px w-full"
                    style={{
                      background: `linear-gradient(90deg, transparent 5%, ${theme.accent} 50%, transparent 95%)`,
                      opacity: 0.7,
                    }}
                  />

                  {/* Showcase Viewport Zone */}
                  <div className="relative bg-[#060911] p-4 sm:p-6 border-b border-white/10">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `radial-gradient(ellipse 75% 65% at 50% 0%, ${theme.glow} 0%, transparent 72%)`,
                      }}
                    />

                    {/* Hardware Browser Frame */}
                    <div className="relative rounded-2xl border border-white/12 bg-[#0d1322] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.72)]">
                      {/* Machined Chrome Header */}
                      <div className="flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2.5 border-b border-white/[0.08] bg-[#111829]">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
                        </div>

                        {/* Address / Context Pill */}
                        <div className="flex items-center gap-1.5 min-w-0 max-w-[64%] rounded-full border border-white/[0.08] bg-[#070b14]/90 px-3 py-1">
                          <Lock
                            className="h-2.5 w-2.5 shrink-0 text-text-muted"
                            strokeWidth={2}
                          />
                          <span className="font-mono text-[0.64rem] text-text-secondary truncate">
                            {getDisplayHost(activeProject)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-accent-2/25 bg-accent-2/10 px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-accent-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                            {activeProject.liveUrl ? "Live" : "Prod"}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(activeProject)}
                            aria-label={`Expand ${activeProject.name} architecture`}
                            className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-text-muted transition-colors hover:border-white/25 hover:text-text-primary"
                          >
                            <Maximize2 className="h-3 w-3" strokeWidth={2} />
                          </button>
                        </div>
                      </div>

                      {/* Widescreen 16:9 Product Screen */}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(activeProject)}
                        aria-label={`Inspect ${activeProject.name} full architecture`}
                        className="group relative block w-full aspect-[16/9] bg-[#070b14] overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-1"
                      >
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${activeProject.slug}-${screenView}`}
                            initial={
                              prefersReduced ? false : { opacity: 0, scale: 0.99 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            exit={
                              prefersReduced ? undefined : { opacity: 0, scale: 1.01 }
                            }
                            transition={{ duration: 0.22, ease: EXPO_OUT }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={currentImage}
                              alt={`${activeProject.name} — ${currentLabel}`}
                              fill
                              className="object-contain p-1.5 sm:p-2 transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                              sizes="(max-width: 1024px) 92vw, 62vw"
                              priority={activeIndex === 0 && screenView === 0}
                            />
                          </motion.div>
                        </AnimatePresence>

                        {/* Hover inspection hint pill */}
                        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-[#070b14]/88 px-3 py-1 font-mono text-[0.66rem] text-text-primary backdrop-blur-md opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                          <Maximize2 className="h-3 w-3 text-accent-1" strokeWidth={2} />
                          <span>Inspect architecture</span>
                        </span>
                      </button>
                    </div>

                    {/* Interactive Dual-Screen Thumbnail Switcher */}
                    <div className="relative mt-4 grid grid-cols-2 gap-3">
                      {screens.map((screen) => {
                        const isSelected = screenView === screen.idx;
                        return (
                          <button
                            key={screen.label}
                            type="button"
                            onClick={() => setScreenView(screen.idx)}
                            className={`group flex items-center gap-3 rounded-xl border p-2 text-left transition-all ${
                              isSelected
                                ? "border-white/22 bg-[#11192c] shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
                                : "border-white/[0.07] bg-[#0b101d]/80 hover:border-white/18 hover:bg-[#0f1628]"
                            }`}
                          >
                            <div className="relative h-10 w-16 sm:h-11 sm:w-20 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#050811]">
                              <Image
                                src={screen.src}
                                alt={`${activeProject.name} preview: ${screen.label}`}
                                fill
                                className="object-cover"
                                sizes="80px"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span
                                className="block font-mono text-[0.6rem] uppercase tracking-[0.12em]"
                                style={{
                                  color: isSelected ? theme.accent : "#6c7486",
                                }}
                              >
                                View 0{screen.idx + 1}
                              </span>
                              <span
                                className={`block text-[0.78rem] font-medium truncate ${
                                  isSelected
                                    ? "text-text-primary"
                                    : "text-text-secondary group-hover:text-text-primary"
                                }`}
                              >
                                {screen.label}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Editorial Spec Sheet & Actions */}
                  <div className="p-5 sm:p-7 flex flex-col gap-6">
                    {/* Title, Badges & Overview */}
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.66rem] uppercase tracking-[0.12em]"
                          style={{
                            background: theme.badgeBg,
                            borderColor: theme.badgeBorder,
                            color: theme.accent,
                          }}
                        >
                          {activeProject.category}
                        </span>
                        {activeProject.client && (
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[0.66rem] text-text-secondary">
                            {activeProject.client}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 mb-2.5">
                        <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight text-text-primary">
                          {activeProject.name}
                        </h3>
                        <p
                          className="text-[0.88rem] sm:text-[0.92rem] font-medium"
                          style={{ color: theme.accent }}
                        >
                          {activeProject.tagline}
                        </p>
                      </div>

                      <p className="text-[0.92rem] sm:text-[0.95rem] leading-[1.7] text-text-secondary">
                        {activeProject.fullDetails.overview}
                      </p>
                    </div>

                    {/* Unified 4-Column Hairline Telemetry Strip */}
                    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl border border-white/[0.08] bg-white/[0.07] overflow-hidden">
                      {activeProject.fullDetails.highlights.map((h) => (
                        <div key={h.label} className="bg-[#090e1a] px-4 py-3.5">
                          <dt className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-text-muted mb-1 truncate">
                            {h.label}
                          </dt>
                          <dd className="font-display text-[1.15rem] sm:text-[1.25rem] font-bold tracking-tight tabular-nums text-text-primary leading-none">
                            {h.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {/* Stack Pills + Actions Footer */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {activeProject.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.66rem] text-text-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                        {activeProject.tags.length > 5 && (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(activeProject)}
                            className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[0.66rem] text-text-secondary transition-colors hover:border-accent-1/40 hover:text-accent-1"
                          >
                            +{activeProject.tags.length - 5} stack
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(activeProject)}
                          className="group inline-flex items-center justify-center gap-2 rounded-full tech-btn-primary px-5 py-2.5 text-[0.84rem] font-medium text-white whitespace-nowrap transition-all"
                        >
                          <Layers className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                          <span>View Architecture</span>
                        </button>
                        {activeProject.liveUrl && (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-[0.84rem] font-medium text-text-primary whitespace-nowrap transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                          >
                            <Globe className="h-3.5 w-3.5 shrink-0 text-accent-2" strokeWidth={1.9} />
                            <span>Live Site</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={2}
                            />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
