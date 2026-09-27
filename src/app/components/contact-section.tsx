import { Mail, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

const BRAND_BLUE = "#0279BB";
const BG = "#1A1A1A";
const SURFACE = "#262626";
const BORDER = "rgba(255,255,255,0.12)";
const FONT = "'Bricolage Grotesque', sans-serif";
const bounce = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

export function ContactSection() {
  return (
    <section
      id="contact"
      className="w-full px-4 md:px-8 pt-24 md:pt-32 pb-32 md:pb-44"
      style={{ backgroundColor: BG, fontFamily: FONT, color: "#FFFFFF" }}
    >
      <div className="w-full max-w-[1100px] mx-auto flex flex-col items-center text-center">
        {/* Headline */}
        <motion.h2
          className="tracking-[-0.03em]"
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: "clamp(2.4rem, 7vw, 5.4rem)",
            lineHeight: 0.98,
            color: "#FFFFFF",
            maxWidth: "960px",
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ ...bounce, delay: 0.15 }}
        >
          Your next thumbnail<span> </span>
          <span style={{ color: BRAND_BLUE }}>starts here.</span>
        </motion.h2>

        <motion.p
          className="mt-8 md:mt-10 max-w-[600px]"
          style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: "clamp(0.95rem, 1.1vw, 1.1rem)",
            lineHeight: 1.7,
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ ...bounce, delay: 0.25 }}
        >Every day without a high-CTR thumbnail is views left on the table. I'm taking only 5 clients this month grab your spot before it's gone.</motion.p>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7 w-full max-w-[680px] mt-16 md:mt-24">
          <motion.a
            href="https://wa.me/923286469790"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-4 p-7 md:p-9 rounded-[22px]"
            style={{
              backgroundColor: SURFACE,
              border: `1px solid ${BORDER}`,
              color: "#FFFFFF",
            }}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ ...bounce, delay: 0.4 }}
            whileHover={{ y: -6, backgroundColor: BRAND_BLUE }}
            whileTap={{ scale: 0.97 }}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center transition-colors duration-300"
              style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            >
              <MessageCircle className="w-6 h-6" />
            </div>
            <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: "1.25rem", letterSpacing: "-0.01em" }}>
              WhatsApp
            </span>
            <span style={{ fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.7 }}>
              Reply within 1 hour
            </span>
          </motion.a>

          <motion.a
            href="mailto:tanzeel.designs01@gmail.com"
            className="group flex flex-col items-center gap-4 p-7 md:p-9 rounded-[22px]"
            style={{
              backgroundColor: SURFACE,
              border: `1px solid ${BORDER}`,
              color: "#FFFFFF",
            }}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ ...bounce, delay: 0.5 }}
            whileHover={{ y: -6, backgroundColor: BRAND_BLUE }}
            whileTap={{ scale: 0.97 }}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center transition-colors duration-300"
              style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            >
              <Mail className="w-6 h-6" />
            </div>
            <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: "1.25rem", letterSpacing: "-0.01em" }}>
              Email
            </span>
            <span style={{ fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.7 }}>
              Response within 24 hours
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
