/** Shared animation easings and variants */

import type { Variants } from "framer-motion";

export const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Parent stagger orchestrator */
export const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

/** Child fade + slide up */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EXPO_OUT },
  },
};

/** Card-level fade + slide up (no blur — GPU-safe) */
export const fadeUpBlurVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EXPO_OUT },
  },
};

/** Decorative horizontal line scale-in from left */
export const scaleLineVariants: Variants = {
  hidden: { scaleX: 0, originX: "0%" },
  visible: {
    scaleX: 1,
    transition: { duration: 0.45, ease: EXPO_OUT },
  },
};
