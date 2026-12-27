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
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="on-dark relative w-full bg-brown px-5 py-20 font-body text-cream sm:px-6 md:px-12 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1160px]">
        <div className="max-w-[600px]">
          <h2
            id="process-heading"
            className="text-balance font-display text-[clamp(2.05rem,4.6vw,3.25rem)] font-normal leading-[1.05] text-cream"
          >
            Simple process, serious results.
          </h2>
          <p className="mt-4 max-w-[54ch] text-pretty text-[1rem] leading-[1.7] text-cream-muted md:mt-5 md:text-[1.05rem]">
            Five steps, every order. You always know what happens next and when
            your thumbnail lands.
          </p>
        </div>

        <ol
          aria-label="Five-step thumbnail design process"
          className="mt-12 grid grid-cols-1 md:mt-16 md:grid-cols-5"
        >
          {STEPS.map((step, index) => {
            const columnPadding =
              index === 0
                ? "md:pl-0 md:pr-5"
                : index === STEPS.length - 1
                  ? "md:pl-5 md:pr-0"
                  : "md:px-5";

            return (
              <li
                key={step.number}
                className={`relative border-t border-line-cream pb-7 pt-7 last:pb-0 md:pb-0 md:pt-9 ${columnPadding}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 hidden h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-cream ring-4 ring-brown md:block ${
                    index === 0 ? "md:left-0" : "md:left-5"
                  }`}
                />

                <span className="block font-display text-[1.55rem] leading-none text-cream md:text-[1.65rem]">
                  {step.number}
                </span>
                <h3 className="mt-3 text-balance font-display text-[1.25rem] font-normal leading-[1.2] text-cream md:text-[1.3rem]">
                  {step.title}
                </h3>
                <p className="mt-2 text-pretty text-[0.95rem] leading-[1.7] text-cream-muted">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
