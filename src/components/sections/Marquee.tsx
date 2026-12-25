"use client";

import React, { useRef, useState, useCallback } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { EXPO_OUT } from "@/lib/animations";

const ITEMS = [
  "Multi-Agent Systems",
  "Voice & RAG Platforms",
  "D2C AI Commerce",
  "Product & UX Architecture",
  "Brand Identity & Packaging",
  "Full-Stack MVPs",
  "Workflow Automation",
  "SEO, AEO & GEO Growth",
];

const DRAG_THRESHOLD = 14;
const DRAG_SENSITIVITY = 0.62;

function Diamond() {
  return (
    <span
      className="mx-6 sm:mx-8 inline-block h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px] bg-accent-1/75"
      aria-hidden="true"
    />
  );
}

function MarqueeTrack({
  offset,
  reduced,
}: {
  offset: number;
  reduced: boolean;
}) {
  return (
    <>
      {ITEMS.map((item, i) => (
        <motion.span
          key={`${offset}-${i}`}
          className="marquee-item flex items-center whitespace-nowrap"
          whileHover={
            reduced
              ? undefined
              : { scale: 1.04, transition: { duration: 0.2, ease: EXPO_OUT } }
          }
        >
          <Diamond />
          <span className="relative inline-flex flex-col items-stretch">
            <span className="marquee-label relative z-1">{item}</span>
            <span
              className="marquee-label-line pointer-events-none -mt-0.5 h-px scale-x-0 bg-gradient-to-r from-transparent via-accent-1/60 to-transparent"
              aria-hidden="true"
            />
          </span>
        </motion.span>
      ))}
    </>
  );
}

export default function Marquee() {
  const prefersReduced = useReducedMotion();
  const dragX = useMotionValue(0);
  const smoothX = useSpring(dragX, {
    stiffness: 260,
    damping: 32,
    mass: 0.35,
  });

  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{
    pointerId: number;
    startClientX: number;
    originX: number;
    locked: boolean;
  } | null>(null);

  const endDrag = useCallback(
    (e: React.PointerEvent) => {
      const d = dragRef.current;
      if (!d || e.pointerId !== d.pointerId) return;
      const hadLocked = d.locked;
      dragRef.current = null;
      setIsDragging(false);
      dragX.set(0);
      if (hadLocked && e.currentTarget instanceof HTMLElement) {
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch {
          /* released */
        }
      }
    },
    [dragX]
  );

  const onPointerDown = (e: React.PointerEvent) => {
    if (prefersReduced || e.button !== 0) return;
    dragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      originX: dragX.get(),
      locked: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d || e.pointerId !== d.pointerId) return;
    const dx = e.clientX - d.startClientX;
    if (!d.locked) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      d.locked = true;
      setIsDragging(true);
      if (e.currentTarget instanceof HTMLElement) {
        e.currentTarget.setPointerCapture(e.pointerId);
      }
    }
    dragX.set(d.originX + dx * DRAG_SENSITIVITY);
  };

  const wrapperClass = [
    "marquee-wrapper relative z-[1] flex w-full items-center py-6 sm:py-7",
    !prefersReduced && "is-grabbable",
    isDragging && "is-dragging",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      aria-label="Core studio capabilities"
      className="relative overflow-hidden border-y border-white/10 bg-bg-surface"
    >
      <div
        className={wrapperClass}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={(e) => {
          if (dragRef.current?.pointerId === e.pointerId) endDrag(e);
        }}
      >
        <motion.div className="flex" style={{ x: prefersReduced ? 0 : smoothX }}>
          <div
            className="marquee-track flex items-center will-change-transform"
            style={{
              animation: `marquee-scroll ${prefersReduced ? 200 : 80}s linear infinite`,
            }}
          >
            <MarqueeTrack offset={0} reduced={!!prefersReduced} />
            <MarqueeTrack offset={ITEMS.length} reduced={!!prefersReduced} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
