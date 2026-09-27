import chartImg from '../../imports/Document-2.png'
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const bounce = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

export function CaseStudySection() {
  return (
    <section className="w-full px-4 md:px-8 py-12 md:py-20" style={{ backgroundColor: "#0279BB" }}>
      <motion.div
        className="w-full max-w-[1100px] mx-auto rounded-[32px] p-6 md:p-12 flex flex-col md:flex-row gap-6 md:gap-12 items-stretch shadow-2xl"
        style={{ backgroundColor: "#FFFFFF" }}
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ ...bounce, delay: 0.1 }}
      >
        {/* Left Inner Card */}
        <motion.div
          className="flex-shrink-0 w-full md:w-[440px] rounded-[24px] p-6 md:p-8 flex flex-col gap-5 border border-black/5"
          style={{ backgroundColor: "#F9FBFC" }}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ ...bounce, delay: 0.3 }}
        >
          {/* Header row */}
          <div className="flex items-center justify-between">
            <span className="text-black/40 text-[13px] font-bold tracking-[0.1em] uppercase">Metric</span>
            <span className="flex items-center gap-2 text-black/60 text-[12px] font-semibold tracking-wide">
              <span
                className="inline-block w-[10px] h-[10px] rounded-[3px]"
                style={{ backgroundColor: "#0279BB" }}
              />
              Before vs. After
            </span>
          </div>

          {/* Big percentage */}
          <motion.div
            className="tracking-[-0.04em]"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "clamp(3rem, 6vw, 4.5rem)",
              lineHeight: 1,
              fontWeight: 800,
              color: "#0279BB"
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ ...bounce, delay: 0.5 }}
          >
            +37%
          </motion.div>

          {/* Chart */}
          <motion.div
            className="w-full flex-1 min-h-[140px] rounded-[12px] overflow-hidden bg-white p-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...bounce, delay: 0.6 }}
          >
            <ImageWithFallback
              src={chartImg}
              alt="Click-through rate growth chart"
              className="w-full h-full object-contain"
            />
          </motion.div>
        </motion.div>

        {/* Right Text Column */}
        <div className="flex-1 flex flex-col justify-center gap-5 py-2">
          {/* Case Study pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...bounce, delay: 0.3 }}
          ><span
              className="inline-block rounded-full px-4 py-1.5 text-[12px] font-semibold tracking-wide text-white uppercase"
              style={{ backgroundColor: "#0279BB" }}
            >Client Win</span></motion.div>

          {/* Title */}
          <motion.h3
            className="text-black leading-[1.05] tracking-[-0.04em]"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
              fontWeight: 800
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...bounce, delay: 0.4 }}
          >
            <span className="block">Increase in</span>
            <span className="block" style={{ color: "#0279BB" }}>Click Through Rate</span>
          </motion.h3>

          {/* Description */}
          <motion.p
            className="text-[14px] md:text-[15px] leading-[1.6] max-w-[360px]"
            style={{ color: "#444444" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...bounce, delay: 0.5 }}
          ><span>Most creators lose views before the video even starts, because of a weak thumbnail. I design thumbnails using proven CTR frameworks, so your content finally gets the attention it deserves.</span></motion.p>

          {/* CTA */}
          <motion.a
            href="#contact"
            onClick={(e: React.MouseEvent) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-black text-[13px] font-bold tracking-wide group"
            style={{ textDecorationLine: "underline", textUnderlineOffset: "4px" }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ ...bounce, delay: 0.6 }}
            whileHover={{ x: 6 }}
          >
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            <span>Stop Losing Views. Book Now.</span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}