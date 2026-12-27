import { ArrowRight, Check, Mail, MessageCircle } from "lucide-react";
import { CONTACT } from "../tokens";

// Every line here is an existing, factual promise from the Process / FAQ copy.
const INCLUDED = [
  "A/B testing included",
  "Unlimited revisions within the same brief",
  "Layered, editable source files at no extra cost",
  "Final high-res file within 24 hours",
  "NDA available for unreleased videos",
];

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="on-light w-full bg-cream px-5 py-20 font-body text-brown sm:px-6 md:px-12 md:py-28"
    >
      <div className="mx-auto flex w-full max-w-[1040px] flex-col items-center text-center">
        <h2
          id="contact-heading"
          className="max-w-[17ch] text-balance font-display text-[clamp(2.3rem,5.6vw,4.25rem)] font-normal leading-[1.04] text-brown"
        >
          Ready for a thumbnail that gets clicked?
        </h2>

        <p className="mt-4 max-w-[48ch] text-pretty text-[1.02rem] leading-[1.7] text-ink-muted md:mt-5 md:text-[1.09rem]">
          Send me your video topic and let&apos;s build a thumbnail that makes
          people stop scrolling and press play.
        </p>

        <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center md:mt-8">
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-brown px-7 py-3 text-[0.95rem] font-semibold text-cream transition-colors hover:bg-[#572825]"
          >
            <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden />
            Message me on WhatsApp
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden
            />
          </a>

          <a
            href={CONTACT.emailHref}
            className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border-2 border-line-dark-strong bg-transparent px-7 py-3 text-[0.95rem] font-semibold text-brown transition-colors hover:bg-brown hover:text-cream"
          >
            <Mail className="h-[18px] w-[18px] shrink-0" aria-hidden />
            Send me an email
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden
            />
          </a>
        </div>

        <p className="mt-5 flex flex-col items-center gap-0.5 text-[0.94rem] leading-[1.6] text-ink-muted sm:flex-row sm:gap-2">
          <span>Prefer email? Write to</span>
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex min-h-11 items-center font-semibold text-brown underline decoration-line-dark-strong underline-offset-4 transition-colors hover:decoration-brown"
          >
            {CONTACT.email}
          </a>
        </p>

        <ul
          aria-label="What is included"
          className="mt-9 grid w-full max-w-[780px] grid-cols-1 gap-x-8 gap-y-3 border-t border-line-dark pt-7 text-left sm:grid-cols-2 md:mt-10"
        >
          {INCLUDED.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-pretty text-[0.95rem] leading-[1.6] text-ink-muted"
            >
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brown text-cream">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
