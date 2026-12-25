"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EXPO_OUT } from "@/lib/animations";
import ShowcaseOrchestratorGraph from "@/components/ui/ShowcaseOrchestratorGraph";

const ROTATE_WORDS = ["clinics", "retailers", "marketplaces", "legal teams"];

function RotatingWord() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % ROTATE_WORDS.length);
        setVisible(true);
      }, 280);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className="gradient-text font-bold transition-opacity duration-300 ease-out"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {ROTATE_WORDS[index]}
    </span>
  );
}

interface Stat {
  value: number;
  suffix: string;
  label: string;
  system: string;
  accent: string;
}

const STATS: Stat[] = [
  { value: 111, suffix: "", label: "API endpoints (approx.)", system: "MERIDIAN", accent: "#2997ff" },
  { value: 20, suffix: "", label: "Production releases", system: "Salon platform", accent: "#30d158" },
  { value: 4, suffix: "+", label: "Specialized AI crews", system: "Legal Assistant", accent: "#38bdf8" },
  { value: 7, suffix: "", label: "AI dubbing pipeline stages", system: "Caption CC", accent: "#8e7dff" },
];

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [current, setCurrent] = useState(target);
  const isFloat = target % 1 !== 0;

  const animate = useCallback(() => {
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCurrent(
        isFloat
          ? parseFloat((eased * target).toFixed(1))
          : Math.round(eased * target)
      );
      if (elapsed < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, isFloat]);

  useEffect(() => {
    if (active) animate();
  }, [active, animate]);

  return current;
}

function StatItem({
  stat,
  active,
  prefersReduced,
}: {
  stat: Stat;
  active: boolean;
  prefersReduced: boolean | null;
}) {
  const count = useCountUp(stat.value, active && !prefersReduced);
  const display = prefersReduced ? stat.value : count;

  return (
    <div className="apple-card rounded-2xl px-4 py-5 flex flex-col justify-between">
      <div className="flex items-baseline justify-between gap-2 mb-2.5">
        <p
          className="font-display font-bold leading-none whitespace-nowrap tracking-tight"
          style={{
            fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)",
            color: stat.accent,
          }}
        >
          {display}
          <span className="text-[0.68em]">{stat.suffix}</span>
        </p>
        <span className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-text-muted">
          {stat.system}
        </span>
      </div>
      <p className="font-mono text-[0.7rem] leading-snug text-text-secondary">
        {stat.label}
      </p>
    </div>
  );
}

export default function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const prefersReduced = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="showcase"
      className="relative bg-bg-surface py-16 sm:py-22 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">
          {/* Interactive Graph Console */}
          <motion.div
            className="lg:col-span-6"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EXPO_OUT }}
          >
            <div className="rounded-[26px] border border-white/12 bg-gradient-to-b from-[#111829]/92 to-[#070b14]/96 p-3.5 sm:p-4 shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
              <div className="flex items-center justify-between gap-2 px-1 pb-3 mb-2.5 border-b border-white/8">
                <span className="font-mono text-[0.68rem] tracking-[0.08em] text-text-secondary">
                  system://mesh-topology
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-accent-2">
                  Tap nodes to inspect
                </span>
              </div>
              <ShowcaseOrchestratorGraph
                prefersReduced={prefersReduced}
                inView={isInView}
              />
            </div>
          </motion.div>

          {/* Editorial Copy + Telemetry Counters (2x2 spacious grid across all widths) */}
          <motion.div
            className="lg:col-span-6"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EXPO_OUT }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="block h-px w-6 bg-accent-1" />
              <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
                Engineering depth
              </span>
            </div>

            <h2
              className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary mb-5"
              style={{ fontSize: "clamp(2rem, 4.2vw, 3.3rem)" }}
            >
              Systems built for real{" "}
              <RotatingWord />.
            </h2>

            <p className="text-[1rem] sm:text-[1.06rem] leading-[1.72] text-text-secondary mb-8 max-w-xl">
              These are figures from platforms we have built, not
              projections. Each system is designed around the people who use
              it every day and engineered to keep running after handover.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {STATS.map((stat) => (
                <StatItem
                  key={stat.label}
                  stat={stat}
                  active={isInView}
                  prefersReduced={prefersReduced}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
