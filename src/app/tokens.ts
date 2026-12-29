/**
 * Shared brand + contact tokens for places that cannot use the CSS custom
 * properties in src/styles/theme.css (class fallbacks, link builders, etc.).
 * Keep the values here in sync with theme.css.
 */
export const COLORS = {
  ink: "#1D1E23",
  white: "#FFFFFF",
  gradientFrom: "#576AF7",
  gradientTo: "#3347F4",
} as const;

export const FONTS = {
  display: "'Coconat', 'Manrope', system-ui, sans-serif",
  body: "'Manrope', system-ui, sans-serif",
} as const;

const WHATSAPP_MESSAGE = [
  "Hi Tanzeel, I'd like a thumbnail for my next video.",
  "",
  "Video topic:",
  "Channel niche:",
  "Deadline:",
].join("\n");

const WHATSAPP_NUMBER = "923286469790";

/** Builds a WhatsApp chat link with a prefilled draft. */
export function whatsappHrefFor(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Notion "Thumbnail Project Brief" form. The "Start a project" buttons (footer
 * CTA and Work banner) open it in a new tab. KEEP IN SYNC with the matching
 * links in index.html.
 */
const BRIEF_FORM_URL =
  "https://tanzeelgfx.notion.site/445472d42b5080e59b64dda2a828bbf2?pvs=105";

export const CONTACT = {
  email: "tanzeel.designs01@gmail.com",
  whatsappHref: whatsappHrefFor(WHATSAPP_MESSAGE),
  briefHref: BRIEF_FORM_URL,
} as const;

// Must stay in sync with the "sameAs" arrays in the JSON-LD block in index.html.
export const SOCIALS = [
  { name: "X", href: "https://x.com/Tanzeelgfx" },
  { name: "Instagram", href: "https://www.instagram.com/tanzeelgfx/" },
  { name: "Facebook", href: "https://www.facebook.com/Tanzeelgfx" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/tanzeelgfx/" },
  { name: "Pinterest", href: "https://www.pinterest.com/tanzeelgfx/" },
] as const;
