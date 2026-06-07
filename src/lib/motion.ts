import type { Variants } from "framer-motion";

// Gentle "luxury" ease-out used across all reveals.
const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

export const heroItem: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

// Standard viewport config for scroll reveals (animate once when the element
// starts entering). Keep `amount` small: on mobile, stacked grids (Services,
// Testimonials) become several viewport-heights tall, so a high threshold like
// 0.3 can never be satisfied and the reveal — and the whole section — never fires.
export const viewportOnce = { once: true, amount: 0.15 } as const;
