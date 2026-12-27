import { motion } from "motion/react";
import { Navbar } from "./navbar";
import { useParallax } from "../use-parallax";
import { THUMBNAIL_ITEMS } from "../thumbnails";

const BROWN = "#3F1C1A";
const CREAM = "#E5E1D4";
const CREAM_DIM = "rgba(229,225,212,0.72)";
const CREAM_FAINT = "rgba(229,225,212,0.16)";
const DISPLAY = "'Coconat', sans-serif";
const BODY = "'Manrope', sans-serif";

const bounce = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

// Interleaved so the two marquee rows never show adjacent pieces side by side.
const ROW_ONE = THUMBNAIL_ITEMS.filter((_, i) => i % 2 === 0);
const ROW_TWO = THUMBNAIL_ITEMS.filter((_, i) => i % 2 === 1);

const STATS = [
  { value: "200+", label: "Thumbnails designed" },
  { value: "A/B", label: "Testing included" },
  { value: "10+", label: "Satisfied clients" },
];

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: Array<{ src: string; alt: string }>;
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-row flex w-max gap-2.5 md:gap-3 pr-2.5 md:pr-3">
      <div className={`flex w-max gap-2.5 md:gap-3 ${reverse ? "animate-marquee-right" : "animate-marquee-left"}`}>
        {doubled.map((item, i) => (
          <div
            key={`${item.src}-${i}`}
            className="w-56 md:w-72 shrink-0 overflow-hidden rounded-md md:rounded-lg"
            style={{ aspectRatio: "16 / 9", border: `1px solid ${CREAM_FAINT}` }}
          >
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover"
              draggable={false}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  const { ref, y } = useParallax(70);

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden flex flex-col"
      style={{ backgroundColor: BROWN, fontFamily: BODY }}
    >
      <Navbar />

      <motion.div
        className="relative flex flex-col items-center px-6 pt-36 md:pt-40 pb-0 text-center"
        style={{ y }}
      >
        {/* Headline */}
        <motion.h1
          className="max-w-[15ch]"
          style={{
            fontFamily: DISPLAY,
            fontWeight: 400,
            fontSize: "clamp(2.2rem, 5.6vw, 4.2rem)",
            lineHeight: 1.04,
            letterSpacing: "0",
            color: CREAM,
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...bounce, delay: 0.2 }}
        >
          Your videos deserve to be clicked.
        </motion.h1>

        {/* Stats */}
        <motion.div
          className="flex items-stretch justify-center gap-8 md:gap-14 mt-10 md:mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...bounce, delay: 0.65 }}
        >
          {STATS.map((stat, i) => (
            <div key={stat.label} className="flex items-stretch gap-8 md:gap-14">
              {i > 0 && (
                <div
                  aria-hidden
                  className="w-px self-stretch"
                  style={{ backgroundColor: CREAM_FAINT }}
                />
              )}
              <div className="flex flex-col items-center gap-1.5">
                <span
                  style={{
                    fontFamily: DISPLAY,
                    fontWeight: 400,
                    fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
                    lineHeight: 1,
                    color: CREAM,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    color: CREAM_DIM,
                    fontFamily: BODY,
                    fontWeight: 500,
                    fontSize: "0.78rem",
                  }}
                >
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Thumbnail marquee */}
      <motion.div
        className="marquee-mask relative w-screen max-w-[100vw] mt-12 md:mt-16 pb-14 md:pb-20"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...bounce, delay: 0.7 }}
      >
        <div className="flex flex-col gap-3 md:gap-3.5 overflow-hidden">
          <MarqueeRow items={ROW_ONE} />
          <MarqueeRow items={ROW_TWO} reverse />
        </div>
      </motion.div>
    </div>
  );
}
