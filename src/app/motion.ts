/**
 * Shared motion language.
 *
 * One refined ease-out curve for all reveals, so the page feels like a single
 * designed system rather than a dozen separately-tuned springs. Springs are
 * reserved for physical, interactive feedback (hover, tap, press).
 */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** Physical feedback: hover lift, press, magnetic-ish scale. */
export const SPRING = { type: "spring", stiffness: 320, damping: 24, mass: 0.7 } as const;

/** Softer spring for larger surfaces that should feel weighty, not snappy. */
export const SOFT_SPRING = { type: "spring", stiffness: 180, damping: 26, mass: 0.9 } as const;

/** Standard scroll-reveal. Returns props to spread onto a motion element. */
export function reveal(delay = 0, distance = 26) {
  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" as const },
    transition: { duration: 0.8, delay, ease: EASE },
  };
}

/** Same, but animates on mount rather than on scroll (hero, preloader). */
export function enter(delay = 0, distance = 28) {
  return {
    initial: { opacity: 0, y: distance },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: EASE },
  };
}

/** Static props for reduced-motion visitors, so nothing animates. */
export const STILL = { initial: false as const };
