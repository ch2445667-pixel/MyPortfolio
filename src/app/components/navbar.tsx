import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logoImg from "../../assets/brand/pfp.jpg";

const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "why", label: "Why" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = ["hero", ...NAV_LINKS.map((link) => link.id)] as const;

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Scrollspy: the nav stays fixed, so it needs to say where the reader is.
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
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-4">
      <div
        ref={headerRef}
        className="on-light mx-auto w-full max-w-[960px] rounded-[26px] border border-line-dark bg-cream font-body text-brown shadow-[0_12px_36px_rgba(63,28,26,0.22)] md:rounded-full"
      >
        <nav aria-label="Primary" className="px-2 py-2">
          <div className="flex items-center justify-between gap-2">
            <a
              href="#hero"
              onClick={closeMenu}
              aria-label="Tanzeelgfx, back to top"
              className="flex min-h-11 shrink-0 items-center gap-2 rounded-full pl-0.5 pr-2 font-display text-[1.05rem] leading-none text-brown"
            >
              <img
                src={logoImg}
                alt=""
                width={40}
                height={40}
                draggable={false}
                className="h-10 w-10 rounded-full object-cover object-[50%_30%]"
              />
              <span className="hidden min-[360px]:inline">Tanzeelgfx</span>
            </a>

            <ul className="hidden items-center gap-0.5 md:flex">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`inline-flex min-h-11 items-center rounded-full px-3 text-[0.9rem] font-medium transition-colors ${
                        isActive
                          ? "bg-brown text-cream"
                          : "text-ink-muted hover:bg-brown/5 hover:text-brown"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex shrink-0 items-center gap-1.5">
              <a
                href="#contact"
                onClick={closeMenu}
                className="inline-flex min-h-11 items-center justify-center gap-1 rounded-full bg-brown px-4 text-[0.875rem] font-semibold text-cream transition-colors hover:bg-[#572825] sm:px-5"
              >
                Hire me
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>

              <button
                ref={toggleRef}
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-dark-strong text-brown transition-colors hover:bg-brown hover:text-cream md:hidden"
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
            className={`${menuOpen ? "block" : "hidden"} mt-2 border-t border-line-dark pt-2 md:hidden`}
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
                      className={`flex min-h-12 items-center rounded-2xl px-4 text-[0.98rem] font-medium transition-colors ${
                        isActive
                          ? "bg-brown text-cream"
                          : "text-ink-muted hover:bg-brown/5 hover:text-brown"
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
