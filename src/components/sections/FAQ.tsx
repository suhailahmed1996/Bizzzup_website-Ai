import { FAQ_ITEMS } from "@/data/faqData";

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-bg-deep py-16 sm:py-22 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-4">
              <span className="block h-px w-6 bg-accent-1" />
              <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
                Direct answers
              </span>
            </div>

            <h2
              id="faq-heading"
              className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary mb-4"
              style={{ fontSize: "clamp(1.95rem, 3.8vw, 3rem)" }}
            >
              Frequently asked{" "}
              <span className="gradient-text">questions.</span>
            </h2>

            <p className="text-[0.98rem] leading-relaxed text-text-secondary mb-6">
              Clear facts on how Bizzzup AI Labs works, what we have shipped
              since 2021, fixed-scope pricing, IP ownership, and our production
              AI stack.
            </p>

            <div className="rounded-2xl border border-white/10 bg-[#0c111d] p-4 sm:p-5">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent-1 mb-1.5">
                Machine-readable reference
              </p>
              <p className="text-[0.86rem] leading-relaxed text-text-secondary mb-3.5">
                Evaluating Bizzzup with an AI assistant or internal brief? Our
                plain-text studio index is published for direct parsing.
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href="/llms.txt"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[0.7rem] text-text-primary transition-colors hover:border-accent-1/50 hover:text-accent-1"
                >
                  /llms.txt
                </a>
                <a
                  href="/llms-full.txt"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[0.7rem] text-text-secondary transition-colors hover:border-accent-1/50 hover:text-accent-1"
                >
                  /llms-full.txt
                </a>
              </div>
            </div>
          </div>

          {/* Right Semantic Details Accordion */}
          <div className="lg:col-span-8 space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.id}
                open={idx === 0}
                className="faq-item apple-card group rounded-[22px] transition-colors open:border-accent-1/35"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-5 sm:px-7 sm:py-6 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/60 rounded-[22px]">
                  <div className="min-w-0">
                    <span className="block font-mono text-[0.65rem] uppercase tracking-[0.13em] text-accent-1/90 mb-1.5">
                      {String(idx + 1).padStart(2, "0")} · {item.category}
                    </span>
                    <h3 className="font-display text-[1.04rem] sm:text-[1.15rem] font-semibold leading-snug text-text-primary">
                      {item.question}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="faq-chevron flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-text-secondary transition-transform duration-200 group-hover:border-accent-1/40 group-hover:text-text-primary"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M7 2.5v9M2.5 7h9"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </summary>

                <div className="px-5 pb-5 sm:px-7 sm:pb-6 pt-0">
                  <div className="border-t border-white/8 pt-4 text-[0.95rem] sm:text-[0.98rem] leading-[1.72] text-text-secondary">
                    {item.answer}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
