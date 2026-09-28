import { motion, useReducedMotion } from "motion/react";
import { useParallax } from "../use-parallax";
import { EASE, SPRING, reveal, STILL } from "../motion";

const SURFACE = "#E5E1D4";
const INK = "#3F1C1A";
const INK_DIM = "rgba(63,28,26,0.7)";
const HAIRLINE = "rgba(63,28,26,0.14)";
const DISPLAY = "'Coconat', sans-serif";
const BODY = "'Manrope', sans-serif";

const STEPS = [
  {
    number: "01",
    title: "Discovery",
    description:
      "You share the video topic, your channel niche, and who you are trying to reach. I start there, not in a template.",
  },
  {
    number: "02",
    title: "Research",
    description:
      "I break down the thumbnails already winning in your space, identify the patterns behind them, and choose the angle for yours.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Bold contrast, one clear focal point, and text that survives being read at phone size. Every element earns its place.",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Final high-resolution files within 24 hours, ready to upload, with source files included at no extra cost.",
  },
  {
    number: "05",
    title: "Refinement",
    description:
      "Not convinced? I keep revising until you are. Your satisfaction is the only finish line I work to.",
  },
];

export function ProcessSection() {
  const reduce = useReducedMotion();
  const { ref, y } = useParallax(34, reduce);

  return (
    <section
      id="process"
      ref={ref}
      className="w-full px-6 md:px-12 py-20 md:py-28"
      style={{ backgroundColor: SURFACE, color: INK, fontFamily: BODY }}
    >
      <motion.div className="w-full max-w-[1100px] mx-auto" style={{ y }}>
        {/* Header: stacked */}
        <div className="max-w-[46ch] mb-12 md:mb-16">
          <motion.h2
            style={{
              fontFamily: DISPLAY,
              fontWeight: 400,
              fontSize: "clamp(1.9rem, 4.2vw, 3.2rem)",
              lineHeight: 1.05,
              color: INK,
            }}
            {...reveal(0)}
          >
            A process you can actually follow
          </motion.h2>

          <motion.p
            className="mt-5"
            style={{ color: INK_DIM, fontSize: "clamp(0.92rem, 1.1vw, 1.02rem)", lineHeight: 1.65 }}
            {...reveal(0.08)}
          >
            Five steps, the same way every time. You always know what happens
            next and when it lands.
          </motion.p>
        </div>

        {/* Steps: single hairline between rows, no double borders */}
        <div className="flex flex-col">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              className="group grid grid-cols-[auto_1fr] md:grid-cols-[auto_minmax(0,15ch)_1fr] gap-x-5 md:gap-x-10 gap-y-3 py-7 md:py-8"
              style={{ borderTop: `1px solid ${HAIRLINE}` }}
              {...reveal(i * 0.07, 20)}
              whileHover={reduce ? undefined : { x: 6 }}
              transition={{ ...SPRING, duration: undefined }}
            >
              <span
                className="text-[13px] tabular-nums pt-1.5"
                style={{ color: INK_DIM, fontFamily: BODY }}
              >
                {step.number}
              </span>

              <h3
                className="text-[1.1rem] md:text-[1.3rem] leading-tight"
                style={{ fontFamily: DISPLAY, fontWeight: 400, color: INK }}
              >
                {step.title}
              </h3>

              <p
                className="col-start-2 md:col-start-3 text-[14px] leading-[1.65] max-w-[54ch]"
                style={{ color: INK_DIM }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
