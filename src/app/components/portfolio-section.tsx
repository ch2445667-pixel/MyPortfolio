import { motion, useReducedMotion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useParallax } from "../use-parallax";
import { THUMBNAILS, THUMBNAIL_COUNT } from "../thumbnails";
import { EASE, SPRING, reveal, STILL } from "../motion";

const BG = "#3F1C1A";
const CREAM = "#E5E1D4";
const CREAM_DIM = "rgba(229,225,212,0.6)";
const HAIRLINE = "rgba(229,225,212,0.14)";
const DISPLAY = "'Coconat', sans-serif";

function PortfolioCard({ src, index }: { src: string; index: number }) {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href="#contact"
      aria-label="Enquire about this thumbnail"
      className="group relative block"
      {...(reduce ? STILL : reveal((index % 4) * 0.06, 32))}
      whileHover={reduce ? undefined : { y: -6 }}
      whileTap={reduce ? undefined : { scale: 0.985 }}
      transition={SPRING}
    >
      <div
        className="relative overflow-hidden rounded-lg"
        style={{ aspectRatio: "16 / 9", backgroundColor: "rgba(0,0,0,0.25)" }}
      >
        <motion.div
          className="h-full w-full"
          whileHover={reduce ? undefined : { scale: 1.06 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <ImageWithFallback
            src={src}
            alt={`YouTube thumbnail ${index + 1}`}
            className="h-full w-full object-cover"
            draggable={false}
            loading="lazy"
          />
        </motion.div>
      </div>
    </motion.a>
  );
}

export function PortfolioSection() {
  const reduce = useReducedMotion();
  const { ref, y } = useParallax(40, reduce);

  return (
    <section
      id="work"
      ref={ref}
      className="relative w-full px-6 md:px-12 py-20 md:py-28"
      style={{ backgroundColor: BG, color: CREAM }}
    >
      <motion.div
        className="relative w-full max-w-[1400px] mx-auto"
        style={{ y }}
      >
        {/* Header: stacked, not a left-headline / right-floater split */}
        <div className="max-w-[44ch] mb-12 md:mb-16">
          <motion.h2
            style={{
              fontFamily: DISPLAY,
              fontWeight: 400,
              fontSize: "clamp(1.9rem, 4.2vw, 3.2rem)",
              lineHeight: 1.05,
              color: CREAM,
            }}
            {...reveal(0)}
          >
            Work that gets clicked
          </motion.h2>

          <motion.p
            className="mt-5"
            style={{
              color: CREAM_DIM,
              fontSize: "clamp(0.92rem, 1.1vw, 1.02rem)",
              lineHeight: 1.65,
            }}
            {...reveal(0.08)}
          >
            {THUMBNAIL_COUNT} thumbnails, each engineered to win the split
            second between scroll and play.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {THUMBNAILS.map((src, i) => (
            <PortfolioCard key={src} src={src} index={i} />
          ))}
        </div>

        {/* Hairline + count */}
        <div
          className="mt-10 flex items-center justify-between text-[0.8rem]"
          style={{ color: CREAM_DIM, borderTop: `1px solid ${HAIRLINE}`, paddingTop: "1rem" }}
        >
          <span>Selected work</span>
          <span style={{ fontVariantNumeric: "tabular-nums" }}>
            {String(THUMBNAIL_COUNT).padStart(2, "0")} pieces
          </span>
        </div>
      </motion.div>
    </section>
  );
}
