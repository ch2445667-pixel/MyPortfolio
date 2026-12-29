import { motion } from "motion/react";
import { ArrowRight, ClipboardList, MessageCircle } from "lucide-react";
import { CONTACT, SOCIALS } from "../tokens";
import { EASE_OUT, Reveal } from "./reveal";

/**
 * Closing CTA + footer. The CTA is the centred headline, subline and contact
 * buttons (WhatsApp + "Start a project", which opens the Notion brief form in
 * a new tab) on the ink surface; the social links and legal row live in a
 * separate gradient bottom bar. The footer is also the page's #contact target.
 */
export function FooterSection() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="on-light w-full bg-ink bg-pattern-light font-body text-white"
    >
      <div className="footer-cta mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 pb-14 pt-16 text-center sm:px-6 md:pb-20 md:pt-24">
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

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
          className="mt-7 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row md:mt-9"
        >
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-brand px-5 text-[0.9rem] font-medium text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.98] sm:gap-2.5 sm:px-6"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
            Message me on WhatsApp
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>

          <a
            href={CONTACT.briefHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-[0.9rem] font-medium text-white transition-[background-color,border-color,transform] hover:border-white/40 hover:bg-white/20 active:scale-[0.98] sm:gap-2.5 sm:px-6"
          >
            <ClipboardList className="h-4 w-4 shrink-0" aria-hidden />
            Start a project
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        </motion.div>
      </div>

      <div className="footer-bar on-dark bg-pattern-gradient text-white">
        <div className="mx-auto w-full max-w-[1200px] px-5 pb-5 pt-4 sm:px-6 md:px-12 md:pb-6 md:pt-6">
          <div className="footer-bottom-row flex flex-col items-center gap-1 text-[0.78rem] text-white-muted lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4">
            <span>&copy; 2027 Tanzeelgfx</span>

            <nav
              aria-label="Social profiles"
              className="flex flex-wrap items-center justify-center gap-x-1 sm:gap-x-2"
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

            <span className="lg:justify-self-end lg:text-right">
              Designed and built by Tanzeel
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
