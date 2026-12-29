import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import logoImg from "../../assets/brand/pfp.jpg";
import { EASE_OUT } from "./reveal";

const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "why", label: "Why me" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
] as const;

// "contact" (the footer CTA) is tracked for scrollspy only, not shown as a
// link, so no nav item stays underlined once the reader reaches it.
const SECTION_IDS = [
  "hero",
  ...NAV_LINKS.map((link) => link.id),
  "contact",
] as const;

/**
 * Top bar: a compact white rounded-rectangle bar resting on the gradient hero
 * (the header itself is transparent, so the hero colour runs to the top of
 * the page). Logo + wordmark sit on the left, section links across the
 * middle and a gradient "Let's work" button on the right. It is positioned
 * absolutely at the top of the page (not fixed or sticky), so it scrolls
 * away with the hero instead of following the reader.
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
    <header className="absolute inset-x-0 top-0 z-40 px-4 pt-6 sm:px-6 sm:pt-8 md:pt-9">
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="navbar-bar on-white mx-auto w-full max-w-[960px] rounded-[10px] bg-white text-ink shadow-[0_12px_32px_rgba(0,0,0,0.25)] sm:rounded-[12px]"
      >
        <nav
          aria-label="Primary"
          className="px-2.5 py-2 sm:px-3 sm:py-2.5 md:px-3.5"
        >
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <a
              href="#hero"
              onClick={closeMenu}
              aria-label="Tanzeelgfx, back to top"
              className="flex min-h-11 min-w-11 shrink-0 items-center gap-1.5 rounded-[8px] text-ink sm:gap-2"
            >
              <img
                src={logoImg}
                alt=""
                width={44}
                height={44}
                draggable={false}
                className="h-10 w-10 rounded-[8px] object-cover object-[50%_30%] sm:h-11 sm:w-11 sm:rounded-[10px]"
              />
              <span className="hidden -mb-[0.22em] whitespace-nowrap bg-gradient-brand bg-clip-text pb-[0.22em] font-display text-[1.1rem] leading-none text-transparent min-[360px]:inline-block sm:text-[1.3rem]">
                Tanzeelgfx
              </span>
            </a>

            <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`inline-flex min-h-11 items-center rounded-[8px] px-3 text-[0.9rem] font-medium transition-colors lg:px-3.5 lg:text-[0.92rem] ${
                        isActive
                          ? "text-ink"
                          : "text-ink-muted hover:bg-ink/5 hover:text-ink"
                      }`}
                    >
                      <span className="relative">
                        {link.label}
                        {isActive && (
                          <motion.span
                            layoutId="nav-active"
                            aria-hidden="true"
                            className="absolute inset-x-0 -bottom-[9px] h-0.5 rounded-full bg-ink"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 34,
                            }}
                          />
                        )}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <a
                href="#contact"
                onClick={closeMenu}
                className="group inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[8px] bg-gradient-brand px-3.5 text-[0.85rem] font-semibold text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.97] sm:gap-2 sm:px-5 sm:text-[0.9rem]"
              >
                Let&apos;s work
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
                className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-ink/25 text-ink transition-[color,background-color,border-color,transform] hover:border-transparent hover:bg-gradient-brand hover:text-white active:scale-95 md:hidden"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {menuOpen && (
              <motion.div
                key="mobile-menu"
                id="mobile-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.26, ease: EASE_OUT }}
                className="overflow-hidden md:hidden"
              >
                <div className="mt-2.5 border-t border-ink/10 pb-1 pt-2.5">
                  <ul className="flex flex-col gap-1">
                    {NAV_LINKS.map((link) => {
                      const isActive = activeSection === link.id;
                      return (
                        <li key={link.id}>
                          <a
                            href={`#${link.id}`}
                            onClick={closeMenu}
                            aria-current={isActive ? "location" : undefined}
                            className={`flex min-h-12 items-center rounded-[10px] px-4 text-[0.98rem] font-medium transition-colors ${
                              isActive
                                ? "bg-gradient-brand text-white"
                                : "text-ink-muted hover:bg-ink/5 hover:text-ink"
                            }`}
                          >
                            {link.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.div>
    </header>
  );
}
