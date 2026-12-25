"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EXPO_OUT } from "@/lib/animations";
import { DISCOVERY_CALL_URL } from "@/lib/links";
import type { BlogPost } from "@/data/blogData";

export type { BlogPost };

export default function BlogDetailModal({
  post,
  onClose,
}: {
  post: BlogPost | null;
  onClose: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const noMotion = !!prefersReduced;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (post) {
      window.addEventListener("keydown", handler);
      return () => window.removeEventListener("keydown", handler);
    }
  }, [post, onClose]);

  useEffect(() => {
    if (post && scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [post]);

  return (
    <AnimatePresence>
      {post && (
        <motion.div
          key="blog-modal-overlay"
          ref={scrollRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          className="fixed inset-0 z-[2000] flex items-start justify-center overflow-y-auto overscroll-contain px-3 sm:px-4 py-6 sm:py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-2xl"
            aria-hidden="true"
          />

          <motion.div
            className="relative z-10 w-full max-w-[840px] rounded-[24px] sm:rounded-[28px] border border-white/12 bg-[#0c111d] shadow-[0_32px_100px_rgba(0,0,0,0.88)] overflow-hidden"
            initial={noMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={noMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.36, ease: EXPO_OUT }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="h-px w-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(41,151,255,0.7), rgba(48,209,88,0.6), transparent)",
              }}
            />

            <div className="relative px-5 pt-7 pb-6 sm:px-11 sm:pt-10 sm:pb-8 border-b border-white/10">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="absolute top-5 right-5 sm:top-6 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-text-secondary transition-colors hover:border-white/25 hover:bg-white/[0.12] hover:text-text-primary"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>

              <div className="flex flex-wrap items-center gap-2.5 mb-4 pr-12 font-mono text-[0.72rem]">
                <span className="rounded-full bg-accent-1/14 border border-accent-1/30 px-2.5 py-0.5 text-[0.65rem] uppercase tracking-[0.12em] text-accent-1">
                  {post.category}
                </span>
                <span className="text-text-muted">{post.date}</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span className="text-accent-1">{post.readTime}</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span className="text-text-secondary">{post.author}</span>
              </div>

              <h2
                id="blog-modal-title"
                className="font-display font-bold text-[clamp(1.55rem,3.4vw,2.35rem)] leading-[1.15] text-text-primary tracking-tight pr-10"
              >
                {post.title}
              </h2>
            </div>

            <div className="px-5 py-7 sm:px-11 sm:py-11 space-y-7 sm:space-y-9">
              <p className="text-[1.03rem] sm:text-[1.06rem] leading-[1.8] text-text-secondary">
                {post.fullContent.intro}
              </p>

              {post.fullContent.sections.map((section, i) => (
                <div key={section.heading} className="pt-7 border-t border-white/8 first:border-t-0 first:pt-0">
                  <div className="flex items-baseline gap-3.5 mb-2.5">
                    <span className="font-mono text-[0.72rem] text-accent-1 tracking-widest">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display font-semibold text-xl text-text-primary">
                      {section.heading}
                    </h3>
                  </div>
                  <p className="text-[0.95rem] sm:text-[0.98rem] leading-[1.8] text-text-secondary pl-0 sm:pl-8">
                    {section.body}
                  </p>
                </div>
              ))}

              <div className="rounded-2xl border border-accent-1/25 bg-accent-1/[0.08] p-5 sm:p-6">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent-1 mb-2">
                  Key Takeaway
                </p>
                <p className="text-[0.98rem] sm:text-[1.02rem] leading-[1.7] text-text-primary font-medium">
                  {post.fullContent.takeaway}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono text-[0.82rem] text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
                >
                  <span>&larr;</span> Back to Lab notes
                </button>

                <a
                  href={DISCOVERY_CALL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full tech-btn-primary px-5 py-2 text-[0.82rem] font-semibold text-white transition-all"
                >
                  <span>Discuss on a 1-on-1 Call</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
