import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { THUMBNAIL_ITEMS } from "../thumbnails";

const BROWN = "#3F1C1A";
const CREAM = "#E5E1D4";
const INK_DIM = "rgba(63,28,26,0.65)";
const DISPLAY = "'Coconat', sans-serif";
const bounce = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

const ITEMS = THUMBNAIL_ITEMS;

// Each column drifts at its own speed on scroll, so the wall feels alive
// while every thumbnail stays in a clean, aligned column.
const COLUMN_DRIFT: Array<[number, number]> = [
  [50, -50],
  [110, -110],
  [70, -70],
  [130, -130],
];

interface CardProps {
  src: string;
  alt: string;
  index: number;
  position: number;
}

function PortfolioCard({ src, alt, index, position }: CardProps) {
  return (
    <motion.div
      className="relative cursor-pointer"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ ...bounce, delay: position * 0.07 }}
      whileHover={{ scale: 1.05 }}
    >
      {/* Frame */}
      <div
        className="relative overflow-hidden"
        style={{
          aspectRatio: "16 / 9",
          borderRadius: "0.75rem",
          border: `1px solid rgba(63,28,26,0.2)`,
          boxShadow: "0 30px 60px -20px rgba(63,28,26,0.45)",
        }}
      >
        <ImageWithFallback
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          draggable={false}
          loading="lazy"
        />
      </div>
    </motion.div>
  );
}

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Scroll-driven column drift (desktop only).
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const colY0 = useSpring(useTransform(scrollYProgress, [0, 1], COLUMN_DRIFT[0]), { stiffness: 90, damping: 25 });
  const colY1 = useSpring(useTransform(scrollYProgress, [0, 1], COLUMN_DRIFT[1]), { stiffness: 90, damping: 25 });
  const colY2 = useSpring(useTransform(scrollYProgress, [0, 1], COLUMN_DRIFT[2]), { stiffness: 90, damping: 25 });
  const colY3 = useSpring(useTransform(scrollYProgress, [0, 1], COLUMN_DRIFT[3]), { stiffness: 90, damping: 25 });
  const columnYs = [colY0, colY1, colY2, colY3];
  const backdropY = useSpring(useTransform(scrollYProgress, [0, 1], [90, -90]), { stiffness: 80, damping: 25 });

  // Mouse parallax across the whole wall (fine pointers only fire mousemove).
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const gridX = useSpring(useTransform(mouseX, [-1, 1], [-16, 16]), { stiffness: 120, damping: 20 });
  const gridY = useSpring(useTransform(mouseY, [-1, 1], [-12, 12]), { stiffness: 120, damping: 20 });
  const backdropX = useSpring(useTransform(mouseX, [-1, 1], [34, -34]), { stiffness: 100, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(Math.max(-1, Math.min(1, (e.clientX - rect.left - rect.width / 2) / (rect.width / 2))));
    mouseY.set(Math.max(-1, Math.min(1, (e.clientY - rect.top - rect.height / 2) / (rect.height / 2))));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Round-robin keeps every column the same height.
  const columns: Array<Array<{ src: string; index: number }>> = [[], [], [], []];
  ITEMS.forEach((item, i) =>
    columns[i % 4].push({ src: item.src, alt: item.alt, index: i })
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full px-6 md:px-12 py-20 md:py-28 overflow-hidden"
      style={{
        backgroundColor: CREAM,
        color: BROWN,
      }}
    >
      {/* Oversized backdrop word, drifts against the scroll */}
      <motion.div
        aria-hidden
        className="pointer-events-none select-none absolute top-10 left-1/2 whitespace-nowrap"
        style={{
          x: "-50%",
          y: backdropY,
          fontFamily: DISPLAY,
          fontWeight: 400,
          fontSize: "clamp(6rem, 22vw, 20rem)",
          lineHeight: 1,
          color: "transparent",
          WebkitTextStroke: `1.5px rgba(63,28,26,0.28)`,
        }}
      >
        <motion.span style={{ x: isDesktop ? backdropX : 0 }} className="inline-block">
          WORK
        </motion.span>
      </motion.div>

      <div className="relative w-full max-w-[1400px] mx-auto">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...bounce }}
          >
            <span
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 600,
                color: BROWN,
                fontSize: "0.82rem",
              }}
            >Recent work</span>
          </motion.div>

        </div>

        {/* Headline */}
        <div className="mt-4 md:mt-6">
          <motion.h2
            className="tracking-normal"
            style={{
              fontFamily: DISPLAY,
              fontWeight: 400,
              fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
              lineHeight: 1.05,
              color: BROWN,
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...bounce, delay: 0.1 }}
          >
            Recent thumbnails I've designed for creators.
          </motion.h2>

          <motion.p
            className="mt-5 max-w-[480px]"
            style={{
              fontFamily: "'Manrope', sans-serif",
              color: INK_DIM,
              fontSize: "clamp(0.92rem, 1.1vw, 1.05rem)",
              lineHeight: 1.6,
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...bounce, delay: 0.2 }}
          >A few of my latest thumbnails. Made to stop the scroll and get the play.</motion.p>
        </div>

        {/* Mobile / tablet: simple aligned grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 lg:hidden">
          {ITEMS.map((item, i) => (
            <PortfolioCard
              key={item.src}
              src={item.src}
              alt={item.alt}
              index={i}
              position={i % 2}
            />
          ))}
        </div>

        {/* Desktop: parallax columns */}
        <motion.div
          className="hidden lg:grid lg:grid-cols-4 gap-5 mt-16"
          style={{ x: isDesktop ? gridX : 0, y: isDesktop ? gridY : 0 }}
        >
          {columns.map((items, c) => (
            <motion.div
              key={c}
              className="flex flex-col gap-5"
              style={{ y: isDesktop ? columnYs[c] : 0 }}
            >
              {items.map((item, p) => (
                <PortfolioCard
                  key={item.src}
                  src={item.src}
                  alt={item.alt}
                  index={item.index}
                  position={p}
                />
              ))}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
