import { motion } from "motion/react";
import { Mail, MessageCircle } from "lucide-react";

const bounce = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

const CREAM = "#E5E1D4";
const BROWN = "#3F1C1A";
const INK_DIM = "rgba(63,28,26,0.7)";
const HAIRLINE = "rgba(63,28,26,0.14)";
const FONT = "'Manrope', sans-serif";
const DISPLAY = "'Coconat', sans-serif";

const EMAIL = "tanzeel.designs01@gmail.com";

// These must stay in sync with the "sameAs" arrays in the JSON-LD block in
// index.html. They are the same profiles, so they are declared in one place
// per file rather than duplicated across the page.
const SOCIALS = [
  { name: "X", href: "https://x.com/Tanzeelgfx" },
  { name: "Instagram", href: "https://www.instagram.com/tanzeelgfx/" },
  { name: "Facebook", href: "https://www.facebook.com/Tanzeelgfx" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/tanzeelgfx/" },
  { name: "Pinterest", href: "https://www.pinterest.com/tanzeelgfx/" },
];

export function FooterSection() {
  return (
    <footer
      className="w-full px-6 md:px-12 pt-8 md:pt-10 pb-6 md:pb-8"
      style={{ backgroundColor: CREAM, fontFamily: FONT, color: BROWN }}
    >
      <div className="w-full max-w-[1200px] mx-auto flex flex-col items-center text-center">
        {/* Headline */}
        <motion.h2
          style={{
            fontFamily: DISPLAY,
            fontWeight: 400,
            fontSize: "clamp(2.1rem, 5.4vw, 4rem)",
            lineHeight: 1.06,
            color: BROWN,
            maxWidth: "18ch",
          }}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ ...bounce, delay: 0.05 }}
        >
          Ready for a thumbnail that gets clicked?
        </motion.h2>

        {/* Subline */}
        <motion.p
          className="mt-4 max-w-[46ch] text-[14px] md:text-[15px] leading-[1.65]"
          style={{ color: INK_DIM, fontFamily: FONT }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ ...bounce, delay: 0.14 }}
        >
          Send me your video topic and let&apos;s build a thumbnail that makes
          people stop scrolling and press play.
        </motion.p>

        {/* Contact actions */}
        <motion.div
          className="flex flex-col sm:flex-row items-stretch justify-center gap-2.5 mt-7 md:mt-9"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ ...bounce, delay: 0.18 }}
        >
          <motion.a
            href="https://wa.me/923286469790"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2.5 rounded-full px-6 py-3"
            style={{ backgroundColor: BROWN, color: CREAM, fontWeight: 500, fontSize: "0.9rem" }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={bounce}
          >
            <MessageCircle className="w-4 h-4" />
            Message me on WhatsApp
            <span
              className="transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden
            >
              &rarr;
            </span>
          </motion.a>

          <motion.a
            href={`mailto:${EMAIL}`}
            className="group flex items-center justify-center gap-2.5 rounded-full px-6 py-3"
            style={{
              color: BROWN,
              border: `1px solid ${HAIRLINE}`,
              fontWeight: 500,
              fontSize: "0.9rem",
            }}
            whileHover={{ scale: 1.04, backgroundColor: "rgba(63,28,26,0.05)" }}
            whileTap={{ scale: 0.97 }}
            transition={bounce}
          >
            <Mail className="w-4 h-4" />
            Send me an email
            <span
              className="transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden
            >
              &rarr;
            </span>
          </motion.a>
        </motion.div>

        {/* Social links */}
        <motion.nav
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 mt-9 md:mt-11"
          aria-label="Social profiles"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: 0.24 }}
        >
          {SOCIALS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer me"
              // py-1.5 + inline-flex lifts each link to ~32px, clearing the
              // WCAG 2.2 AA minimum 24x24 CSS px touch target. Inline text
              // links are only 20px tall without it.
              className="group inline-flex items-center gap-1 py-1.5 text-[0.85rem] transition-opacity hover:opacity-60"
              style={{ color: INK_DIM, fontFamily: FONT, fontWeight: 500 }}
            >
              {social.name}
              <span
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              >
                &uarr;
              </span>
            </a>
          ))}
        </motion.nav>

        {/* Legal row */}
        <div
          className="w-full mt-11 md:mt-12 pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 text-[0.78rem]"
          style={{
            color: INK_DIM,
            fontFamily: FONT,
            borderTop: `1px solid ${HAIRLINE}`,
          }}
        >
          <span>&copy; 2026 Tanzeelgfx</span>
          <span>Designed and built by Tanzeel</span>
        </div>
      </div>
    </footer>
  );
}
