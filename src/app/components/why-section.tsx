import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useParallax } from "../use-parallax";
import { EASE, SPRING, reveal, STILL } from "../motion";

const BG = "#3F1C1A";
const CREAM = "#E5E1D4";
const CREAM_DIM = "rgba(229,225,212,0.65)";
const HAIRLINE = "rgba(229,225,212,0.14)";
const DISPLAY = "'Coconat', sans-serif";
const BODY = "'Manrope', sans-serif";

const STATS = [
  { value: "90%", label: "of top-performing videos use custom thumbnails" },
  { value: "2s", label: "to grab a viewer's attention before they scroll" },
  { value: "10x", label: "more clicks with a high-CTR thumbnail" },
];

const REASONS = [
  {
    title: "A strategist, not just a designer",
    body: "I research competitor thumbnails before I design, so the concept is built on what already gets clicked in your niche rather than on what looks nice.",
  },
  {
    title: "Fast without cutting corners",
    body: "Twenty-four hour delivery instead of a week of back and forth. The work is thorough, it just does not need a fortnight to land.",
  },
  {
    title: "Revisions until it is right",
    body: "No final-answer pressure and no extra fees for changes. If it is not landing yet, we keep going until it does.",
  },
  {
    title: "Source files included",
    body: "Most freelancers keep the layered files. You get them, so you own the asset and can reuse it wherever you need.",
  },
];

export function WhySection() {
  const reduce = useReducedMotion();
  const { ref, y } = useParallax(36, reduce);

  return (
    <section
      id="why"
      ref={ref}
      className="w-full px-6 md:px-12 py-20 md:py-28"
      style={{ backgroundColor: BG, color: CREAM, fontFamily: BODY }}
    >
      <motion.div className="w-full max-w-[1100px] mx-auto" style={{ y }}>
        {/* Header: stacked, one message */}
        <div className="max-w-[46ch] mb-14 md:mb-20">
          <motion.h2
            style={{
              fontFamily: DISPLAY,
              fontWeight: 400,
              fontSize: "clamp(1.9rem, 4.2vw, 3.2rem)",
              lineHeight: 1.05,
              color: CREAM,
            }}
            {...reveal(0)}
          >
            Why work with me
          </motion.h2>

          <motion.p
            className="mt-5"
            style={{ color: CREAM_DIM, fontSize: "clamp(0.92rem, 1.1vw, 1.02rem)", lineHeight: 1.65 }}
            {...reveal(0.08)}
          >
            I treat every thumbnail like a mini ad, because that is exactly
            what it is. The brief, the strategy and the design all get that
            same attention.
          </motion.p>
        </div>

        {/* Stats: no card boxes, hairline separated */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-y-8 sm:gap-y-0 mb-16 md:mb-24"
          style={{ borderTop: `1px solid ${HAIRLINE}`, borderBottom: `1px solid ${HAIRLINE}` }}
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.value}
              className="py-7 sm:py-9 sm:px-7 sm:first:pl-0 sm:border-l sm:first:border-l-0"
              style={{ borderColor: HAIRLINE }}
              {...reveal(i * 0.08, 18)}
            >
              <span
                className="block mb-2"
                style={{
                  fontFamily: DISPLAY,
                  fontWeight: 400,
                  fontSize: "clamp(1.9rem, 3.4vw, 2.7rem)",
                  lineHeight: 1,
                  color: CREAM,
                }}
              >
                {stat.value}
              </span>
              <span className="block text-[0.9rem] leading-[1.5]" style={{ color: CREAM_DIM }}>
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Reasons: 2x2 grid, no decorative numbering */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {REASONS.map((reason, i) => (
            <motion.div
              key={reason.title}
              className="flex flex-col gap-3"
              {...reveal((i % 2) * 0.08 + Math.floor(i / 2) * 0.06, 24)}
            >
              <h3
                style={{
                  fontFamily: DISPLAY,
                  fontWeight: 400,
                  fontSize: "clamp(1.15rem, 1.7vw, 1.45rem)",
                  lineHeight: 1.2,
                  color: CREAM,
                }}
              >
                {reason.title}
              </h3>
              <p className="text-[14px] leading-[1.7] max-w-[46ch]" style={{ color: CREAM_DIM }}>
                {reason.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Lead magnet: the one inverted block on the page */}
        <motion.div
          className="mt-16 md:mt-24 rounded-2xl p-7 md:p-10 flex flex-col gap-5"
          style={{ backgroundColor: CREAM, color: BG }}
          {...reveal(0, 30)}
        >
          <h3
            style={{
              fontFamily: DISPLAY,
              fontWeight: 400,
              fontSize: "clamp(1.4rem, 2.6vw, 2rem)",
              lineHeight: 1.12,
              maxWidth: "20em",
            }}
          >
            Send me a topic you are unsure about
          </h3>

          <p
            className="text-[15px] leading-[1.65] max-w-[52ch]"
            style={{ color: "rgba(63,28,26,0.75)" }}
          >
            I will read the video, find the angle that makes people stop, and
            build the thumbnail around it. Free, and no strings attached.
          </p>

          <div>
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full"
              style={{
                backgroundColor: BG,
                color: CREAM,
                fontWeight: 500,
                fontSize: "0.95rem",
              }}
              whileHover={reduce ? undefined : { scale: 1.04, gap: "0.7rem" }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              transition={SPRING}
            >
              Get a free thumbnail idea
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
