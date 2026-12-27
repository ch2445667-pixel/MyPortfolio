import { useRef } from "react";
import { useScroll, useTransform, useSpring } from "motion/react";

/**
 * Scroll-linked parallax. Attach the returned ref to a section and the
 * returned `y` to an inner wrapper so content drifts as the section passes.
 */
export function useParallax(strength = 60) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [strength, -strength]);
  const y = useSpring(raw, { stiffness: 120, damping: 26, mass: 0.4 });

  return { ref, y };
}
