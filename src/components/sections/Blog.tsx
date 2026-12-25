"use client";

import React, { useState, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EXPO_OUT } from "@/lib/animations";
import { BLOG_POSTS, type BlogPost } from "@/data/blogData";
import BlogDetailModal from "@/components/ui/BlogDetailModal";

const TOPICS = [
  "All",
  "AEO & GEO",
  "Voice AI",
  "Agentic AI",
  "MCP & Tooling",
  "Enterprise RAG",
  "AI Commerce",
] as const;

type TopicFilter = (typeof TOPICS)[number];

export default function Blog() {
  const prefersReduced = useReducedMotion();
  const [topic, setTopic] = useState<TopicFilter>("All");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const visiblePosts = useMemo(() => {
    if (topic === "All") return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === topic);
  }, [topic]);

  return (
    <>
      <section
        id="blog"
        className="relative bg-bg-surface py-16 sm:py-22 lg:py-28 overflow-hidden"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="block h-px w-6 bg-accent-1" />
                <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
                  From the Lab
                </span>
              </div>
              <h2
                className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary mb-4"
                style={{ fontSize: "clamp(2rem, 4.4vw, 3.4rem)" }}
              >
                Thinking in <span className="gradient-text">public.</span>
              </h2>
              <p className="text-[1rem] sm:text-[1.04rem] leading-relaxed text-text-secondary">
                Current field notes on LLM search, voice AI, multi-agent systems,
                MCP tooling, and production commerce from systems we build.
              </p>
            </div>

            <p className="font-mono text-[0.74rem] text-text-muted shrink-0">
              {visiblePosts.length} {visiblePosts.length === 1 ? "note" : "notes"} · Updated Dec 2026
            </p>
          </div>

          {/* Topic Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
            {TOPICS.map((t) => {
              const active = topic === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  aria-pressed={active}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap transition-all border ${
                    active
                      ? "bg-white text-[#03050a] border-white shadow-[0_4px_16px_rgba(255,255,255,0.15)]"
                      : "bg-[#0d1322] border-white/10 text-text-secondary hover:border-white/25 hover:text-text-primary"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>

          {/* Balanced 3x2 Desktop / 2x3 Tablet / 1x6 Mobile Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {visiblePosts.map((post, i) => (
              <motion.article
                key={post.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPost(post)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedPost(post);
                  }
                }}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
                transition={{ duration: 0.32, delay: Math.min(i * 0.04, 0.16), ease: EXPO_OUT }}
                className={`apple-card apple-card-hover group cursor-pointer rounded-[24px] p-6 sm:p-7 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/60 ${
                  post.featured ? "border-accent-1/35" : ""
                }`}
              >
                {post.featured && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, #2997ff, #30d158, transparent)",
                    }}
                  />
                )}

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="rounded-full bg-accent-1/12 border border-accent-1/25 px-2.5 py-0.5 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-accent-1">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-2 font-mono text-[0.7rem]">
                      {post.featured && (
                        <span className="inline-flex items-center gap-1 text-accent-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                          Latest
                        </span>
                      )}
                      <span className="text-text-muted">{post.date}</span>
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-[1.24rem] font-bold leading-snug text-text-primary mb-2.5 group-hover:text-accent-1 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-[0.92rem] leading-[1.68] text-text-secondary mb-6">
                    {post.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/8 flex items-center justify-between font-mono text-[0.76rem]">
                  <span className="text-accent-1 inline-flex items-center gap-2">
                    <span>Read note</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </span>
                  <span className="text-text-muted">{post.readTime}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <BlogDetailModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </>
  );
}
