import { motion } from "motion/react";
import { EASE_OUT, Reveal } from "./reveal";

const STEPS = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Tell me your topic, niche and audience. I find the angle worth clicking.",
  },
  {
    number: "02",
    title: "Research and strategy",
    description:
      "I study what's working in your niche, then plan a look that stands apart.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "One clear focal point, strong contrast and only the text that's needed.",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Your high-res thumbnail arrives within 24 hours, source files included at no extra cost.",
  },
  {
    number: "05",
    title: "Revisions",
    description:
      "Something feels off? I keep refining until you're happy to publish it.",
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="on-dark relative w-full bg-pattern-gradient px-5 py-20 font-body text-white sm:px-6 md:px-12 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1160px]">
        <Reveal className="max-w-[600px]">
          <h2
            id="process-heading"
            className="text-balance font-display text-[clamp(2.05rem,4.6vw,3.25rem)] font-normal leading-[1.05] text-white"
          >
            Simple process, serious results.
          </h2>
          <p className="mt-4 max-w-[54ch] text-pretty text-[1rem] leading-[1.55] text-white-muted md:mt-5 md:text-[1.05rem]">
            Five clear steps. You always know what&apos;s happening and what
            comes next.
          </p>
        </Reveal>

        <ol
          aria-label="Five-step thumbnail design process"
          className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-5 lg:gap-x-0"
        >
          {STEPS.map((step, index) => {
            const columnPadding =
              index === 0
                ? "lg:pl-0 lg:pr-5"
                : index === STEPS.length - 1
                  ? "lg:pl-5 lg:pr-0"
                  : "lg:px-5";

            return (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.09,
                  ease: EASE_OUT,
                }}
                className={`relative border-t border-dashed border-white/30 pb-7 pt-7 last:pb-0 lg:pb-0 lg:pt-9 ${columnPadding}`}
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.15 + index * 0.09,
                    ease: EASE_OUT,
                  }}
                  className={`absolute top-0 hidden h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white ring-4 ring-[#4559f6] lg:block ${
                    index === 0 ? "lg:left-0" : "lg:left-5"
                  }`}
                />

                <span className="block font-display text-[1.55rem] leading-none text-white md:text-[1.65rem]">
                  {step.number}
                </span>
                <h3 className="mt-3 text-balance font-display text-[1.25rem] font-normal leading-[1.2] text-white md:text-[1.3rem]">
                  {step.title}
                </h3>
                <p className="mt-2 text-pretty text-[0.95rem] leading-[1.55] text-white-muted">
                  {step.description}
                </p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
