import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { THUMBNAIL_ITEMS, type Thumbnail } from "../thumbnails";
import { ThumbnailImage } from "./ThumbnailImage";
import { EASE_OUT } from "./reveal";
import { useStackLeave } from "./section-stack";
import { INTRO, INTRO_SLIDE_EASE, shouldPlayIntro } from "../intro";

// Interleaved so the two marquee rows never show adjacent pieces side by side.
const ROW_ONE = THUMBNAIL_ITEMS.filter((_, index) => index % 2 === 0);
const ROW_TWO = THUMBNAIL_ITEMS.filter((_, index) => index % 2 === 1);

const HERO_TITLE = "Your videos deserve to be clicked.";

// Clean, case- and width-matched letter pools so scrambling glyphs stay crisp
// and never jitter widths or look like noisy symbols.
const GLYPH_POOLS = {
  narrowLower: "iljtrf",
  mediumLower: "acenosuvxzghpqybkd",
  wideLower: "wm",
  narrowUpper: "ILTJ",
  mediumUpper: "ACEFNRSUVXZGHBDKPQY",
  wideUpper: "WM",
};
const NARROW_CHAR = /[iljtfr.,:;'!|1I]/;
const WIDE_CHAR = /[wmWM]/;

function scrambleGlyphFor(ch: string): string {
  if (ch === "." || ch === "," || ch === "!" || ch === "?") return ch;
  const isUpper = ch >= "A" && ch <= "Z";
  const pool = NARROW_CHAR.test(ch)
    ? isUpper
      ? GLYPH_POOLS.narrowUpper
      : GLYPH_POOLS.narrowLower
    : WIDE_CHAR.test(ch)
      ? isUpper
        ? GLYPH_POOLS.wideUpper
        : GLYPH_POOLS.wideLower
      : isUpper
        ? GLYPH_POOLS.mediumUpper
        : GLYPH_POOLS.mediumLower;
  return pool[Math.floor(Math.random() * pool.length)];
}

const STATS = [
  { value: 200, suffix: "+", label: "Thumbnails designed" },
  { value: 24, suffix: "h", label: "Delivery time" },
  { value: 10, suffix: "+", label: "Satisfied clients" },
];

const MARQUEE_SIZES =
  "(min-width: 1024px) 288px, (min-width: 768px) 256px, (min-width: 640px) 208px, 176px";

type IntroPhase = "scramble" | "slide" | "done";

/** Counts from zero to the final number once the stat scrolls into view. */
function StatValue({
  to,
  suffix,
  active = true,
}: {
  to: number;
  suffix: string;
  /** Held back until the intro has landed so the count-up is seen. */
  active?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? to : 0);

  useEffect(() => {
    if (!inView || !active) return;

    if (prefersReducedMotion) {
      setDisplay(to);
      return;
    }

    const controls = animate(0, to, {
      duration: 1.3,
      ease: EASE_OUT,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, active, prefersReducedMotion, to]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/**
 * Smooth typing + scramble reveal (zero React re-renders during playback):
 * - Characters type in left to right behind a subtle glowing brand-blue caret.
 * - Only the leading ~3 characters scramble through clean, case-matched letters
 *   in a soft accent blue before locking crisply into pure white.
 * - Direct DOM mutations inside requestAnimationFrame keep playback silky at
 *   60–120fps, while invisible sizing cells lock line breaks from frame 0.
 */
function ScrambleText({
  text,
  active,
  onResolved,
}: {
  text: string;
  active: boolean;
  onResolved: () => void;
}) {
  const words = useMemo(() => {
    let offset = 0;
    return text.split(" ").map((word) => {
      const letters = Array.from(word).map((ch, i) => ({
        ch,
        index: offset + i,
      }));
      offset += letters.length + 1;
      return letters;
    });
  }, [text]);

  const [resolved, setResolved] = useState(!active);
  const glyphRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const caretRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const onResolvedRef = useRef(onResolved);
  onResolvedRef.current = onResolved;

  useEffect(() => {
    if (!active) {
      setResolved(true);
      return;
    }

    setResolved(false);
    const chars = Array.from(text);
    const total = chars.length;
    const typeDuration = INTRO.scramble - 0.14; // leave a short beat for caret fade
    const decodeWindow = 3.2; // only the leading ~3 typed characters scramble
    const flickerMs = 58;
    const lastFlicker = new Array<number>(total).fill(0);
    const settled = new Array<boolean>(total).fill(false);

    // Non-space indices so the caret only attaches to visible characters.
    let activeCaretIdx = -1;
    let raf = 0;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - startedAt) / 1000;
      const rawT = Math.min(1, elapsed / typeDuration);
      // Gentle ease-out so typing flows briskly and lands softly.
      const easedT = 1 - Math.pow(1 - rawT, 1.18);
      const cursorPos = easedT * (total + decodeWindow);
      const leadIdx = Math.min(total - 1, Math.floor(cursorPos));

      let nextCaretIdx = -1;
      for (let i = 0; i < total; i++) {
        const ch = chars[i];
        const el = glyphRefs.current[i];
        if (ch === " " || !el) continue;

        if (i > leadIdx) {
          // Not typed yet.
          el.style.opacity = "0";
          el.style.transform = "translateY(2px)";
        } else if (i <= cursorPos - decodeWindow || rawT >= 1) {
          // Locked into its final crisp white character.
          if (!settled[i]) {
            settled[i] = true;
            el.textContent = ch;
            el.style.color = "#FFFFFF";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          }
          nextCaretIdx = i;
        } else {
          // Active scramble window right behind the typing caret.
          const dist = cursorPos - i; // 0 (brand-new) .. decodeWindow (about to lock)
          const t = Math.max(0, Math.min(1, dist / decodeWindow));
          if (now - lastFlicker[i] >= flickerMs) {
            lastFlicker[i] = now;
            el.textContent = scrambleGlyphFor(ch);
          }
          el.style.color = t > 0.45 ? "#B4C0FF" : "#7F93FF";
          el.style.opacity = String(0.55 + t * 0.4);
          el.style.transform = `translateY(${((1 - t) * 2).toFixed(2)}px)`;
          nextCaretIdx = i;
        }
      }

      // Keep the glowing caret right at the leading typing head across line wraps.
      const targetCaret =
        elapsed >= typeDuration + 0.06
          ? -1
          : nextCaretIdx;

      if (targetCaret !== activeCaretIdx) {
        if (activeCaretIdx >= 0 && caretRefs.current[activeCaretIdx]) {
          caretRefs.current[activeCaretIdx]!.style.opacity = "0";
        }
        if (targetCaret >= 0 && caretRefs.current[targetCaret]) {
          caretRefs.current[targetCaret]!.style.opacity = "1";
        }
        activeCaretIdx = targetCaret;
      }

      if (elapsed >= INTRO.scramble) {
        if (activeCaretIdx >= 0 && caretRefs.current[activeCaretIdx]) {
          caretRefs.current[activeCaretIdx]!.style.opacity = "0";
        }
        setResolved(true);
        onResolvedRef.current();
        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, text]);

  if (resolved) return <>{text}</>;

  return (
    <span aria-hidden="true">
      {words.map((word, wordIndex) => (
        <span key={wordIndex}>
          {wordIndex > 0 ? " " : null}
          <span className="inline-block whitespace-nowrap">
            {word.map(({ ch, index }) => (
              <span key={index} className="relative inline-block">
                <span className="opacity-0">{ch}</span>
                <span
                  ref={(el) => {
                    glyphRefs.current[index] = el;
                  }}
                  className="pointer-events-none absolute inset-0 text-center will-change-[opacity,transform]"
                  style={{
                    opacity: 0,
                    transform: "translateY(2px)",
                    transition:
                      "color 140ms ease, opacity 120ms ease-out, transform 160ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {ch}
                </span>
                <span
                  ref={(el) => {
                    caretRefs.current[index] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-full top-[0.09em] ml-[2px] h-[0.82em] w-[2.5px] rounded-full"
                  style={{
                    opacity: 0,
                    backgroundColor: "#7F93FF",
                    boxShadow: "0 0 12px rgba(127, 147, 255, 0.85)",
                    transition: "opacity 120ms ease-out",
                  }}
                />
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: Thumbnail[];
  reverse?: boolean;
}) {
  return (
    <div className="marquee-row overflow-hidden">
      <div
        className={`marquee-track flex w-max ${
          reverse ? "marquee-track--right" : "marquee-track--left"
        }`}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 gap-2.5 pr-2.5 md:gap-3 md:pr-3"
          >
            {items.map((item) => (
              <div
                key={`${item.id}-${copy}`}
                className="aspect-video w-44 shrink-0 overflow-hidden rounded-lg border border-white/20 bg-white/10 sm:w-52 md:w-64 lg:w-72"
              >
                <ThumbnailImage
                  item={item}
                  sizes={MARQUEE_SIZES}
                  loading="eager"
                  decoding="async"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Intro: on a fresh visit the heading appears in the centre of the screen
  // (at its normal size), decodes from random glyphs, then glides up into its
  // hero slot before the rest of the hero content fades in.
  const playIntro = useMemo(() => shouldPlayIntro(), []);
  const [phase, setPhase] = useState<IntroPhase>(
    playIntro ? "scramble" : "done"
  );
  const settled = phase === "done";
  // Synced to the exact millisecond of the navbar drop-in (INTRO.navDelay) so
  // the navbar, body copy, stats, and marquee all arrive together in one beat.
  const [revealed, setRevealed] = useState(!playIntro);
  const headingY = useMotionValue(0);
  const coverOpacity = useMotionValue(playIntro ? 1 : 0);
  const slideRef = useRef<{ stop: () => void } | null>(null);
  const coverFadeRef = useRef<{ stop: () => void } | null>(null);
  const holdRef = useRef(0);
  const revealTimerRef = useRef(0);

  // Scroll-linked depth: while the Work panel slides over the pinned hero,
  // the headline drifts up and fades and the marquee softens behind it.
  const stackLeave = useStackLeave();
  const idleLeave = useMotionValue(0);
  const leave = stackLeave ?? idleLeave;
  const contentY = useTransform(
    leave,
    [0, 1],
    [0, prefersReducedMotion ? 0 : -56]
  );
  const contentOpacity = useTransform(
    leave,
    [0, 0.85],
    [1, prefersReducedMotion ? 1 : 0.2]
  );
  const marqueeOpacity = useTransform(
    leave,
    [0, 1],
    [1, prefersReducedMotion ? 1 : 0.45]
  );

  // Measure how far the heading sits from the middle of the viewport and
  // start it there (before the first paint, so it never flashes in place).
  useLayoutEffect(() => {
    if (!playIntro) return;
    const el = headingRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    headingY.set(window.innerHeight / 2 - (rect.top + rect.height / 2));
  }, [playIntro, headingY]);

  const startSlide = useCallback(() => {
    setPhase("slide");
    holdRef.current = window.setTimeout(() => {
      coverFadeRef.current = animate(coverOpacity, 0, {
        duration: INTRO.slide,
        ease: INTRO_SLIDE_EASE,
      });
      slideRef.current = animate(headingY, 0, {
        duration: INTRO.slide,
        ease: INTRO_SLIDE_EASE,
        onComplete: () => setPhase("done"),
      });
    }, INTRO.hold * 1000);
  }, [headingY, coverOpacity]);

  // Reveal body text, stats, and marquee at the exact same moment as Navbar.
  useEffect(() => {
    if (!playIntro) return;
    revealTimerRef.current = window.setTimeout(
      () => setRevealed(true),
      INTRO.navDelay * 1000
    );
    return () => window.clearTimeout(revealTimerRef.current);
  }, [playIntro]);

  // Scrolling before the heading lands cuts the intro short: it snaps to its
  // slot and everything is shown at once.
  useEffect(() => {
    if (!playIntro || phase === "done") return;

    const skip = () => {
      if (window.scrollY <= 8) return;
      window.clearTimeout(holdRef.current);
      window.clearTimeout(revealTimerRef.current);
      slideRef.current?.stop();
      coverFadeRef.current?.stop();
      coverOpacity.set(0);
      headingY.set(0);
      setRevealed(true);
      setPhase("done");
    };

    window.addEventListener("scroll", skip, { passive: true });
    return () => window.removeEventListener("scroll", skip);
  }, [playIntro, phase, headingY, coverOpacity]);

  useEffect(
    () => () => {
      window.clearTimeout(holdRef.current);
      window.clearTimeout(revealTimerRef.current);
      slideRef.current?.stop();
      coverFadeRef.current?.stop();
    },
    []
  );

  return (
    <section
      aria-labelledby="hero-heading"
      className="on-dark relative w-full overflow-hidden bg-pattern-gradient font-body text-white"
    >
      {/* Intro backdrop: ink black with matching pattern texture, fades out to
          reveal the hero gradient as the heading slides into place. Portalled
          to the body so the stacked hero panel's transform can never trap it. */}
      {playIntro &&
        !settled &&
        createPortal(
          <motion.div
            aria-hidden="true"
            style={{ opacity: coverOpacity }}
            className="pointer-events-none fixed inset-0 z-20 bg-ink bg-pattern-light"
          />,
          document.body
        )}

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-30 mx-auto flex max-w-[1200px] flex-col items-center px-5 pb-8 pt-36 text-center sm:px-6 sm:pt-40 md:pb-10 md:pt-44"
      >
        <motion.h1
          ref={headingRef}
          id="hero-heading"
          aria-label={HERO_TITLE}
          style={{ y: headingY }}
          className="relative max-w-[15ch] text-balance font-display text-[clamp(2.35rem,6.2vw,4.4rem)] font-normal leading-[1.03] tracking-normal text-white"
        >
          <ScrambleText
            text={HERO_TITLE}
            active={playIntro && phase === "scramble"}
            onResolved={startSlide}
          />
        </motion.h1>

        <motion.p
          initial={playIntro ? { opacity: 0, y: 18 } : false}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="mt-5 max-w-[56ch] text-pretty text-[0.98rem] leading-[1.55] text-white-muted sm:text-[1.05rem] md:mt-6"
        >
          I&apos;m Muhammad Tanzeel, a YouTube thumbnail designer. I turn
          your video&apos;s best idea into a thumbnail the right viewer wants
          to open.
        </motion.p>

        <motion.dl
          initial={playIntro ? { opacity: 0, y: 18 } : false}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="mt-9 flex w-full max-w-[620px] items-stretch justify-center md:mt-11"
        >
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex min-w-0 flex-1 flex-col-reverse items-center gap-1.5 px-2 sm:px-5 md:px-8 ${
                index > 0 ? "border-l border-white/20" : ""
              }`}
            >
              <dt className="text-[0.76rem] font-medium leading-[1.35] text-white-muted sm:text-[0.82rem]">
                {stat.label}
              </dt>
              <dd className="font-display text-[clamp(1.45rem,3vw,2.05rem)] leading-none text-white">
                <StatValue
                  to={stat.value}
                  suffix={stat.suffix}
                  active={revealed}
                />
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.div
        style={{ opacity: marqueeOpacity }}
        className="relative z-30 pb-10 md:pb-14"
      >
        <motion.div
          initial={playIntro ? { opacity: 0, y: 18 } : false}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          aria-hidden="true"
          className="marquee marquee-mask flex flex-col gap-2.5 overflow-hidden md:gap-3.5"
        >
          <MarqueeRow items={ROW_ONE} />
          <MarqueeRow items={ROW_TWO} reverse />
        </motion.div>
      </motion.div>
    </section>
  );
}
