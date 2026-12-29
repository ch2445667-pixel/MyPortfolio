import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { THUMBNAIL_ITEMS, type Thumbnail } from "../thumbnails";
import { ThumbnailImage } from "./ThumbnailImage";
import { EASE_OUT, REVEAL_ITEM, STAGGER } from "./reveal";

// Interleaved so the two marquee rows never show adjacent pieces side by side.
const ROW_ONE = THUMBNAIL_ITEMS.filter((_, index) => index % 2 === 0);
const ROW_TWO = THUMBNAIL_ITEMS.filter((_, index) => index % 2 === 1);

const STATS = [
  { value: 200, suffix: "+", label: "Thumbnails designed" },
  { value: 24, suffix: "h", label: "Delivery time" },
  { value: 10, suffix: "+", label: "Satisfied clients" },
];

const MARQUEE_SIZES =
  "(min-width: 1024px) 288px, (min-width: 768px) 256px, (min-width: 640px) 208px, 176px";

/** Counts from zero to the final number once the stat scrolls into view. */
function StatValue({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? to : 0);

  useEffect(() => {
    if (!inView) return;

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
  }, [inView, prefersReducedMotion, to]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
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
  const prefersReducedMotion = useReducedMotion();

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
        animate="show"
        className="mx-auto flex max-w-[1200px] flex-col items-center px-5 pb-8 pt-36 text-center sm:px-6 sm:pt-40 md:pb-10 md:pt-44"
      >
        <motion.h1
          id="hero-heading"
          variants={REVEAL_ITEM}
          className="max-w-[15ch] text-balance font-display text-[clamp(2.35rem,6.2vw,4.4rem)] font-normal leading-[1.03] tracking-normal text-white"
        >
          Your videos deserve to be clicked.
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
                index > 0 ? "border-l border-dashed border-white/25" : ""
              }`}
            >
              <dt className="text-[0.76rem] font-medium leading-[1.35] text-white-muted sm:text-[0.82rem]">
                {stat.label}
              </dt>
              <dd className="font-display text-[clamp(1.45rem,3vw,2.05rem)] leading-none text-white">
                <StatValue to={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.div style={{ opacity: marqueeOpacity }} className="pb-10 md:pb-14">
        <div
          aria-hidden="true"
          className="marquee marquee-mask flex flex-col gap-2.5 overflow-hidden md:gap-3.5"
        >
          <MarqueeRow items={ROW_ONE} />
          <MarqueeRow items={ROW_TWO} reverse />
        </div>
      </motion.div>
    </section>
  );
}
