"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { EXPO_OUT } from "@/lib/animations";
import { DISCOVERY_CALL_URL } from "@/lib/links";

const NAV_LINKS = [
  { label: "Track Record", href: "#track-record" },
  { label: "Clients", href: "#testimonials" },
  { label: "Products", href: "#projects" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Profile", href: "#company-profile" },
  { label: "Pricing", href: "#engagements" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={`fixed top-0 left-0 z-[1000] w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#050811]/82 backdrop-blur-2xl backdrop-saturate-180 border-b border-white/10 shadow-[0_10px_36px_rgba(0,0,0,0.55)]"
            : "bg-[#03050a]/55 backdrop-blur-md border-b border-white/[0.05]"
        }`}
      >
        {/* Scroll progress hairline */}
        <motion.div
          className="absolute top-0 left-0 h-[1.5px] w-full origin-left"
          style={{
            scaleX: scrollYProgress,
            background: "var(--gradient-1)",
          }}
        />

        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-10">
          {/* Brand logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 shrink-0 transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/60 rounded-lg"
          >
            <Image
              src="/logo-bizzzup.png"
              alt="Bizzzup AI Labs"
              width={160}
              height={64}
              priority
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </a>

          {/* Desktop links */}
          <ul className="hidden min-[1120px]:flex items-center gap-5 xl:gap-6">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="nav-link relative py-1 text-[0.82rem] font-medium tracking-[0.01em] text-text-secondary transition-colors duration-200 hover:text-text-primary focus-visible:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/50 rounded-sm whitespace-nowrap"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={DISCOVERY_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-[1120px]:inline-flex items-center justify-center gap-1.5 rounded-full tech-btn-primary px-5 py-2 text-[0.82rem] font-medium text-white whitespace-nowrap transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#03050a]"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>Book Discovery Call</span>
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="relative z-[1010] flex h-10 w-10 flex-col items-center justify-center gap-[5px] min-[1120px]:hidden rounded-full border border-white/12 bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/50"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span
                className={`block h-[1.5px] w-5 rounded-full bg-text-primary transition-transform duration-300 ${
                  mobileOpen ? "translate-y-[6.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 rounded-full bg-text-primary transition-all duration-300 ${
                  mobileOpen ? "scale-x-0 opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 rounded-full bg-text-primary transition-transform duration-300 ${
                  mobileOpen ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: EXPO_OUT }}
            className="fixed inset-0 z-[999] flex flex-col items-center justify-center overflow-y-auto overscroll-contain bg-[#03050a]/96 backdrop-blur-2xl min-[1120px]:hidden px-6 py-24"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col items-center gap-5 w-full max-w-xs">
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={closeMobile}
                  className="font-display text-2xl font-semibold tracking-tight text-text-secondary transition-colors hover:text-text-primary py-1"
                >
                  {label}
                </a>
              ))}
              <a
                href={DISCOVERY_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobile}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full tech-btn-primary px-8 py-3.5 text-base font-medium text-white whitespace-nowrap"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>Book 1-on-1 Discovery Call</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
