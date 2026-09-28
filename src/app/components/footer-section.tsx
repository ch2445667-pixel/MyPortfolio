import { motion, useReducedMotion } from "motion/react";
import { SPRING, reveal } from "../motion";

const CREAM = "#E5E1D4";
const BROWN = "#3F1C1A";
const INK_DIM = "rgba(63,28,26,0.6)";
const HAIRLINE = "rgba(63,28,26,0.14)";
const DISPLAY = "'Coconat', sans-serif";
const BODY = "'Manrope', sans-serif";

const SOCIAL_LINKS = [
  { name: "X", href: "https://x.com/Tanzeelgfx" },
  { name: "Instagram", href: "https://www.instagram.com/tanzeelgfx/" },
  { name: "Facebook", href: "https://www.facebook.com/Tanzeelgfx" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/tanzeelgfx/" },
  { name: "Pinterest", href: "https://www.pinterest.com/tanzeelgfx/" },
];

export function FooterSection() {
  const reduce = useReducedMotion();

  return (
    <footer
      className="w-full px-6 md:px-12 pt-14 pb-10"
      style={{ backgroundColor: CREAM, fontFamily: BODY }}
    >
      <div
        className="w-full max-w-[1100px] mx-auto"
        style={{ borderTop: `1px solid ${HAIRLINE}`, paddingTop: "2.5rem" }}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Brand */}
          <motion.div
            className="flex flex-col gap-1.5"
            {...reveal(0, 18)}
          >
            <span
              style={{
                fontFamily: DISPLAY,
                fontWeight: 400,
                fontSize: "1.4rem",
                lineHeight: 1,
                color: BROWN,
              }}
            >
              Tanzeelgfx
            </span>
            <span className="text-[0.82rem]" style={{ color: INK_DIM }}>
              YouTube thumbnail design
            </span>
          </motion.div>

          {/* Socials: text links, not icon blobs */}
          <motion.nav
            aria-label="Social links"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
            {...reveal(0.08, 18)}
          >
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.88rem] transition-opacity"
                style={{
                  color: BROWN,
                  fontFamily: BODY,
                  fontWeight: 500,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.55")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                {link.name}
              </a>
            ))}
          </motion.nav>
        </div>

        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[0.78rem]"
          style={{ borderTop: `1px solid ${HAIRLINE}`, color: INK_DIM }}
        >
          <span>&copy; 2026 Tanzeelgfx</span>
          <span>Built for creators who need the click</span>
        </div>
      </div>
    </footer>
  );
}
