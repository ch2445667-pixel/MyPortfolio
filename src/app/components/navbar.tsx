import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import logoImg from "../../assets/brand/pfp.jpg";

const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "why", label: "Why" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = ["hero", ...NAV_LINKS.map((link) => link.id)] as const;

/**
 * Top bar: a brown rounded-rectangle bar resting on a cream strip, with the
 * logo + wordmark on the left, section links across the middle and a cream
 * "Hire me" button on the right. It sits in normal flow at the top of the
 * page (not fixed or sticky), so it scrolls away with the page instead of
 * following the reader.
 */
export function Navbar() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Scrollspy: marks the section the reader is in whenever the bar is in
  // view (for example after scrolling back up or jumping to the top).
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.38;
      let current = "hero";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        current = "contact";
      }

      const next = current === "hero" ? null : current;
      setActiveSection((previous) => (previous === next ? previous : next));
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Mobile menu: Escape, outside click, and widening to desktop all close it.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    const desktop = window.matchMedia("(min-width: 768px)");
    const onBreakpoint = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="w-full bg-cream px-3 py-3 font-body sm:px-5 sm:py-4 md:px-6">
      <div
        ref={headerRef}
        className="navbar-bar on-dark mx-auto w-full max-w-[1200px] rounded-[16px] bg-brown text-cream sm:rounded-[18px] md:rounded-[20px]"
      >
        <nav
          aria-label="Primary"
          className="px-2.5 py-2 sm:px-3.5 sm:py-2.5 md:px-4 md:py-3"
        >
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <a
              href="#hero"
              onClick={closeMenu}
              aria-label="Tanzeelgfx, back to top"
              className="flex min-h-11 min-w-11 shrink-0 items-center gap-2 rounded-[10px] text-cream"
            >
              <img
                src={logoImg}
                alt=""
                width={44}
                height={44}
                draggable={false}
                className="h-10 w-10 rounded-[10px] object-cover object-[50%_30%] sm:h-11 sm:w-11 sm:rounded-[12px] md:h-12 md:w-12"
              />
              <span className="hidden whitespace-nowrap font-display text-[1.15rem] leading-none text-cream min-[360px]:inline sm:text-[1.35rem] md:text-[1.5rem]">
                Tanzeelgfx
              </span>
            </a>

            <ul className="hidden items-center gap-0.5 md:flex lg:gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`inline-flex min-h-11 items-center rounded-[10px] px-3 text-[0.92rem] font-medium transition-colors lg:px-4 lg:text-[0.95rem] ${
                        isActive
                          ? "text-cream underline decoration-cream/70 decoration-2 underline-offset-[9px]"
                          : "text-cream-muted hover:bg-cream/10 hover:text-cream"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <a
                href="#contact"
                onClick={closeMenu}
                className="group inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[12px] bg-cream px-3.5 text-[0.85rem] font-semibold text-brown transition-colors hover:bg-[#f2eee4] sm:min-h-12 sm:gap-2 sm:px-5 sm:text-[0.95rem]"
              >
                Hire me
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>

              <button
                ref={toggleRef}
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-line-cream-strong text-cream transition-colors hover:bg-cream hover:text-brown md:hidden"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden />
                )}
              </button>
            </div>
          </div>

          <div
            id="mobile-menu"
            className={`${menuOpen ? "block" : "hidden"} mt-2.5 border-t border-line-cream pt-2.5 md:hidden`}
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={closeMenu}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex min-h-12 items-center rounded-[12px] px-4 text-[0.98rem] font-medium transition-colors ${
                        isActive
                          ? "bg-cream/10 text-cream"
                          : "text-cream-muted hover:bg-cream/10 hover:text-cream"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
