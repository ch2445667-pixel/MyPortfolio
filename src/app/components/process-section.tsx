import { useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useParallax } from "../use-parallax";

const bounce = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

const BROWN = "#3F1C1A";
const CREAM = "#E5E1D4";
const CREAM_DIM = "rgba(229,225,212,0.68)";
const HAIRLINE = "rgba(229,225,212,0.14)";
const DISPLAY = "'Coconat', sans-serif";
const BODY = "'Manrope', sans-serif";

const STEPS = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Tell me your video topic, niche, and audience. I look at what already works in your space and find the angle worth using.",
  },
  {
    number: "02",
    title: "Research & strategy",
    description:
      "I study your top competitors, spot the patterns behind their clicks, and plan a look that stands out from them.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Bold contrast, a clear focal point, and text that earns its place. Every element is there for a reason.",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "You get the final high-res file within 24 hours, ready to upload. Source files included at no extra cost.",
  },
  {
    number: "05",
    title: "Revisions & support",
    description:
      "Not happy yet? I revise until you are. Your thumbnail isn't done until you love it.",
  },
];

export function ProcessSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { ref, y } = useParallax(40);

  // Backdrop word drifts against the scroll for depth.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const backdropY = useSpring(useTransform(scrollYProgress, [0, 1], [70, -70]), {
    stiffness: 80,
    damping: 25,
  });

  // Subtle magnetic pull on the strip.
  const mouseX = useMotionValue(0);
  const listX = useSpring(useTransform(mouseX, [-1, 1], [-10, 10]), {
    stiffness: 140,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(
      Math.max(-1, Math.min(1, (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)))
    );
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    setHoveredIndex(null);
  };

  const litIndex = hoveredIndex ?? activeIndex;

  return (
    <section
      id="process"
      ref={ref}
      className="relative w-full px-6 md:px-12 pt-20 md:pt-28 pb-12 md:pb-16 overflow-hidden"
      style={{ backgroundColor: BROWN }}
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
          fontSize: "clamp(5rem, 20vw, 17rem)",
          lineHeight: 1,
          color: "transparent",
          WebkitTextStroke: `1.5px rgba(229,225,212,0.16)`,
        }}
      >
        PROCESS
      </motion.div>

      <motion.div className="relative w-full max-w-[1100px] mx-auto" style={{ y }}>
        {/* Header */}
        <div className="max-w-[520px] mb-12 md:mb-16">
          <motion.span
            className="block mb-4"
            style={{
              color: CREAM_DIM,
              fontFamily: BODY,
              fontWeight: 600,
              fontSize: "0.82rem",
            }}
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...bounce }}
          >
            How it works
          </motion.span>

          <motion.h2
            style={{
              fontFamily: DISPLAY,
              fontWeight: 400,
              fontSize: "clamp(1.9rem, 4.4vw, 3.1rem)",
              lineHeight: 1.05,
              color: CREAM,
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...bounce, delay: 0.1 }}
          >
            Simple process, serious results.
          </motion.h2>

          <motion.p
            className="mt-5 text-[14px] md:text-[15px] leading-[1.7]"
            style={{ color: CREAM_DIM, fontFamily: BODY }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...bounce, delay: 0.2 }}
          >
            Five steps, every order. You always know what happens next and when
            your thumbnail lands.
          </motion.p>
        </div>

        {/* Open columns, hairline dividers, spine + nodes */}
        <motion.div
          className="relative grid grid-cols-1 md:grid-cols-5"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ x: listX }}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ ...bounce, delay: 0.1 }}
        >
          {STEPS.map((step, i) => {
            const isLit = litIndex === i;

            return (
              <motion.div
                key={step.number}
                className={`relative px-6 md:px-5 pt-6 pb-8 md:pt-0 md:pb-10 ${
                  i > 0 ? "border-t md:border-t-0 md:border-l" : ""
                }`}
                style={{ borderColor: HAIRLINE }}
              >
                {/* Spine segment behind this column's node (desktop) */}
                <div
                  aria-hidden
                  className="hidden md:block absolute top-[47px] left-0 right-0 h-px"
                  style={{ backgroundColor: HAIRLINE }}
                />

                <motion.div
                  role="button"
                  tabIndex={0}
                  aria-label={`${step.number}: ${step.title}`}
                  className="flex flex-col gap-3 cursor-pointer outline-none"
                  onMouseEnter={() => setHoveredIndex(i)}
                  onFocus={() => setHoveredIndex(i)}
                  onBlur={() => setHoveredIndex(null)}
                  onClick={() => setActiveIndex(i)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ ...bounce, delay: 0.15 + i * 0.08 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Node on the spine (desktop) */}
                  <span aria-hidden className="hidden md:flex items-center h-[14px] mt-10 mb-6">
                    <motion.span
                      className="block w-3.5 h-3.5 rounded-full"
                      style={{ border: `2px solid ${CREAM}` }}
                      animate={{
                        backgroundColor: isLit ? CREAM : BROWN,
                        boxShadow: isLit
                          ? "0 0 18px rgba(229,225,212,0.9)"
                          : "0 0 0px rgba(229,225,212,0)",
                      }}
                      transition={{ duration: 0.35 }}
                    />
                  </span>

                  {/* Number */}
                  <span
                    className="text-[24px] md:text-[26px] tabular-nums leading-none"
                    style={{ fontFamily: DISPLAY, fontWeight: 400, color: CREAM }}
                  >
                    {step.number}
                  </span>

                  {/* Title */}
                  <h3
                    className="text-[17px] md:text-[19px] leading-tight"
                    style={{ fontFamily: DISPLAY, fontWeight: 400, color: CREAM }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-[12.5px] md:text-[13px] leading-[1.65]"
                    style={{ color: "rgba(229,225,212,0.66)" }}
                  >
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
