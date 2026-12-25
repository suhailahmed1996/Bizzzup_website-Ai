"use client";

import { useEffect, useState } from "react";

const SHOW_AFTER_PX = 360;

function scrollToTop() {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      data-no-click-spark
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed z-[1020] flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#16161c]/90 text-text-primary backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-all duration-300 hover:border-accent-1/60 hover:text-accent-1 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-deep right-[max(5.5rem,calc(env(safe-area-inset-right,0px)+4.5rem))] bottom-[max(1.5rem,env(safe-area-inset-bottom,0px))] ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
