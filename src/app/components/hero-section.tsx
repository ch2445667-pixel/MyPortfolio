import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { THUMBNAIL_ITEMS, type Thumbnail } from "../thumbnails";
import { ThumbnailImage } from "./ThumbnailImage";
import { EASE_OUT, REVEAL_ITEM, STAGGER } from "./reveal";
import { INTRO, INTRO_SLIDE_EASE, shouldPlayIntro } from "../intro";

// Interleaved so the two marquee rows never show adjacent pieces side by side.
const ROW_ONE = THUMBNAIL_ITEMS.filter((_, index) => index % 2 === 0);
const ROW_TWO = THUMBNAIL_ITEMS.filter((_, index) => index % 2 === 1);

const HERO_TITLE = "Your videos deserve to be clicked.";

// Glyphs the heading flickers through before each character settles, sorted
// into width bands so a wide random glyph never lands in the cell of a narrow
// letter (which would make neighbouring characters collide during the decode).
const GLYPH_POOLS = {
  narrow: "iljtfr.,:;'!|1I",
  medium: "acenosuvxzghpqybkd23567890-=+<>?/",
  wide: "wmWM@#%&$~ABCDEFGHKNOPQRSUVXYZ",
};
const NARROW_CHAR = /[iljtfr.,:;'!|1I]/;
const WIDE_CHAR = /[wmWM@#%&$~]/;

/** A random glyph with roughly the same width as the character it replaces. */
function scrambleGlyphFor(ch: string): string {
  const pool = NARROW_CHAR.test(ch)
    ? GLYPH_POOLS.narrow
    : WIDE_CHAR.test(ch)
      ? GLYPH_POOLS.wide
      : GLYPH_POOLS.medium;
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
 * The heading text while it decodes: every real character stays in flow as an
 * invisible cell (so line breaks and the heading's box never move) while a
 * random glyph flickers on top of it; characters then settle left to right
 * into the real words. Once settled the plain text renders, so the swap is
 * invisible. The caller labels the heading with the real title for assistive
 * tech, so the flickering glyphs are hidden from it.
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
  // Words are kept atomic (nowrap inline-blocks) so the scramble wraps at the
  // same word boundaries as the final heading at every viewport width.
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

  const [display, setDisplay] = useState(() =>
    Array.from(text).map((ch) => (ch === " " ? " " : scrambleGlyphFor(ch)))
  );
  const [resolved, setResolved] = useState(!active);
  const onResolvedRef = useRef(onResolved);
  onResolvedRef.current = onResolved;

  useEffect(() => {
    if (!active) {
      setDisplay(Array.from(text));
      setResolved(true);
      return;
    }

    setResolved(false);
    const chars = Array.from(text);
    const last = Math.max(1, chars.length - 1);
    // Every character settles at its own slightly random moment, sweeping
    // across the line, while unresolved characters keep flickering.
    const resolveAt = chars.map((ch, i) =>
      ch === " " ? 0 : 0.12 + 0.6 * (i / last) + Math.random() * 0.14
    );
    const startedAt = performance.now();
    let frame = 0;
    let paintedAt = 0;
    let releaseTimer = 0;

    const tick = (now: number) => {
      const elapsed = (now - startedAt) / 1000;
      if (elapsed >= INTRO.scramble) {
        setDisplay(chars);
        setResolved(true);
        // Let the settled heading paint for a beat before it lifts off.
        releaseTimer = window.setTimeout(() => onResolvedRef.current(), 70);
        return;
      }
      if (now - paintedAt >= 42) {
        paintedAt = now;
        setDisplay(
          chars.map((ch, i) =>
            ch === " "
              ? " "
              : elapsed >= resolveAt[i]
                ? ch
                : scrambleGlyphFor(ch)
          )
        );
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(releaseTimer);
    };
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
                <span className="absolute inset-0 text-center">
                  {display[index]}
                </span>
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
  const heroRef = useRef<HTMLElement>(null);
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
  const headingY = useMotionValue(0);
  const slideRef = useRef<{ stop: () => void } | null>(null);
  const holdRef = useRef(0);

  // Scroll-linked depth: the headline drifts up and fades as the hero leaves,
  // while the marquee softens behind it.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : -56]
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    [1, prefersReducedMotion ? 1 : 0.2]
  );
  const marqueeOpacity = useTransform(
    scrollYProgress,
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
      slideRef.current = animate(headingY, 0, {
        duration: INTRO.slide,
        ease: INTRO_SLIDE_EASE,
        onComplete: () => setPhase("done"),
      });
    }, INTRO.hold * 1000);
  }, [headingY]);

  // Scrolling before the heading lands cuts the intro short: it snaps to its
  // slot and everything is shown at once.
  useEffect(() => {
    if (!playIntro || phase === "done") return;

    const skip = () => {
      if (window.scrollY <= 8) return;
      window.clearTimeout(holdRef.current);
      slideRef.current?.stop();
      headingY.set(0);
      setPhase("done");
    };

    window.addEventListener("scroll", skip, { passive: true });
    return () => window.removeEventListener("scroll", skip);
  }, [playIntro, phase, headingY]);

  useEffect(
    () => () => {
      window.clearTimeout(holdRef.current);
      slideRef.current?.stop();
    },
    []
  );

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="on-dark relative w-full overflow-hidden bg-pattern-gradient font-body text-white"
    >
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        variants={STAGGER}
        initial="hidden"
        animate={settled ? "show" : "hidden"}
        className="mx-auto flex max-w-[1200px] flex-col items-center px-5 pb-8 pt-36 text-center sm:px-6 sm:pt-40 md:pb-10 md:pt-44"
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
          variants={REVEAL_ITEM}
          className="mt-5 max-w-[56ch] text-pretty text-[0.98rem] leading-[1.55] text-white-muted sm:text-[1.05rem] md:mt-6"
        >
          I&apos;m Muhammad Tanzeel, a YouTube thumbnail designer. I turn
          your video&apos;s best idea into a thumbnail the right viewer wants
          to open.
        </motion.p>

        <motion.dl
          variants={REVEAL_ITEM}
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
                  active={settled}
                />
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.div style={{ opacity: marqueeOpacity }} className="pb-10 md:pb-14">
        <motion.div
          initial={playIntro ? { opacity: 0, y: 18 } : false}
          animate={settled ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{
            duration: 0.9,
            delay: settled && playIntro ? INTRO.marqueeDelay : 0,
            ease: EASE_OUT,
          }}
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
