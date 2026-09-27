import { motion } from "motion/react";
import logoImg from "../../imports/nkkll.jpg";

const BRAND_BLUE = "#0279BB";
const bounceTransition = { type: "spring", stiffness: 220, damping: 22, mass: 1 };

export function Navbar() {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        padding: "20px 16px 0",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      <motion.nav
        style={{
          pointerEvents: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 16px",
          width: "100%",
          maxWidth: "672px",
          backgroundColor: BRAND_BLUE,
          borderRadius: "999px",
          boxShadow: "0 8px 32px rgba(2,121,187,0.22)",
          fontFamily: "'Bricolage Grotesque', sans-serif",
        }}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...bounceTransition, delay: 0.05 }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{ display: "flex", alignItems: "center", flexShrink: 0 }}
        >
          <img
            src={logoImg}
            alt="tanzeelgfx logo"
            style={{ height: 44, width: 44, objectFit: "cover", borderRadius: "999px" }}
            draggable={false}
          />
        </a>

        {/* Nav Links */}
        <ul
          style={{
            alignItems: "center",
            gap: "28px",
            listStyle: "none",
            margin: 0,
            padding: 0,
            fontSize: "0.9rem",
          }}
          className="hidden md:flex"
        >
          <li>
            <a
              href="#work"
              style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.85)")}
            >
              Work
            </a>
          </li>
          <li>
            <a
              href="#process"
              style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.85)")}
            >
              Process
            </a>
          </li>
          <li>
            <a
              href="#why"
              style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.85)")}
            >
              Why
            </a>
          </li>
          <li>
            <a
              href="#contact"
              style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.85)")}
            >
              Contact
            </a>
          </li>
        </ul>

        {/* CTA Button */}
        <a
          href="#contact"
          style={{
            backgroundColor: "#ffffff",
            color: BRAND_BLUE,
            fontSize: "0.88rem",
            fontWeight: 700,
            padding: "8px 20px",
            borderRadius: "999px",
            textDecoration: "none",
            flexShrink: 0,
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
          onMouseDown={e => (e.currentTarget.style.transform = "scale(0.96)")}
          onMouseUp={e => (e.currentTarget.style.transform = "scale(1.05)")}
        >
          Hire me
        </a>
      </motion.nav>
    </div>
  );
}
