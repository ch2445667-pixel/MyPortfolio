import { useState } from "react";
import { motion } from "motion/react";
import { useParallax } from "../use-parallax";

const CREAM = "#E5E1D4";
const BROWN = "#3F1C1A";
const BORDER = "rgba(229,225,212,0.14)";
const INK_DIM_FAQ = "rgba(229,225,212,0.72)";
const DISPLAY = "'Coconat', sans-serif";
const BODY = "'Manrope', sans-serif";

const bounce = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

const FAQS = [
  {
    question: "What if I don't like the first concept?",
    answer:
      "Revisions are included until you're happy - there's no \"final answer\" pressure and no extra fee for changes. If the direction is genuinely wrong, I'll scrap it and start fresh rather than patch something that isn't working.",
  },
  {
    question: "Do you sign an NDA for unreleased videos?",
    answer:
      "Yes, and I'm happy to do it before you send anything. Unreleased videos, embargoes and channel names stay between us - I never publish client work without explicit permission.",
  },
  {
    question: "What file formats do I receive?",
    answer:
      "Layered, editable source files at full resolution, so you can change text or swap images yourself without coming back to me. You also get ready-to-upload exports at YouTube's 16:9 spec.",
  },
  {
    question: "Can you match my channel's existing thumbnail style?",
    answer:
      "Yes. Send three or four thumbnails you're happy with and I'll match the grid, color, and type treatment so the new one looks native to your channel rather than dropped in from somewhere else.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "Unlimited within the same brief. I only count it as a revision if the goal changes. If you decide the whole direction is wrong, that's a redraw, not a revision, and it doesn't count against you.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, y } = useParallax(40);

  return (
    <section
      id="faq"
      ref={ref}
      className="w-full px-4 md:px-8 py-16 md:py-24"
      style={{ backgroundColor: BROWN }}
    >
      <motion.div className="w-full max-w-[820px] mx-auto" style={{ y }}>
        {/* Header */}
        <motion.h2
          className="mb-4"
          style={{
            fontFamily: DISPLAY,
            fontWeight: 400,
            fontSize: "clamp(1.7rem, 3.6vw, 2.6rem)",
            lineHeight: 1.05,
            color: CREAM,
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ ...bounce, delay: 0.1 }}
        >
          Questions before you order
        </motion.h2>

        <motion.p
          className="mb-10 md:mb-12 text-[15px] leading-[1.7] max-w-[460px]"
          style={{ color: INK_DIM_FAQ, fontFamily: BODY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ ...bounce, delay: 0.18 }}
        >
          The things people usually want to know before sending a brief.
        </motion.p>

        {/* Items */}
        <div className="flex flex-col">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <motion.div
                key={item.question}
                className="border-b"
                style={{ borderColor: BORDER }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ ...bounce, delay: 0.06 * i }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start gap-5 py-5 text-left cursor-pointer"
                >
                  <span
                    className="flex-shrink-0 text-[22px] leading-none mt-1.5 transition-transform duration-300"
                    style={{
                      color: CREAM,
                      transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                    aria-hidden
                  >
                    +
                  </span>
                  <span
                    className="flex-1"
                    style={{
                      fontFamily: DISPLAY,
                      fontWeight: 400,
                      fontSize: "clamp(1.02rem, 1.5vw, 1.2rem)",
                      lineHeight: 1.3,
                      color: CREAM,
                    }}
                  >
                    {item.question}
                  </span>
                </button>

                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.32, ease: [0.25, 1, 0.5, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className="pb-6 pl-[42px] pr-4 text-[14px] md:text-[15px] leading-[1.7] max-w-[640px]"
                    style={{ color: INK_DIM_FAQ, fontFamily: BODY }}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
