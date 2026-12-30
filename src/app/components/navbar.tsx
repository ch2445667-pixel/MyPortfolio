import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import logoImg from "../../assets/brand/pfp.jpg";
import { EASE_OUT } from "./reveal";
import { INTRO, shouldPlayIntro } from "../intro";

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

// Scroll geometry for the morph (px).
const MORPH_START_PX = 0; // morph begins on the very first pixel of scroll
const MORPH_RANGE_PX = 120; // fully settled as a progress bar after this much scroll
const COLLAPSE_PX = 40; // content is hidden and non-interactive once faded out

// Target geometry for the collapsed rectangular progress bar (px).
const TARGET_TOP_GAP_PX = 10;
const BAR_RADIUS_COLLAPSED_PX = 4;

interface BarMetrics {
  restHeight: number;
  targetHeight: number;
  restRadius: number;
  shiftY: number;
}

function getBarMetrics(): BarMetrics {
  if (typeof window === "undefined") {
    return { restHeight: 64, targetHeight: 16, restRadius: 12, shiftY: -26 };
  }
  const w = window.innerWidth;
  if (w < 640) {
    // Matches pt-6 (24px), h-[60px], rounded-[10px]
    return { restHeight: 60, targetHeight: 14, restRadius: 10, shiftY: TARGET_TOP_GAP_PX - 24 };
  }
  if (w < 768) {
    // Matches sm:pt-8 (32px), sm:h-16 (64px), sm:rounded-xl (12px)
    return { restHeight: 64, targetHeight: 16, restRadius: 12, shiftY: TARGET_TOP_GAP_PX - 32 };
  }
  // Matches md:pt-9 (36px), sm:h-16 (64px), sm:rounded-xl (12px)
  return { restHeight: 64, targetHeight: 16, restRadius: 12, shiftY: TARGET_TOP_GAP_PX - 36 };
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const scrollYNow = () => (typeof window === "undefined" ? 0 : window.scrollY);

function morphFor(scrollY: number) {
  return clamp01((scrollY - MORPH_START_PX) / MORPH_RANGE_PX);
}

/**
 * Top bar. At rest it is the compact white rounded card on the gradient hero
 * (logo + wordmark, section links, gradient "Let's work" button). As the
 * reader scrolls, it smoothly moves up to the top edge, compresses to a sleek
 * rectangular progress bar (not pill-shaped, not hairline-thin), and fills
 * left to right with crisp rectangular edges inside a dark glass track.
 * Scrolling back to the top expands it back into the full navigation bar.
 */
export function Navbar() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => scrollYNow() > COLLAPSE_PX);
  const [metrics, setMetrics] = useState<BarMetrics>(() => getBarMetrics());
  const playIntro = useMemo(() => shouldPlayIntro(), []);
  // While the intro plays the bar drops in near the end of the heading's
  // slide. If the visitor scrolls first, reveal it straight away instead.
  const [barShown, setBarShown] = useState(!playIntro);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const collapsedRef = useRef(collapsed);

  useEffect(() => {
    const syncMetrics = () => setMetrics(getBarMetrics());
    syncMetrics();
    window.addEventListener("resize", syncMetrics);
    return () => window.removeEventListener("resize", syncMetrics);
  }, []);

  // Direct scroll-linked MotionValues (no spring lag) so the morph and
  // progress fill move in exact 1:1 lockstep with the user's scroll position.
  const prefersReducedMotion = useReducedMotion();
  const rawProgress = useMotionValue(0);
  const morphRaw = useMotionValue(morphFor(scrollYNow()));
  const progress = rawProgress;
  const morph = morphRaw;

  // Scroll-linked morph outputs starting immediately at scroll pixel 1:
  // 1) Content fades and lifts cleanly out over the first third of the morph.
  // 2) Bar compresses in height, sharpens corners to a crisp rectangle, and
  //    glides directly up to the top edge in sync with scroll.
  // 3) Frosted glass track replaces white surface, and the flush fill +
  //    border rim share the exact same live borderRadius so the left edge
  //    stays seamlessly curved with zero dark gap or clipped corner seam.
  const barHeight = useTransform(
    morph,
    [0, 1],
    [metrics.restHeight, metrics.targetHeight]
  );
  const barRadius = useTransform(
    morph,
    [0, 1],
    [metrics.restRadius, BAR_RADIUS_COLLAPSED_PX]
  );
  const barY = useTransform(morph, [0, 1], [0, metrics.shiftY]);
  const whiteOpacity = useTransform(morph, [0, 0.55], [1, 0]);
  const glassOpacity = useTransform(morph, [0.1, 0.6], [0, 1]);
  const fillOpacity = useTransform(morph, [0.15, 0.55], [0, 1]);
  // Plain rectangular clip (no hardcoded corner radius): the wrapper's live
  // borderRadius shapes the left corners concentrically while the leading edge
  // stays razor-sharp and geometric at every scroll percentage.
  const fillClip = useTransform(
    progress,
    (value) => `inset(0 ${((1 - value) * 100).toFixed(3)}% 0 0)`
  );
  const contentOpacity = useTransform(morph, [0, 0.32], [1, 0]);
  const contentScale = useTransform(morph, [0, 0.32], [1, 0.97]);
  const contentY = useTransform(morph, [0, 0.32], [0, -6]);

  // Drop-in cue for the intro. A scroll before the cue reveals the bar at once.
  useEffect(() => {
    if (!playIntro) return;

    const timer = window.setTimeout(
      () => setBarShown(true),
      INTRO.navDelay * 1000
    );
    const revealOnScroll = () => {
      if (window.scrollY <= 8) return;
      window.clearTimeout(timer);
      setBarShown(true);
    };
    window.addEventListener("scroll", revealOnScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", revealOnScroll);
    };
  }, [playIntro]);

  // Scroll driver: progress fill, morph amount, collapsed flag and the
  // scrollspy (which section the reader is in, used when the bar is open).
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;

      const max = document.documentElement.scrollHeight - window.innerHeight;
      rawProgress.set(max > 0 ? clamp01(y / max) : 0);
      morphRaw.set(morphFor(y));

      const nextCollapsed = y > COLLAPSE_PX;
      if (nextCollapsed !== collapsedRef.current) {
        collapsedRef.current = nextCollapsed;
        setCollapsed(nextCollapsed);
      }

      if (y > 16) {
        setMenuOpen((open) => (open ? false : open));
      }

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

    const syncMotion = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      rawProgress.set(max > 0 ? clamp01(y / max) : 0);
      morphRaw.set(morphFor(y));
    };

    const onScroll = () => {
      syncMotion();
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    syncMotion();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [rawProgress, morphRaw]);

  // When the bar is a progress bar its content is invisible, so take it out
  // of the tab order and the accessibility tree until it morphs back.
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    if (collapsed) {
      el.setAttribute("inert", "");
    } else {
      el.removeAttribute("inert");
    }
  }, [collapsed]);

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

  // Mobile section links: close the panel first, then scroll. Letting the
  // browser start the anchor jump while the panel is still open trips the
  // scroll listener that closes the panel on scroll, which cancels the smooth
  // jump partway. Navigating ourselves after the close keeps the full scroll.
  const goToSection = (event: { preventDefault: () => void }, id: string) => {
    event.preventDefault();
    setMenuOpen(false);
    window.setTimeout(() => {
      window.history.pushState(null, "", `#${id}`);
      document.getElementById(id)?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }, 0);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-40 px-4 sm:px-6 ${
        collapsed ? "pointer-events-none" : ""
      }`}
    >
      {/* Subtle feathered blur along the top edge as the bar collapses. */}
      <motion.div
        aria-hidden="true"
        style={{
          opacity: glassOpacity,
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 40%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 40%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-x-0 top-0 h-14 backdrop-blur-[6px]"
      />

      <motion.div
        initial={playIntro ? { opacity: 0, y: -18 } : false}
        animate={barShown ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        className="relative mx-auto w-full max-w-[960px] pt-6 sm:pt-8 md:pt-9"
      >
        <motion.div
          style={{
            height: barHeight,
            borderRadius: barRadius,
            y: barY,
          }}
          className="navbar-bar on-white relative isolate w-full overflow-hidden text-ink shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
        >
          {/* Resting white surface. */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: whiteOpacity, borderRadius: barRadius }}
            className="absolute inset-0 bg-white"
          />

          {/* Collapsed track: soft translucent frosted glass rectangle. */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: glassOpacity, borderRadius: barRadius }}
            className="absolute inset-0 bg-[#1D1E23]/18 backdrop-blur-md"
          />

          {/* Progress fill: flush to the outer edge with matching live radius so no dark gap shows on the left while morphing. */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: fillOpacity, borderRadius: barRadius }}
            className="absolute inset-0 overflow-hidden"
          >
            <motion.div
              style={{ clipPath: fillClip }}
              className="h-full w-full bg-linear-to-r from-[#DCE4FF] to-white"
            />
          </motion.div>

          {/* Crisp glass rim drawn cleanly above the fill using the same live radius. */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: glassOpacity, borderRadius: barRadius }}
            className="pointer-events-none absolute inset-0 border border-white/38"
          />

          <motion.nav
            ref={navRef}
            aria-label="Primary"
            aria-hidden={collapsed || undefined}
            style={{
              opacity: contentOpacity,
              scale: contentScale,
              y: contentY,
            }}
            className="relative px-2.5 py-2 sm:px-3 sm:py-2.5 md:px-3.5"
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
          </motion.nav>
        </motion.div>

        <AnimatePresence initial={false}>
          {menuOpen && !collapsed && (
            <motion.div
              key="mobile-menu"
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-2 overflow-hidden rounded-[14px] bg-white text-ink shadow-[0_16px_40px_rgba(0,0,0,0.28)]">
                <ul className="flex flex-col gap-1 p-2">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <li key={link.id}>
                        <a
                          href={`#${link.id}`}
                          onClick={(event) => goToSection(event, link.id)}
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
      </motion.div>
    </header>
  );
}
