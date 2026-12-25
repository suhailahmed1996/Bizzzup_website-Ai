"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  CLIENT_LOGOS,
  TESTIMONIALS,
  type TestimonialItem,
} from "@/data/bizzzupData";
import { EXPO_OUT } from "@/lib/animations";

function TestimonialCard({
  item,
  index,
  prefersReduced,
}: {
  item: TestimonialItem;
  index: number;
  prefersReduced: boolean | null;
}) {
  const isQuote = item.kind === "quote";

  return (
    <motion.figure
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.2), ease: EXPO_OUT }}
      className="apple-card apple-card-hover relative flex flex-col justify-between rounded-[24px] p-6 sm:p-8"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-8 top-0 h-px opacity-75"
        style={{
          background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
        }}
      />

      {/* Top row: Quote mark / indicator + Badge */}
      <div className="mb-5 flex items-center justify-between gap-3">
        {isQuote ? (
          <span
            className="font-display text-4xl leading-none font-bold select-none"
            style={{ color: item.accent }}
            aria-hidden="true"
          >
            &ldquo;
          </span>
        ) : (
          <span
            className="inline-flex h-7 items-center rounded-full border px-2.5 font-mono text-[0.62rem] uppercase tracking-[0.12em]"
            style={{
              color: item.accent,
              borderColor: `color-mix(in srgb, ${item.accent} 32%, transparent)`,
              background: `color-mix(in srgb, ${item.accent} 10%, transparent)`,
            }}
          >
            Engagement
          </span>
        )}
        <span className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-text-muted">
          {item.badge}
        </span>
      </div>

      <blockquote className="mb-7 text-[0.98rem] sm:text-[1.02rem] leading-[1.7] text-text-primary/95">
        {isQuote ? <>&ldquo;{item.quote}&rdquo;</> : item.quote}
      </blockquote>

      <figcaption className="mt-auto flex items-center justify-between gap-3 pt-5 border-t border-white/8">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]"
            style={{ boxShadow: `inset 0 0 0 1px ${item.accent}` }}
          >
            <span
              className="font-display text-sm font-bold"
              style={{ color: item.accent }}
              aria-hidden="true"
            >
              {item.name.charAt(0)}
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-display text-[0.94rem] font-semibold leading-tight text-text-primary">
              {item.name}
            </p>
            <p className="font-mono text-[0.71rem] leading-snug text-text-secondary mt-0.5">
              {item.role ? `${item.role} · ${item.company}` : item.company}
            </p>
          </div>
        </div>

        {item.logo && (
          <div className="shrink-0 rounded-xl bg-[#eef1f6] px-2 py-1 flex items-center justify-center h-8 w-[74px] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
            <Image
              src={item.logo}
              alt={item.company}
              width={64}
              height={22}
              className="max-h-5 w-auto object-contain"
            />
          </div>
        )}
      </figcaption>
    </motion.figure>
  );
}

export default function Testimonials() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-bg-surface py-16 sm:py-22 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
        {/* Part 1: Selected Client Logos Wall — centered balanced rows on every viewport */}
        <div className="mb-16 sm:mb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="block h-px w-6 bg-accent-1" />
                <span className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.14em] text-accent-1">
                  Selected Clients
                </span>
              </div>
              <h2
                className="font-display font-bold leading-[1.1] tracking-[-0.025em] text-text-primary"
                style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.55rem)" }}
              >
                Trusted by founders{" "}
                <span className="gradient-text">and operators.</span>
              </h2>
            </div>
            <p className="font-mono text-[0.74rem] text-text-muted">
              13 featured clients · 35+ brands since 2021
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-3.5">
            {CLIENT_LOGOS.map((client, i) => (
              <motion.div
                key={client.name}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
                transition={{ duration: 0.28, delay: Math.min(i * 0.02, 0.2), ease: EXPO_OUT }}
                title={`${client.name} — ${client.sector}`}
                className="group relative w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.6rem)] md:w-[calc(25%-0.675rem)] lg:w-[calc(16.666%-0.75rem)] xl:w-[calc(14.285%-0.76rem)] rounded-2xl border border-white/10 bg-[#0d1322] p-1.5 transition-all duration-200 hover:border-accent-1/45 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(41,151,255,0.18)]"
              >
                <div className="flex flex-col items-center justify-center rounded-[12px] bg-gradient-to-b from-[#f5f7fb] to-[#e9edf4] px-3 py-3.5 h-[84px] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                  <div className="relative flex h-11 w-full items-center justify-center">
                    <Image
                      src={client.src}
                      alt={`${client.name} logo`}
                      width={132}
                      height={44}
                      className={
                        client.tall
                          ? "max-h-11 w-auto object-contain"
                          : client.wide
                            ? "max-h-6 w-auto max-w-[120px] object-contain"
                            : "max-h-9 w-auto max-w-[118px] object-contain"
                      }
                    />
                  </div>
                  <span className="mt-1 font-mono text-[0.56rem] uppercase tracking-[0.07em] text-[#4b5262] opacity-80 group-hover:opacity-100 transition-opacity truncate max-w-full">
                    {client.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hairline separator */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent mb-14 sm:mb-16" />

        {/* Part 2: Client Testimonials & Verified Delivery Proof */}
        <div className="mb-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="block h-px w-6 bg-accent-1" />
            <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
              In their words
            </span>
          </div>
          <h3
            className="font-display font-bold leading-[1.1] tracking-[-0.025em] text-text-primary"
            style={{ fontSize: "clamp(1.85rem, 3.8vw, 3rem)" }}
          >
            Clients who came back{" "}
            <span className="gradient-text">for the next project.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {TESTIMONIALS.map((item, i) => (
            <TestimonialCard
              key={`${item.company}-${item.name}`}
              item={item}
              index={i}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
