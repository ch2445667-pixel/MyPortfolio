const REASONS = [
  {
    number: "01",
    title: "Strategy before design",
    description:
      "I study your niche before I open the design software. You get a plan, not a guess.",
  },
  {
    number: "02",
    title: "Made for your channel",
    description:
      "No templates. Your thumbnail fits your brand, your audience and your style.",
  },
  {
    number: "03",
    title: "Revisions until it's right",
    description:
      "No extra fees and no pressure to settle for a version you don't love.",
  },
  {
    number: "04",
    title: "Straight answers",
    description:
      "If an idea won't work, I'll tell you why and suggest a better one.",
  },
];

export function WhySection() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="on-light relative w-full bg-ink px-5 py-20 font-body text-white sm:px-6 md:px-12 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1160px]">
        <div className="max-w-[620px]">
          <h2
            id="why-heading"
            className="text-balance font-display text-[clamp(2.05rem,4.6vw,3.25rem)] font-normal leading-[1.05] text-white"
          >
            Why creators keep coming back
          </h2>
          <p className="mt-4 max-w-[54ch] text-pretty text-[1rem] leading-[1.55] text-white-muted md:mt-5 md:text-[1.05rem]">
            A good-looking thumbnail isn&apos;t enough. It has to give the right
            viewer a reason to click.
          </p>
        </div>

        <div className="mt-11 grid grid-cols-1 gap-x-12 gap-y-9 md:mt-14 md:grid-cols-2 md:gap-x-14 md:gap-y-12">
          {REASONS.map((reason) => (
            <div
              key={reason.number}
              className="border-t border-white/15 pt-6 md:pt-7"
            >
              <span className="block text-[0.83rem] font-semibold tabular-nums tracking-[0.14em] text-white-muted">
                {reason.number}
              </span>
              <h3 className="mt-3 text-balance font-display text-[clamp(1.25rem,1.8vw,1.55rem)] font-normal leading-[1.2] text-white">
                {reason.title}
              </h3>
              <p className="mt-2.5 max-w-[48ch] text-pretty text-[0.98rem] leading-[1.55] text-white-muted md:text-[1rem]">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
