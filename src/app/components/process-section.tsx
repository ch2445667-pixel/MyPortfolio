import { useState } from "react";
import { motion } from "motion/react";

const bounce = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

const STEPS = [
  {
    number: "01",
    title: "Discovery",
    description: [
      "You share your video topic, channel niche, and target audience.",
      "I dig into what's already performing in your space to find the winning angle.",
    ],
  },
  {
    number: "02",
    title: "Research & Strategy",
    description: [
      "I analyze your top competitors' thumbnails, identify CTR patterns,",
      "and map out the exact visual strategy that will make yours stand out.",
    ],
  },
  {
    number: "03",
    title: "Design",
    description: [
      "I build the thumbnail using bold contrast, magnetic focal points,",
      "and scroll-stopping text, every element placed with purpose.",
    ],
  },
  {
    number: "04",
    title: "Delivery",
    description: [
      "You receive the final high-res file within 24 hours, ready to upload.",
      "Source files included, no extra charge.",
    ],
  },
  {
    number: "05",
    title: "Revisions & Support",
    description: [
      "Not 100% happy? I revise until you are. Zero back-and-forth stress.",
      "Your satisfaction is the only finish line.",
    ],
  },
];

export function ProcessSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);

  return (
    <section
      id="process"
      className="w-full px-4 md:px-8 py-16 md:py-24"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <div className="w-full max-w-[1100px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-12 md:mb-16">
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...bounce, delay: 0.1 }}
          >
            <span
              className="text-[13px] md:text-[14px] tracking-[0.08em] mb-3 block"
              style={{ color: "#1A1A1A", fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              How it works
            </span>
            <h2
              className="tracking-[-0.02em] leading-[1.05]"
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                color: "#0279BB",
              }}
            >
              <span className="block">Simple Process</span>
              <span className="block">Serious Results</span>
            </h2>
          </motion.div>
          <motion.p
            className="max-w-[380px] text-[14px] md:text-[15px] leading-[1.7] md:pt-6"
            style={{ color: "#1A1A1A" }}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...bounce, delay: 0.2 }}
          >
            <span>{`No back-and-forth chaos. No guessing games. I follow a tight 3-step process that gets your thumbnail done fast and done right.`}</span>
          </motion.p>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-3">
          {STEPS.map((step, i) => {
            const isHovered = hoveredIndex === i;

            return (
              <motion.div
                key={step.number}
                className="relative rounded-[16px] overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ backgroundColor: "#1A1A1A" }}
                animate={{
                  backgroundColor: isHovered ? "#0279BB" : "#1A1A1A",
                }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center px-5 md:px-8 py-5 md:py-6">
                  {/* Orange accent line (visible when NOT hovered) */}
                  <motion.div
                    className="w-[4px] rounded-full self-stretch mr-5 md:mr-7 flex-shrink-0"
                    animate={{
                      backgroundColor: isHovered ? "rgba(255,255,255,0.4)" : "#FFFFFF",
                    }}
                    transition={{ duration: 0.35 }}
                  />

                  {/* Number */}
                  <motion.span
                    className="text-[32px] md:text-[42px] tracking-[-0.02em] mr-4 md:mr-6 flex-shrink-0"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800 }}
                    animate={{ color: "#FFFFFF" }}
                    transition={{ duration: 0.35 }}
                  >
                    {step.number}
                  </motion.span>

                  {/* Title */}
                  <motion.span
                    className="text-[16px] md:text-[20px] tracking-[-0.01em] flex-shrink-0"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700 }}
                    animate={{ color: "#FFFFFF" }}
                    transition={{ duration: 0.35 }}
                  >
                    {step.title}
                  </motion.span>

                  {/* Description */}
                  <motion.p
                    className="hidden md:block ml-auto text-[13px] md:text-[14px] leading-[1.6] max-w-[420px] text-right"
                    animate={{ color: "rgba(255,255,255,0.9)" }}
                    transition={{ duration: 0.35 }}
                  >{step.description.map((line, idx) => (<span key={idx}>{line} </span>))}</motion.p>
                </div>

                {/* Mobile description */}
                <motion.p
                  className="block md:hidden px-5 pb-4 text-[13px] leading-[1.6]"
                  animate={{ color: "rgba(255,255,255,0.9)" }}
                  transition={{ duration: 0.35 }}
                >{step.description.map((line, idx) => (<span key={idx}>{line} </span>))}</motion.p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}