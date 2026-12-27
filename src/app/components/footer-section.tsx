import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { CONTACT, SOCIALS } from "../tokens";

/**
 * Closing CTA + footer: the original centred footer layout (headline,
 * subline, two contact buttons, social text links, legal row) set on the
 * brand brown instead of cream. It is also the page's #contact target, so the
 * navbar "Contact" link and the Work banner CTA scroll straight here.
 */
export function FooterSection() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="on-dark w-full border-t border-line-cream bg-brown px-5 pb-6 pt-16 font-body text-cream sm:px-6 md:px-12 md:pb-8 md:pt-24"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
        <h2
          id="contact-heading"
          className="max-w-[18ch] text-balance font-display text-[clamp(2.1rem,5.4vw,4rem)] font-normal leading-[1.06] text-cream"
        >
          Ready for a thumbnail that gets clicked?
        </h2>

        <p className="mt-4 max-w-[46ch] text-pretty text-[14px] leading-[1.65] text-cream-muted md:text-[15px]">
          Send me your video topic and let&apos;s build a thumbnail that makes
          people stop scrolling and press play.
        </p>

        <div className="mt-7 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row md:mt-9">
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cream px-5 text-[0.9rem] font-medium text-brown transition-colors hover:bg-[#f2eee4] sm:gap-2.5 sm:px-6"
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
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-cream-strong px-5 text-[0.9rem] font-medium text-cream transition-colors hover:bg-cream hover:text-brown sm:gap-2.5 sm:px-6"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden />
            Send me an email
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        </div>

        <nav
          aria-label="Social profiles"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:gap-x-5 md:mt-10"
        >
          {SOCIALS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer me"
              className="group inline-flex min-h-11 min-w-11 items-center justify-center gap-1 px-1 text-[0.85rem] font-medium text-cream-muted transition-colors hover:text-cream"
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

        <div className="mt-9 flex w-full flex-col items-start justify-between gap-1.5 border-t border-line-cream pt-5 text-[0.78rem] text-cream-muted sm:flex-row sm:items-center md:mt-11">
          <span>&copy; 2026 Tanzeelgfx</span>
          <span>Designed and built by Tanzeel</span>
        </div>
      </div>
    </footer>
  );
}
