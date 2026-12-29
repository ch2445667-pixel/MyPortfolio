import { motion } from "motion/react";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { CONTACT, SOCIALS } from "../tokens";
import { EASE_OUT, Reveal } from "./reveal";

/**
 * Closing CTA + footer. The CTA is the centred headline and subline on the
 * ink surface; the gradient bottom bar carries the contact buttons
 * (WhatsApp + email), the social links and the legal row. The footer is also
 * the page's #contact target, so the navbar "Contact" link and the Work
 * banner CTA scroll straight here.
 */
export function FooterSection() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="on-light w-full bg-ink font-body text-white"
    >
      <div className="footer-cta mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 pb-12 pt-16 text-center sm:px-6 md:pb-16 md:pt-24">
        <Reveal>
          <h2
            id="contact-heading"
            className="mx-auto max-w-[18ch] text-balance font-display text-[clamp(2.1rem,5.4vw,4rem)] font-normal leading-[1.06] text-white"
          >
            Your next video deserves the click.
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mx-auto mt-4 max-w-[46ch] text-pretty text-[14px] leading-[1.5] text-white-muted md:text-[15px]">
            Send me your video topic. I&apos;ll design a thumbnail that gives
            viewers a reason to press play.
          </p>
        </Reveal>
      </div>

      <div className="footer-bar on-dark bg-gradient-brand text-white">
        <div className="mx-auto w-full max-w-[1200px] px-5 pb-6 pt-8 sm:px-6 md:px-12 md:pb-7 md:pt-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center"
          >
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-[0.9rem] font-semibold text-ink transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white/90 active:scale-[0.98] sm:gap-2.5 sm:px-6"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
              Message me on WhatsApp
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>

            <a
              href={CONTACT.emailHref}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/50 px-5 text-[0.9rem] font-medium text-white transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-ink active:scale-[0.98] sm:gap-2.5 sm:px-6"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden />
              Send me an email
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          </motion.div>

          <nav
            aria-label="Social profiles"
            className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:mt-7 sm:gap-x-5"
          >
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer me"
                className="group inline-flex min-h-11 min-w-11 items-center justify-center gap-1 px-1 text-[0.85rem] font-medium text-white-muted transition-colors hover:text-white"
              >
                {social.name}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  &uarr;
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-3 flex flex-col items-start justify-between gap-1.5 border-t border-white/20 pt-4 text-[0.78rem] text-white-muted sm:flex-row sm:items-center">
            <span>&copy; 2026 Tanzeelgfx</span>
            <span>Designed and built by Tanzeel</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
