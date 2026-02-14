/**
 * Shared motion config for editorial / premium SaaS feel.
 * Ease: [0.22, 1, 0.36, 1] — calm, no harsh transitions.
 */
export const MOTION = {
  ease: [0.22, 1, 0.36, 1] as const,
  easeOut: [0.33, 1, 0.68, 1] as const,
  duration: {
    fast: 0.2,
    normal: 0.35,
    slow: 0.5,
  },
  stagger: 0.05,
};

export const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: MOTION.duration.normal, ease: MOTION.ease },
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: MOTION.stagger,
      staggerDirection: 1,
    },
  },
};
