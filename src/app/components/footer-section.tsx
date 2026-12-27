import { ArrowUp, ArrowUpRight } from "lucide-react";
import logoImg from "../../assets/brand/pfp.jpg";
import { SOCIALS } from "../tokens";

export function FooterSection() {
  return (
    <footer className="on-dark w-full bg-brown px-5 py-10 font-body text-cream sm:px-6 md:px-12 md:py-12">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div className="flex items-start gap-3.5">
            <img
              src={logoImg}
              alt=""
              width={44}
              height={44}
              draggable={false}
              className="h-11 w-11 shrink-0 rounded-full object-cover object-[50%_30%]"
            />
            <div>
              <p className="font-display text-[1.35rem] leading-none text-cream">
                Tanzeelgfx
              </p>
              <p className="mt-2 max-w-[38ch] text-pretty text-[0.92rem] leading-[1.65] text-cream-muted">
                YouTube thumbnail design by Muhammad Tanzeel. Working with
                creators worldwide.
              </p>
            </div>
          </div>

          <nav aria-label="Social profiles" className="min-w-0">
            <ul className="flex flex-wrap gap-2">
              {SOCIALS.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-line-cream-strong px-4 text-[0.86rem] font-medium text-cream transition-colors hover:bg-cream hover:text-brown"
                  >
                    {social.name}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-9 flex flex-col gap-3 border-t border-line-cream pt-6 text-[0.82rem] leading-[1.6] text-cream-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 Tanzeelgfx. Designed and built by Tanzeel.
          </p>
          <a
            href="#hero"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full font-medium text-cream transition-colors hover:text-cream-muted"
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
