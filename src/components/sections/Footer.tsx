"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { DISCOVERY_CALL_URL } from "@/lib/links";
import { MarketFlags } from "@/components/ui/CountryFlags";
import { triggerProfileDownloadModal } from "@/components/ui/ProfileDownloadModal";

const NAV_COLUMNS = [
  {
    heading: "Studio",
    items: [
      { label: "Track Record", href: "#track-record" },
      { label: "Products", href: "#projects" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "Company Profile", href: "#company-profile" },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "Engagement Models", href: "#engagements" },
      { label: "Team", href: "#team" },
      { label: "FAQ", href: "#faq" },
      { label: "Download Profile (PDF)", href: "#company-profile", action: "download-profile" as const },
    ],
  },
] as const;

const SOCIALS = [
  {
    label: "Suhail Ahmed on LinkedIn",
    href: "https://www.linkedin.com/in/suhailahmed1996/",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    href: "https://x.com/bizzzup",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4l11.733 16H20L8.267 4z" />
        <path d="M4 20l6.768-6.768M15.232 10.232L20 4" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/Edwinswanith?tab=repositories",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
] as const;

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="md:col-span-4">
            <a href="#hero" className="inline-flex items-center mb-4">
              <Image
                src="/logo-bizzzup.png"
                alt="Bizzzup AI Labs"
                width={150}
                height={60}
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="text-[0.94rem] leading-[1.7] text-text-secondary max-w-xs">
              A product design and AI engineering studio in Chennai, delivering for clients since 2021.
            </p>
            <div className="flex items-center gap-2.5 mt-6">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-text-secondary transition-colors hover:border-white/30 hover:text-text-primary"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          {NAV_COLUMNS.map((col) => (
            <div key={col.heading} className="md:col-span-2 lg:col-span-2">
              <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-text-muted mb-4">
                {col.heading}
              </h4>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.label}>
                    {"action" in item && item.action === "download-profile" ? (
                      <button
                        type="button"
                        onClick={() => triggerProfileDownloadModal("bizzzup-company-profile")}
                        className="text-[0.9rem] text-text-secondary transition-colors hover:text-text-primary text-left"
                      >
                        {item.label}
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        className="text-[0.9rem] text-text-secondary transition-colors hover:text-text-primary"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact & CTA */}
          <div className="md:col-span-4 flex flex-col items-start md:items-end justify-between">
            <div className="md:text-right">
              <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent-1 mb-3">
                1-on-1 Discovery Call
              </h4>
              <p className="text-[0.94rem] text-text-secondary mb-5 max-w-xs">
                Book a 45-minute 1-on-1 session directly with our founder, then get a clear fixed-scope proposal.
              </p>
              <a
                href={DISCOVERY_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full tech-btn-primary px-6 py-2.5 text-[0.86rem] font-medium text-white transition-all"
              >
                <span>Book Discovery Call</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 pt-5 pb-24 md:pb-8 md:pr-44 lg:px-10 lg:pr-44 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <span className="font-mono text-[0.72rem] text-text-muted">
            &copy; 2021 &ndash; 2027 Bizzzup AI Labs. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-mono text-[0.72rem] text-text-muted">
            <MarketFlags compact />
            <span aria-hidden="true" className="hidden sm:inline text-white/20">·</span>
            <a href="/llms.txt" className="hover:text-accent-1 transition-colors">
              llms.txt
            </a>
            <a href="/llms-full.txt" className="hover:text-accent-1 transition-colors">
              llms-full.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
