import image_9e79f5501b63a3a3e96cc226be653e3e01fd57eb from 'figma:asset/9e79f5501b63a3a3e96cc226be653e3e01fd57eb.png'
import img_dont_use_elevator from 'figma:asset/4975c19e8c29bc5886c8641fd1c7fd3e91a66c1e.png';
import img_design_167 from 'figma:asset/059ffededc7df89a3beaadbb28d01b7f1522bbd8.png';
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const BRAND_BLUE = "#0279BB";
const BG = "#1A1A1A";
const INK = "#FFFFFF";
const INK_DIM = "rgba(255,255,255,0.65)";
const SURFACE = "#262626";
const BORDER = "rgba(255,255,255,0.12)";
const FONT = "'Bricolage Grotesque', sans-serif";
const bounce = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

const STATS = [
  { value: "90%", label: "of top-performing videos have custom thumbnails" },
  { value: "2s", label: "is all you get to grab a viewer\u2019s attention" },
  { value: "10x", label: "more clicks with a high-CTR thumbnail" },
];

const REASONS = [
  {
    number: "01",
    title: "You Have 2 Seconds. Make Them Count.",
    description:
      "Your thumbnail is the very first thing a viewer sees. Before they read the title, before they check your channel name, they see the image. A weak thumbnail means your video never gets a chance.",
  },
  {
    number: "02",
    title: "The Algorithm Rewards Clicks",
    description:
      "YouTube\u2019s algorithm pushes videos with higher click-through rates. Better packaging means more clicks, more impressions, and a compounding growth loop that builds your channel over time.",
  },
  {
    number: "03",
    title: "Title + Thumbnail = One System",
    description:
      "The best creators treat the thumbnail and title as a single unit. They work together to create curiosity, promise value, and make the viewer feel like they\u2019d be missing out if they scrolled past.",
  },
];

export function PackagingSection() {
  return (
    <section
      id="why"
      className="w-full px-4 md:px-8 pt-20 md:pt-28 pb-12 md:pb-16"
      style={{ backgroundColor: BG, fontFamily: FONT, color: INK }}
    >
      <div className="w-full max-w-[1100px] mx-auto">
        {/* Eyebrow */}
        <motion.div
          className="flex items-center gap-3 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ ...bounce, delay: 0.05 }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "999px",
              backgroundColor: BRAND_BLUE,
              boxShadow: `0 0 12px ${BRAND_BLUE}`,
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontSize: "0.78rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: INK,
              fontWeight: 600,
            }}
          >The Ugly Truth</span>
        </motion.div>

        {/* Headline + subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 md:mb-20">
          <motion.h2
            className="tracking-[-0.03em]"
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: "clamp(2.2rem, 6vw, 4.6rem)",
              lineHeight: 0.98,
              color: INK,
              maxWidth: "780px",
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...bounce, delay: 0.15 }}
          >
            Packaging is the<span> </span>
            <span style={{ color: BRAND_BLUE }}>make or break</span> for your videos.
          </motion.h2>
          <motion.p
            className="max-w-[340px] lg:text-right"
            style={{
              color: INK_DIM,
              fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
              lineHeight: 1.7,
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...bounce, delay: 0.25 }}
          >
            Your video could be a masterpiece. But if the thumbnail doesn't stop the scroll, it dies unseen.
          </motion.p>
        </div>

        {/* Image row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-16 md:mb-24">
          <motion.div
            className="rounded-[20px] overflow-hidden aspect-[16/9]"
            style={{ border: `1px solid ${BORDER}`, boxShadow: "0 20px 60px -25px rgba(0,0,0,0.6)" }}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ ...bounce, delay: 0.2 }}
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <ImageWithFallback
              src={image_9e79f5501b63a3a3e96cc226be653e3e01fd57eb}
              alt="YouTube video player"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            className="rounded-[20px] overflow-hidden aspect-[16/9]"
            style={{ border: `1px solid ${BORDER}`, boxShadow: "0 20px 60px -25px rgba(0,0,0,0.6)" }}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ ...bounce, delay: 0.3 }}
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <ImageWithFallback
              src={img_dont_use_elevator}
              alt="Don't use elevator thumbnail"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            className="rounded-[20px] overflow-hidden aspect-[16/9]"
            style={{ border: `1px solid ${BORDER}`, boxShadow: "0 20px 60px -25px rgba(0,0,0,0.6)" }}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ ...bounce, delay: 0.4 }}
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <ImageWithFallback
              src={img_design_167}
              alt="Design #167 thumbnail"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6 mb-16 md:mb-24">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.value}
              className="group rounded-[20px] p-6 md:p-7"
              style={{
                backgroundColor: SURFACE,
                color: "#FFFFFF",
                border: `1px solid ${BORDER}`,
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ ...bounce, delay: 0.1 + i * 0.12 }}
              whileHover={{ y: -4, backgroundColor: BRAND_BLUE }}
            >
              <motion.span
                className="block tracking-[-0.03em] mb-3 text-[#0279BB] group-hover:text-white transition-colors duration-300"
                style={{
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: "clamp(2.4rem, 4.5vw, 3.6rem)",
                  lineHeight: 1,
                }}
                initial={{ scale: 0.6 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ ...bounce, delay: 0.2 + i * 0.12 }}
              >
                {stat.value}
              </motion.span>
              <span
                style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.55,
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Reasons */}
        <div className="flex flex-col">
          {REASONS.map((reason, i) => (
            <motion.div
              key={reason.number}
              className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-10 py-8 md:py-10"
              style={{
                borderTop: i === 0 ? `1px solid ${BORDER}` : "none",
                borderBottom: `1px solid ${BORDER}`,
              }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ ...bounce, delay: 0.1 + i * 0.1 }}
              whileHover={{ x: 8 }}
            >
              <span
                className="flex-shrink-0 md:w-[100px]"
                style={{
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: "clamp(2.2rem, 3.6vw, 3rem)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                  color: BRAND_BLUE,
                }}
              >
                {reason.number}
              </span>
              <h3
                className="flex-shrink-0 md:w-[280px] tracking-[-0.01em]"
                style={{
                  fontFamily: FONT,
                  fontWeight: 700,
                  fontSize: "clamp(1.15rem, 1.6vw, 1.45rem)",
                  lineHeight: 1.2,
                  color: INK,
                }}
              >
                {reason.title}
              </h3>
              <p
                className="flex-1"
                style={{
                  fontSize: "clamp(0.92rem, 1vw, 1rem)",
                  lineHeight: 1.7,
                  color: INK_DIM,
                }}
              >
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
