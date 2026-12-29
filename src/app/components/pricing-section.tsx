import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { whatsappHrefFor } from "../tokens";
import { EASE_OUT, Reveal } from "./reveal";

/**
 * Pricing: a gradient band with rounded bottom corners sits on the ink
 * surface (the same blue-to-ink transition the rest of the page uses), and
 * the three white plan cards overlap its lower edge. Each "Get started"
 * button opens WhatsApp with a draft naming that package.
 */
const PLANS = [
  {
    name: "Single Thumbnail",
    price: "$49",
    unit: "USD",
    description:
      "One video, one scroll-stopping thumbnail. Ideal for testing a new style or a one-off upload.",
    features: [
      "1 custom thumbnail",
      "24-hour delivery",
      "Unlimited revisions",
      "Layered source files",
      "Ready-to-upload 16:9 export",
    ],
    featured: false,
  },
  {
    name: "Creator Pack",
    price: "$129",
    unit: "USD",
    description:
      "Three thumbnails with one consistent look, so your channel grid feels intentional.",
    features: [
      "3 custom thumbnails",
      "24-hour delivery per thumbnail",
      "Unlimited revisions",
      "Layered source files",
      "Thumbnail A/B variant",
      "Priority scheduling",
    ],
    featured: true,
  },
  {
    name: "Channel Partner",
    price: "$349",
    unit: "USD / month",
    description:
      "Ongoing thumbnail support for creators who publish every week. Booked like a partner, not a one-off.",
    features: [
      "8 custom thumbnails a month",
      "24-hour delivery",
      "Unlimited revisions",
      "Layered source files",
      "Thumbnail A/B variants",
      "First slot on the calendar",
    ],
    featured: false,
  },
] as const;

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="on-light relative w-full bg-ink bg-pattern-light font-body text-white"
    >
      <div className="on-dark w-full rounded-b-[2rem] bg-pattern-gradient px-5 pb-28 pt-20 text-center md:rounded-b-[3rem] md:pb-44 md:pt-28">
        <div className="mx-auto w-full max-w-[1160px]">
          <Reveal>
            <h2
              id="pricing-heading"
              className="mx-auto whitespace-nowrap font-display text-[clamp(1.2rem,5.9vw,3.25rem)] font-normal leading-[1.05] text-white"
            >
              Simple &amp; Transparent Pricing
            </h2>
            <p className="mx-auto mt-4 max-w-[52ch] text-pretty text-[1rem] leading-[1.55] text-white-muted md:mt-5 md:text-[1.05rem]">
              Pick the package that fits your upload schedule. No hidden fees or
              surprises, just thumbnails built to earn the click.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-7 flex justify-center md:mt-8">
            <p className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[0.82rem] font-medium leading-[1.4] text-white">
              Unlimited revisions and 24-hour delivery on every plan
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-5 pb-20 sm:px-6 md:px-12 md:pb-28">
        <ul
          className="-mt-20 grid list-none grid-cols-1 items-stretch gap-5 p-0 md:-mt-36 lg:grid-cols-3 lg:gap-6"
          aria-label="Thumbnail design packages"
        >
          {PLANS.map((plan, index) => {
            return (
              <motion.li
                key={plan.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: 0.08 + index * 0.08,
                  ease: EASE_OUT,
                }}
                className={`mx-auto flex w-full max-w-[540px] flex-col rounded-[1.75rem] bg-white p-6 text-ink md:p-8 lg:mx-0 lg:max-w-none lg:p-7 ${
                  plan.featured
                    ? "shadow-[0_28px_64px_rgba(6,10,40,0.45)]"
                    : "shadow-[0_16px_40px_rgba(6,10,40,0.22)]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[1.45rem] font-normal leading-[1.15] text-ink">
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span className="shrink-0 rounded-full bg-gradient-brand px-3 py-1 text-[0.72rem] font-semibold text-white">
                      Most popular
                    </span>
                  )}
                </div>

                <p className="mt-2.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                  <span className="font-display text-[2.3rem] font-normal leading-none tracking-[-0.01em] text-ink tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-[0.78rem] font-semibold text-ink-muted">
                    {plan.unit}
                  </span>
                </p>

                <p className="mt-3 min-h-[4.4rem] text-pretty text-[0.94rem] leading-[1.55] text-ink-muted">
                  {plan.description}
                </p>

                <ul className="mb-7 flex flex-col gap-2.5 border-t border-ink/10 pt-5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[0.9rem] leading-[1.4] text-ink"
                    >
                      <span className="mt-px inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappHrefFor(
                    `Hi Tanzeel, I'd like the ${plan.name} package for my thumbnails.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-[0.9rem] font-semibold transition-[background-color,color,border-color,filter,transform] active:scale-[0.98] ${
                    plan.featured
                      ? "bg-gradient-brand text-white hover:brightness-110"
                      : "border border-ink/20 bg-white text-ink hover:border-transparent hover:bg-gradient-brand hover:text-white"
                  }`}
                >
                  Get started
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
