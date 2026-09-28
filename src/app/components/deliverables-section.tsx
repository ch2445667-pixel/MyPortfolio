import { motion, useReducedMotion } from "motion/react";
import { Check, Clock, FileStack, RefreshCw } from "lucide-react";
import { useParallax } from "../use-parallax";
import { EASE, SPRING, reveal } from "../motion";

const CREAM = "#E5E1D4";
const BROWN = "#3F1C1A";
const INK_DIM = "rgba(63,28,26,0.72)";
const SURFACE = "#3F1C1A";
const HAIRLINE = "rgba(229,225,212,0.16)";
const DISPLAY = "'Coconat', sans-serif";
const BODY = "'Manrope', sans-serif";

const DELIVERABLES = [
  {
    icon: Clock,
    title: "Delivered in 24 hours",
    body: "You send the brief, you upload the finished thumbnail the next day. No waiting a week for a revision cycle.",
  },
  {
    icon: FileStack,
    title: "Source files included",
    body: "Layered, editable files at full resolution, so you can reuse the design on Shorts, banners, and future uploads.",
  },
  {
    icon: RefreshCw,
    title: "Revisions until it lands",
    body: "Not convinced yet? I keep refining until you are. Your satisfaction is the only finish line I work to.",
  },
  {
    icon: Check,
    title: "Built on CTR data",
    body: "Every thumbnail is designed around proven click-through patterns, not guesswork or whatever looks nice.",
  },
];

export function DeliverablesSection() {
  const reduce = useReducedMotion();
  const { ref, y } = useParallax(30, reduce);

  return (
    <section
      ref={ref}
      className="w-full px-6 md:px-12 py-20 md:py-28"
      style={{ backgroundColor: CREAM }}
    >
      <motion.div className="w-full max-w-[1100px] mx-auto" style={{ y }}>
        {/* Header: stacked */}
        <div className="max-w-[42ch] mb-12 md:mb-14">
          <motion.h2
            style={{
              fontFamily: DISPLAY,
              fontWeight: 400,
              fontSize: "clamp(1.9rem, 4.2vw, 3.2rem)",
              lineHeight: 1.05,
              color: BROWN,
            }}
            {...reveal(0)}
          >
            What you get, every single time
          </motion.h2>

          <motion.p
            className="mt-5 text-[15px] leading-[1.65]"
            style={{ color: INK_DIM }}
            {...reveal(0.08)}
          >
            No tiers and no upsells. The same four things on every order.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          {DELIVERABLES.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="rounded-2xl p-7 md:p-8 flex flex-col gap-4"
                style={{ backgroundColor: SURFACE, border: `1px solid ${HAIRLINE}` }}
                {...reveal((i % 2) * 0.08 + Math.floor(i / 2) * 0.06, 26)}
                whileHover={reduce ? undefined : { y: -5 }}
                transition={SPRING}
              >
                <span
                  className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: CREAM, color: BROWN }}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </span>

                <h3
                  style={{
                    fontFamily: DISPLAY,
                    fontWeight: 400,
                    fontSize: "1.25rem",
                    lineHeight: 1.2,
                    color: CREAM,
                  }}
                >
                  {item.title}
                </h3>

                <p
                  className="text-[14px] leading-[1.7]"
                  style={{ color: "rgba(229,225,212,0.72)", fontFamily: BODY }}
                >
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
