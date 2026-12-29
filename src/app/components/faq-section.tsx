import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_OUT, Reveal } from "./reveal";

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
  const prefersReducedMotion = useReducedMotion();
  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.25, 1, 0.5, 1] as const };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="on-dark w-full bg-pattern-gradient px-5 py-20 font-body text-white sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto w-full max-w-[820px]">
        <Reveal>
          <h2
            id="faq-heading"
            className="text-balance font-display text-[clamp(2rem,4.2vw,2.9rem)] font-normal leading-[1.05] text-white"
          >
            Frequently asked questions
          </h2>
          <p className="mt-4 max-w-[48ch] text-pretty text-[1rem] leading-[1.55] text-white-muted md:mt-5 md:text-[1.05rem]">
            The things people usually want to know before sending a brief.
          </p>
        </Reveal>

        <div className="mt-9 border-t border-dashed border-white/30 md:mt-12">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            const triggerId = `faq-trigger-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: EASE_OUT,
                }}
                className="border-b border-dashed border-white/30"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-[64px] w-full items-start gap-4 py-5 text-left md:gap-5 md:py-6"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center text-[24px] leading-none text-white transition-transform duration-300 motion-reduce:transition-none ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      +
                    </span>
                    <span className="flex-1 text-balance font-display text-[1.08rem] font-normal leading-[1.3] text-white md:text-[1.22rem]">
                      {item.question}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className="overflow-hidden"
                >
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={transition}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[64ch] pb-6 pl-11 pr-2 text-pretty text-[0.97rem] leading-[1.55] text-white-muted md:pl-12 md:text-[1rem]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
