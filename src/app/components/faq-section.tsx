import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useParallax } from "../use-parallax";
import { EASE, reveal } from "../motion";

const CREAM = "#E5E1D4";
const BROWN = "#3F1C1A";
const INK_DIM = "rgba(63,28,26,0.72)";
const HAIRLINE = "rgba(63,28,26,0.16)";
const DISPLAY = "'Coconat', sans-serif";
const BODY = "'Manrope', sans-serif";

const FAQS = [
  {
    question: "What if I don't like the first concept?",
    answer:
      "Revisions are included until you're happy, with no extra fee for changes. If the direction is genuinely wrong I'll scrap it and start fresh rather than patch something that isn't working.",
  },
  {
    question: "Do you sign an NDA for unreleased videos?",
    answer:
      "Yes, and I'm happy to do it before you send anything. Unreleased videos, embargoes and channel names stay between us, and I never publish client work without explicit permission.",
  },
  {
    question: "What file formats do I receive?",
    answer:
      "Layered, editable source files at full resolution, so you can change text or swap images without coming back to me. You also get ready-to-upload exports at YouTube's 16:9 spec.",
  },
  {
    question: "Can you match my channel's existing style?",
    answer:
      "Send three or four thumbnails you're happy with and I'll match the grid, colour treatment and typography, so the new one looks native to your channel rather than dropped in.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "As many as you need within the same brief. I only count something as a revision if the goal changes. If you decide the whole direction is wrong, that's a redraw, and it doesn't count against you.",
  },
];

export function FaqSection() {
  const reduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, y } = useParallax(28, reduce);

  return (
    <section
      id="faq"
      ref={ref}
      className="w-full px-6 md:px-12 py-20 md:py-28"
      style={{ backgroundColor: CREAM }}
    >
      <motion.div className="w-full max-w-[760px] mx-auto" style={{ y }}>
        <motion.h2
          className="mb-5"
          style={{
            fontFamily: DISPLAY,
            fontWeight: 400,
            fontSize: "clamp(1.7rem, 3.6vw, 2.5rem)",
            lineHeight: 1.05,
            color: BROWN,
          }}
          {...reveal(0)}
        >
          Questions before you order
        </motion.h2>

        <motion.p
          className="mb-10 md:mb-12 text-[15px] leading-[1.65] max-w-[46ch]"
          style={{ color: INK_DIM, fontFamily: BODY }}
          {...reveal(0.07)}
        >
          The things people usually want to know before sending a brief.
        </motion.p>

        <div className="flex flex-col">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <motion.div
                key={item.question}
                style={{ borderTop: `1px solid ${HAIRLINE}` }}
                {...reveal(i * 0.05, 18)}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start gap-5 py-5 md:py-6 text-left cursor-pointer"
                  >
                    <span
                      className="flex-shrink-0 text-[20px] leading-none mt-1 transition-transform duration-300"
                      style={{
                        color: BROWN,
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                      aria-hidden
                    >
                      +
                    </span>
                    <span
                      className="flex-1 transition-colors duration-200"
                      style={{
                        fontFamily: DISPLAY,
                        fontWeight: 400,
                        fontSize: "clamp(1.02rem, 1.5vw, 1.18rem)",
                        lineHeight: 1.3,
                        color: BROWN,
                        opacity: isOpen ? 1 : 0.78,
                      }}
                    >
                      {item.question}
                    </span>
                  </button>
                </h3>

                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={
                    reduce ? { duration: 0 } : { duration: 0.34, ease: EASE }
                  }
                  className="overflow-hidden"
                >
                  <p
                    className="pb-6 pl-[42px] pr-4 text-[14px] md:text-[15px] leading-[1.7] max-w-[60ch]"
                    style={{ color: INK_DIM, fontFamily: BODY }}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <div style={{ borderTop: `1px solid ${HAIRLINE}` }} aria-hidden />
      </motion.div>
    </section>
  );
}
