import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { useRef, useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

import portfolioImg1 from "../../imports/hjjk.jpg";
import portfolioImg2 from "../../imports/zjjkskeee-1.jpg";
import portfolioImg3 from "../../imports/jzkzzkknsns-1.jpg";
import portfolioImg4 from "../../imports/sjklalld.jpg";
import portfolioImg5 from "../../imports/nbnjkks-1.jpg";
import portfolioImg6 from "../../imports/hsjsjsk-1.jpg";
import portfolioImg7 from "../../imports/jxjjs.jpg";
import portfolioImg8 from "../../imports/hxjxjx.jpg";
import portfolioImg9 from "../../imports/jjsjjjzdff.jpg";
import portfolioImg10 from "../../imports/thumba1-1.jpg";

const MAROON = "#1A1A1A";
const CREAM = "#F5E9DA";
const CREAM_DIM = "rgba(245,233,218,0.55)";
const BRAND_BLUE = "#0279BB";
const bounce = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

interface CardProps {
  src: string;
}

function PortfolioCard({ src }: CardProps) {
  return (
    <motion.div
      className="relative flex-shrink-0 group cursor-pointer flex flex-col w-[82vw] md:w-[clamp(280px,48vw,640px)]"
      style={{
        willChange: "transform",
      }}
      initial={{ opacity: 0.4, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-15%", amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
    >
      {/* Card Frame */}
      <motion.div
        className="relative overflow-hidden"
        style={{
          aspectRatio: "16 / 9",
          borderRadius: "1.5rem",
          border: `1px solid ${CREAM_DIM}`,
          boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)",
        }}
        whileHover={{ y: -8 }}
        transition={{ ...bounce }}
      >
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
        >
          <ImageWithFallback
            src={src}
            alt="Portfolio Thumbnail"
            className="w-full h-full object-cover"
            draggable={false}
            loading="lazy"
          />
        </motion.div>

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
      </motion.div>
    </motion.div>
  );
}

export function PortfolioSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-88%"]);

  const [active, setActive] = useState(1);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(10, Math.max(1, Math.floor(v * 10) + 1));
    setActive(idx);
  });

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative w-full"
      style={{
        backgroundColor: MAROON,
        height: "500vh",
        color: CREAM,
      }}
    >
      {/* Decorative grain / vignette overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(255,255,255,0.06), transparent 60%), radial-gradient(ellipse at bottom, rgba(0,0,0,0.35), transparent 65%)",
        }}
      />

      <div className="sticky top-0 h-screen w-full flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 md:px-12 pt-16 md:pt-8 flex-shrink-0">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...bounce }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "999px",
                backgroundColor: BRAND_BLUE,
                display: "inline-block",
                boxShadow: `0 0 12px ${BRAND_BLUE}`,
              }}
            />
            <span
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                color: CREAM,
                fontSize: "0.78rem",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
              }}
            >Portfolio</span>
          </motion.div>

          <motion.div
            className="hidden md:flex items-center gap-2"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              color: CREAM,
              fontSize: "0.78rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...bounce, delay: 0.1 }}
          >
            <span>Scroll</span>
            <span style={{ color: CREAM_DIM }}>→</span>
          </motion.div>
        </div>

        {/* Headline + Counter */}
        <div className="flex-shrink-0 px-6 md:px-12 mt-4 md:mt-6">
          <div className="flex items-end justify-between gap-6 max-w-[1400px]">
            <div>
              <motion.h2
                className="tracking-[-0.03em]"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(2.6rem, 7vw, 6rem)",
                  lineHeight: 0.95,
                  color: "#ffffff",
                }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ ...bounce, delay: 0.1 }}
              >
                Work That gets clicked.
              </motion.h2>

              <motion.p
                className="mt-5 max-w-[480px] hidden md:block"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  color: CREAM_DIM,
                  fontSize: "clamp(0.92rem, 1.1vw, 1.05rem)",
                  lineHeight: 1.6,
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ ...bounce, delay: 0.2 }}
              >Ten thumbnails. Each one engineered to win the split second decision between scroll and play.</motion.p>
            </div>

            {/* Counter */}
            <motion.div
              className="hidden md:flex items-baseline gap-2 flex-shrink-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...bounce, delay: 0.3 }}
            >
              <span
                key={active}
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  lineHeight: 1,
                  color: BRAND_BLUE,
                }}
              >
                {String(active).padStart(2, "0")}
              </span>
              <span
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  color: CREAM_DIM,
                  fontSize: "1rem",
                  letterSpacing: "0.1em",
                }}
              >
                / 10
              </span>
            </motion.div>
          </div>
        </div>

        {/* Horizontal Scroll Track */}
        <div className="flex-1 flex items-center mt-6 md:mt-10 min-h-0">
          <motion.div
            className="flex w-max gap-8 md:gap-14 px-6 md:px-12"
            style={{ x }}
          >
            <div className="flex flex-col gap-6 md:contents">
              <PortfolioCard src={portfolioImg1} />
              <PortfolioCard src={portfolioImg2} />
            </div>
            <div className="flex flex-col gap-6 md:contents">
              <PortfolioCard src={portfolioImg3} />
              <PortfolioCard src={portfolioImg4} />
            </div>
            <div className="flex flex-col gap-6 md:contents">
              <PortfolioCard src={portfolioImg5} />
              <PortfolioCard src={portfolioImg6} />
            </div>
            <div className="flex flex-col gap-6 md:contents">
              <PortfolioCard src={portfolioImg7} />
              <PortfolioCard src={portfolioImg8} />
            </div>
            <div className="flex flex-col gap-6 md:contents">
              <PortfolioCard src={portfolioImg9} />
              <PortfolioCard src={portfolioImg10} />
            </div>
          </motion.div>
        </div>

        {/* Bottom progress bar */}
        <div className="flex-shrink-0 px-6 md:px-12 pb-8 md:pb-10 mt-6">
          <div
            className="relative w-full"
            style={{
              height: 2,
              backgroundColor: "rgba(245,233,218,0.18)",
              borderRadius: 999,
              overflow: "hidden",
            }}
          >
            <motion.div
              style={{
                position: "absolute",
                inset: 0,
                originX: 0,
                scaleX: scrollYProgress,
                backgroundColor: BRAND_BLUE,
                borderRadius: 999,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
