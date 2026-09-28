import { Mail, MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useParallax } from "../use-parallax";
import { SPRING, reveal } from "../motion";

const CREAM = "#E5E1D4";
const BG = "#3F1C1A";
const SURFACE = "rgba(0,0,0,0.22)";
const BORDER = "rgba(229,225,212,0.14)";
const HAIRLINE = "rgba(229,225,212,0.12)";
const CREAM_DIM = "rgba(229,225,212,0.68)";
const FONT = "'Manrope', sans-serif";
const DISPLAY = "'Coconat', sans-serif";

const CHANNELS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    note: "Reply within 1 hour",
    href: "https://wa.me/923286469790",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    note: "Response within 24 hours",
    href: "mailto:tanzeel.designs01@gmail.com",
    external: false,
  },
];

export function ContactSection() {
  const reduce = useReducedMotion();
  const { ref, y } = useParallax(40, reduce);

  return (
    <section
      id="contact"
      ref={ref}
      className="w-full px-6 md:px-12 py-20 md:py-32"
      style={{ backgroundColor: BG, fontFamily: FONT, color: CREAM }}
    >
      <motion.div
        className="w-full max-w-[1100px] mx-auto flex flex-col items-center text-center"
        style={{ y }}
      >
        <motion.h2
          className="max-w-[16ch]"
          style={{
            fontFamily: DISPLAY,
            fontWeight: 400,
            fontSize: "clamp(1.9rem, 4.2vw, 3.2rem)",
            lineHeight: 1.05,
            color: CREAM,
          }}
          {...reveal(0)}
        >
          Your next thumbnail{" "}
          <span
            className="inline-block px-3 rounded-md"
            style={{ backgroundColor: CREAM, color: BG }}
          >
            starts here.
          </span>
        </motion.h2>

        <motion.p
          className="mt-6 max-w-[52ch] text-[15px] leading-[1.65]"
          style={{ color: CREAM_DIM, fontFamily: FONT }}
          {...reveal(0.08)}
        >
          Every day without a high-CTR thumbnail is views left on the table.
          Tell me what you are working on and I will tell you what I would do.
        </motion.p>

        {/* Channels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-[640px] mt-12 md:mt-14">
          {CHANNELS.map((channel, i) => {
            const Icon = channel.icon;
            return (
              <motion.a
                key={channel.label}
                href={channel.href}
                {...(channel.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group rounded-2xl p-7 md:p-8 flex flex-col items-center gap-3"
                style={{ backgroundColor: SURFACE, border: `1px solid ${BORDER}` }}
                {...reveal(i * 0.08, 24)}
                whileHover={reduce ? undefined : { y: -5, borderColor: "rgba(229,225,212,0.3)" }}
                whileTap={reduce ? undefined : { scale: 0.985 }}
                transition={SPRING}
              >
                <span
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300"
                  style={{ backgroundColor: "rgba(229,225,212,0.1)", color: CREAM }}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </span>

                <span
                  style={{
                    fontFamily: DISPLAY,
                    fontWeight: 400,
                    fontSize: "1.2rem",
                    color: CREAM,
                  }}
                >
                  {channel.label}
                </span>

                <span className="text-[0.85rem]" style={{ color: CREAM_DIM, fontFamily: FONT }}>
                  {channel.note}
                </span>
              </motion.a>
            );
          })}
        </div>

        <div
          className="mt-14 w-full flex items-center justify-center gap-6 text-[0.85rem] pt-8"
          style={{ borderTop: `1px solid ${HAIRLINE}`, color: CREAM_DIM, fontFamily: FONT }}
        >
          <span>Currently taking on five projects a month</span>
        </div>
      </motion.div>
    </section>
  );
}
