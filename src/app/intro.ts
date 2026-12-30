/**
 * Shared timeline for the home-page intro. The hero heading scrambles into
 * place in the middle of the screen, holds, then glides up to its slot while
 * the navbar drops in; the hero copy, stats and marquee follow once it lands.
 * Navbar and HeroSection both read from here so the choreography stays in
 * step (all durations in seconds).
 */
export const INTRO = {
  /** How long the typing + scramble reveal runs before settling. */
  scramble: 1.75,
  /** Brief poised pause on the settled heading before it lifts off. */
  hold: 0.28,
  /** Duration of the heading's glide from screen centre to its hero slot. */
  slide: 1.05,
  /** Delay before the navbar drops in (while the heading is still rising). */
  navDelay: 2.28,
  /** Delay before the marquee fades up (0 = simultaneously with the navbar). */
  marqueeDelay: 0,
} as const;

/** Smooth deceleration curve for the heading's glide. */
export const INTRO_SLIDE_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

/**
 * The intro only runs on a fresh visit at the very top of the page. It is
 * skipped for visitors who prefer reduced motion, and when the page opens on
 * a hash or a restored scroll position (so the heading never flies in from
 * the middle of the screen while the reader is already further down).
 */
export function shouldPlayIntro(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.scrollY > 0 || window.location.hash) return false;
  return true;
}
