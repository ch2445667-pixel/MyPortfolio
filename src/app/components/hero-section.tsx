import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { Navbar } from "./navbar";

import img1 from "../../imports/jzkzzkknsns.jpg";
import img2 from "../../imports/nbnjkks.jpg";
import img3 from "../../imports/hsjsjsk.jpg";
import img4 from "../../imports/euujxx.jpg";
import img5 from "../../imports/thumba1.jpg";

const BRAND_BLUE = "#0279BB";

const DEFAULT_IMAGES = [
  { src: img1, alt: "Thumbnail 1", borderRadius: "12px" },
  { src: img2, alt: "Thumbnail 2", borderRadius: "14px" },
  { src: img3, alt: "MrBeast Podcast Thumbnail", borderRadius: "16px" },
  { src: img4, alt: "Thumbnail 4", borderRadius: "14px" },
  { src: img5, alt: "Thumbnail 5", borderRadius: "12px" },
];

const CARD_CONFIGS = [
  { xFactor: -0.6, yFactor: -0.2, rotateFactor: -12, zIndex: 1, defaultX: -180, defaultY: 14 },
  { xFactor: -0.3, yFactor: -0.4, rotateFactor: -5, zIndex: 2, defaultX: -90, defaultY: 4 },
  { xFactor: 0, yFactor: -0.5, rotateFactor: 2, zIndex: 5, defaultX: 0, defaultY: -8 },
  { xFactor: 0.3, yFactor: -0.4, rotateFactor: 6, zIndex: 3, defaultX: 90, defaultY: 4 },
  { xFactor: 0.6, yFactor: -0.2, rotateFactor: 11, zIndex: 1, defaultX: 180, defaultY: 14 },
];

const springConfig = { stiffness: 150, damping: 20, mass: 0.5 };
const bounceTransition = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

function InteractiveCard({
  image,
  config,
  mouseX,
  mouseY,
  hideOnMobile = false,
}: {
  image: (typeof DEFAULT_IMAGES)[0];
  config: (typeof CARD_CONFIGS)[0];
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  hideOnMobile?: boolean;
}) {
  const x = useSpring(
    useTransform(mouseX, [-1, 1], [config.defaultX + config.xFactor * -80, config.defaultX + config.xFactor * 80]),
    springConfig
  );
  const y = useSpring(
    useTransform(mouseY, [-1, 1], [config.defaultY + config.yFactor * -60, config.defaultY + config.yFactor * 60]),
    springConfig
  );
  const rotate = useSpring(
    useTransform(mouseX, [-1, 1], [-config.rotateFactor, config.rotateFactor]),
    springConfig
  );

  return (
    <motion.div
      className={`absolute w-[220px] h-[124px] md:w-[288px] md:h-[162px] shadow-xl overflow-hidden cursor-grab active:cursor-grabbing${hideOnMobile ? " hidden md:block" : ""}`}
      style={{
        x,
        y,
        rotate,
        zIndex: config.zIndex,
        borderRadius: image.borderRadius,
      }}
      whileHover={{ scale: 1.08, zIndex: 10 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <img
        src={image.src}
        alt={image.alt}
        className="w-full h-full object-cover"
        draggable={false}
      />
    </motion.div>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const ny = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    mouseX.set(Math.max(-1, Math.min(1, nx)));
    mouseY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-screen overflow-hidden flex flex-col bg-white"
      style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
    >
      <Navbar />

      {/* Main */}
      <div className="flex-1 flex flex-col items-center justify-start px-6 pt-32 md:pt-36 pb-10">
        {/* Headline */}
        <motion.h1
          className="text-center max-w-[1100px] mb-4 md:mb-6"
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: BRAND_BLUE,
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...bounceTransition, delay: 0.2 }}
        ><span>Your content deserves</span><br /><span>a better first impression.</span></motion.h1>

        {/* Interactive image stack */}
        <motion.div
          className="relative w-full flex items-center justify-center h-[180px] md:h-[210px] mb-4"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...bounceTransition, delay: 0.5 }}
        >
          <InteractiveCard image={DEFAULT_IMAGES[0]} config={CARD_CONFIGS[0]} mouseX={mouseX} mouseY={mouseY} hideOnMobile />
          <InteractiveCard image={DEFAULT_IMAGES[1]} config={CARD_CONFIGS[1]} mouseX={mouseX} mouseY={mouseY} />
          <InteractiveCard image={DEFAULT_IMAGES[2]} config={CARD_CONFIGS[2]} mouseX={mouseX} mouseY={mouseY} />
          <InteractiveCard image={DEFAULT_IMAGES[3]} config={CARD_CONFIGS[3]} mouseX={mouseX} mouseY={mouseY} />
          <InteractiveCard image={DEFAULT_IMAGES[4]} config={CARD_CONFIGS[4]} mouseX={mouseX} mouseY={mouseY} hideOnMobile />
        </motion.div>

        {/* Body text */}
        <motion.p
          className="text-center max-w-[520px] mb-5"
          style={{ color: "#000000", fontSize: "0.95rem", lineHeight: 1.6, opacity: 0.85 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.85, y: 0 }}
          transition={{ ...bounceTransition, delay: 0.7 }}
        >Don't let weak thumbnails bury content you worked hard to create.</motion.p>

        {/* Buttons */}
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...bounceTransition, delay: 0.85 }}
        >
          <a
            href="#contact"
            className="px-7 py-3 rounded-full text-white transition-transform hover:scale-105"
            style={{ backgroundColor: BRAND_BLUE, fontSize: "0.95rem" }}
          >Hire me</a>
          <a
            href="#work"
            className="px-7 py-3 rounded-full transition-colors hover:bg-gray-50"
            style={{ color: BRAND_BLUE, fontSize: "0.95rem" }}
          >View work</a>
        </motion.div>
      </div>
    </div>
  );
}