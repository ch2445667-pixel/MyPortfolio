import { motion, useReducedMotion } from "motion/react";
import { Navbar } from "./navbar";
import { useParallax } from "../use-parallax";
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from "../thumbnails";

const BROWN = "#3F1C1A";
const CREAM = "#E5E1D4";
const CREAM_DIM = "rgba(229,225,212,0.72)";
const CREAM_FAINT = "rgba(229,225,212,0.16)";
const DISPLAY = "'Coconat', sans-serif";
const BODY = "'Manrope', sans-serif";

/* Reveals use a single refined ease-out curve. Springs are reserved for
   physical, interactive feedback so the page never feels "boingy". */
const EASE = [0.16, 1, 0.3, 1] as const;
const SPRING = { type: "spring", stiffness: 320, damping: 24, mass: 0.7 } as const;

const ROW_ONE = MARQUEE_ROW_ONE;
const ROW_TWO = MARQUEE_ROW_TWO;

function MarqueeRow({ images, reverse = false }: { images: string[]; reverse?: boolean }) {
  const doubled = [...images, ...images];
  return (
    <div className="marquee-row flex w-max gap-3">
      <div className={`flex w-max gap-3 ${reverse ? "animate-marquee-right" : "animate-marquee-left"}`}>
        {doubled.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="w-52 md:w-64 shrink-0 overflow-hidden rounded-lg"
            style={{ aspectRatio: "16 / 9", border: `1px solid ${CREAM_FAINT}` }}
          >
            <img
              src={src}
              alt={`YouTube thumbnail sample ${(i % images.length) + 1}`}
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
  const reduce = useReducedMotion();
  const { ref, y } = useParallax(48, reduce);

  const reveal = (delay: number) =>
    reduce
      ? { initial: false as const, animate: {}, transition: { duration: 0 } }
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: EASE },
        };

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden flex flex-col"
      style={{ backgroundColor: BROWN, fontFamily: BODY }}
    >
      <Navbar />

      <div className="relative flex flex-col items-center px-6 pt-24 md:pt-28 pb-0 text-center">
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
          {...reveal(0.05)}
        >
          Your videos deserve to be clicked.
        </motion.h1>
      </div>

      {/* Thumbnail marquee, bleeding off the bottom edge */}
      <motion.div
        className="marquee-mask relative w-screen max-w-[100vw] mt-14 md:mt-20 pb-10 md:pb-14"
        {...(reduce
          ? { initial: false as const, animate: {}, transition: { duration: 0 } }
          : {
              initial: { opacity: 0, y: 40 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 1, delay: 0.36, ease: EASE },
            })}
        style={{ y: reduce ? 0 : y }}
      >
        <div className="flex flex-col gap-3 overflow-hidden">
          <MarqueeRow images={ROW_ONE} />
          <MarqueeRow images={ROW_TWO} reverse />
        </div>
      </motion.div>
    </div>
  );
}
