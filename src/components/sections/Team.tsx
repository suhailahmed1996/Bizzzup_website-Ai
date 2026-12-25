"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/bizzzupData";
import TiltedCard from "@/components/ui/TiltedCard";
import { EXPO_OUT } from "@/lib/animations";

export default function Team() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="team"
      className="relative bg-bg-deep py-16 sm:py-22 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="block h-px w-6 bg-accent-1" />
            <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
              Founder-led team
            </span>
            <span className="block h-px w-6 bg-accent-1" />
          </div>
          <h2
            className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary mb-4"
            style={{ fontSize: "clamp(2rem, 4.4vw, 3.4rem)" }}
          >
            Built by <span className="gradient-text">builders.</span>
          </h2>
          <p className="text-[1rem] sm:text-[1.04rem] leading-relaxed text-text-secondary">
            You work directly with the people who design and write the code. No account managers in between.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {TEAM_MEMBERS.map((member, i) => (
            <motion.div
              key={member.name}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
              transition={{ duration: 0.35, delay: i * 0.04, ease: EXPO_OUT }}
              className="apple-card apple-card-hover rounded-[24px] p-6 sm:p-7 flex flex-col items-center text-center"
            >
              {/* Precision Portrait Frame */}
              <div className="mb-5 flex h-[156px] w-full items-center justify-center">
                <TiltedCard
                  disabled={!!prefersReduced}
                  containerWidth="156px"
                  containerHeight="156px"
                  imageWidth="156px"
                  imageHeight="156px"
                  captionText={member.name}
                  showTooltip={false}
                  showMobileWarning={false}
                  rotateAmplitude={12}
                  scaleOnHover={1.04}
                >
                  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-[#070b14] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={`${member.fullName} — ${member.role}`}
                        fill
                        sizes="156px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-20"
                          style={{
                            background: `radial-gradient(circle at 50% 35%, ${member.ringColor}, transparent 70%)`,
                          }}
                        />
                        <div
                          className="relative flex h-24 w-24 items-center justify-center rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.55)] ring-2 ring-white/15"
                          style={{ background: member.gradient }}
                        >
                          <span className="font-display text-3xl font-bold tracking-tight text-white">
                            {member.initial}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </TiltedCard>
              </div>

              <h3 className="font-display text-xl font-bold text-text-primary mb-1">
                {member.name}
              </h3>

              <p className="font-mono text-[0.74rem] tracking-wide text-accent-1 mb-3 min-h-[1.25rem]">
                {member.role}
              </p>

              <p className="text-[0.91rem] leading-[1.66] text-text-secondary mb-5">
                {member.bio}
              </p>

              <div className="mt-auto w-full pt-4 border-t border-white/8 flex flex-col items-center gap-3">
                <div className="flex flex-wrap justify-center gap-1.5">
                  {member.focus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[0.63rem] text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-accent-1/25 bg-accent-1/10 px-3 py-1 font-mono text-[0.68rem] text-accent-1 transition-colors hover:border-accent-1/55 hover:bg-accent-1/18"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
