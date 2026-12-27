import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useParallax } from "../use-parallax";

const CREAM = "#E5E1D4";
const BROWN = "#3F1C1A";
const INK = "#3F1C1A";
const INK_DIM = "rgba(63,28,26,0.7)";
const HAIRLINE = "rgba(63,28,26,0.14)";
const FONT = "'Manrope', sans-serif";
const DISPLAY = "'Coconat', sans-serif";

const bounce = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

const REASONS = [
  {
    number: "01",
    title: "Strategy before design",
    description:
      "I study what's already working in your niche before I open the design software. Every thumbnail starts with a plan, not a guess.",
  },
  {
    number: "02",
    title: "Built around your channel",
    description:
      "No templates. Each thumbnail fits your brand, your audience, and your style, so your channel looks consistent and stands out.",
  },
  {
    number: "03",
    title: "Revisions until it's right",
    description:
      "No pressure to accept a \"final\" version and no extra fees for changes. We keep going until you love it.",
  },
  {
    number: "04",
    title: "Clear, honest communication",
    description:
      "You always know where your project stands. If something won't work, I'll tell you and suggest a better option.",
  },
];

export function WhySection() {
  const { ref, y } = useParallax(42);

  // Backdrop word drifts against the scroll for depth.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const backdropY = useSpring(useTransform(scrollYProgress, [0, 1], [70, -70]), {
    stiffness: 80,
    damping: 25,
  });

  return (
    <section
      id="why"
      ref={ref}
      className="relative w-full px-6 md:px-12 pt-14 md:pt-20 pb-14 md:pb-20 overflow-hidden"
      style={{ backgroundColor: CREAM, fontFamily: FONT, color: INK }}
    >
      {/* Oversized backdrop word */}
      <motion.div
        aria-hidden
        className="pointer-events-none select-none absolute top-8 left-1/2 whitespace-nowrap"
        style={{
          x: "-50%",
          y: backdropY,
          fontFamily: DISPLAY,
          fontWeight: 400,
          fontSize: "clamp(6rem, 24vw, 19rem)",
          lineHeight: 1,
          color: "transparent",
          WebkitTextStroke: `1.5px rgba(63,28,26,0.18)`,
        }}
      >
        WHY
      </motion.div>

      <motion.div className="relative w-full max-w-[1100px] mx-auto" style={{ y }}>
        {/* Header: stacked, one message */}
        <div className="max-w-[560px] mb-10 md:mb-12">
          <motion.h2
            style={{
              fontFamily: DISPLAY,
              fontWeight: 400,
              fontSize: "clamp(1.9rem, 4.4vw, 3.1rem)",
              lineHeight: 1.05,
              color: INK,
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...bounce, delay: 0.1 }}
          >
            Why creators keep coming back
          </motion.h2>

          <motion.p
            className="mt-5 text-[14px] md:text-[15px] leading-[1.7]"
            style={{ color: INK_DIM, fontFamily: FONT }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...bounce, delay: 0.2 }}
          >
            I design every thumbnail like a mini ad with one job, making the
            right viewer stop and click. Here&apos;s how I make that happen.
          </motion.p>
        </div>

        {/* Reasons: open 2x2 grid, hairline tops */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 md:gap-y-12">
          {REASONS.map((reason, i) => (
            <motion.div
              key={reason.number}
              className="flex flex-col gap-3 pt-7"
              style={{ borderTop: `1px solid ${HAIRLINE}` }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ ...bounce, delay: 0.08 + (i % 2) * 0.08 + Math.floor(i / 2) * 0.06 }}
              whileHover={{ x: 6 }}
            >
              <span
                className="text-[13px] tabular-nums tracking-[0.16em]"
                style={{ color: INK_DIM, fontFamily: FONT, fontWeight: 600 }}
              >
                {reason.number}
              </span>
              <h3
                style={{
                  fontFamily: DISPLAY,
                  fontWeight: 400,
                  fontSize: "clamp(1.15rem, 1.7vw, 1.45rem)",
                  lineHeight: 1.2,
                  color: INK,
                }}
              >
                {reason.title}
              </h3>
              <p
                className="text-[13.5px] md:text-[14px] leading-[1.7] max-w-[44ch]"
                style={{ color: INK_DIM }}
              >
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
