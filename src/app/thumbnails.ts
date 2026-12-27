/**
 * Portfolio metadata. Image files are resolved through Vite so the build can
 * fingerprint and optimise them; regenerate the web derivatives from the raw
 * originals with `python scripts/optimize-thumbnails.py`.
 *
 * Each piece carries a display title, a niche/category caption and honest alt
 * text describing what is actually in the frame. We do not label work as
 * client or concept here, or attach results, because that context is not
 * recorded in the source files.
 */
export interface Thumbnail {
  id: string;
  title: string;
  category: string;
  alt: string;
  /** 1280px JPEG fallback for browsers without WebP. */
  jpeg: string;
  /** Responsive WebP variants. */
  webp: {
    480: string;
    768: string;
    1280: string;
  };
}

const FILES = import.meta.glob<string>(
  "../assets/thumbnails-web/*.{jpg,webp}",
  { eager: true, query: "?url", import: "default" }
);

function asset(fileName: string): string {
  const url = FILES[`../assets/thumbnails-web/${fileName}`];
  if (!url) {
    throw new Error(`Missing thumbnail asset: ${fileName}`);
  }
  return url;
}

function thumbnail(
  id: string,
  baseName: string,
  title: string,
  category: string,
  alt: string
): Thumbnail {
  return {
    id,
    title,
    category,
    alt,
    jpeg: asset(`${baseName}.jpg`),
    webp: {
      480: asset(`${baseName}-480.webp`),
      768: asset(`${baseName}-768.webp`),
      1280: asset(`${baseName}-1280.webp`),
    },
  };
}

export const THUMBNAIL_ITEMS: Thumbnail[] = [
  thumbnail(
    "mr-beast-wolf",
    "mr beast style wolf thumb",
    "MrBeast-style wolf challenge",
    "Entertainment",
    "High contrast gaming thumbnail pairing a shocked face with a wolf for a MrBeast style video"
  ),
  thumbnail(
    "iphone-teardown",
    "iphone teardown thumbnail",
    "iPhone teardown",
    "Tech",
    "iPhone teardown thumbnail showing a disassembled blue iPhone laid out in parts beside a man in glasses"
  ),
  thumbnail(
    "sneaker-review",
    "sneaker thumb",
    "Nike Dunk sneaker review",
    "Fashion & gear",
    "Sneaker review thumbnail showing a hand holding a mismatched three color Nike Dunk with I tried them all text"
  ),
  thumbnail(
    "rafale-hunter",
    "rafale hunter thumbnail",
    "Rafale fighter jet",
    "Aviation",
    "Aviation thumbnail showing a Rafale fighter jet over a hunter scene with bold overlaid text"
  ),
  thumbnail(
    "tiktok-shop",
    "tiktok shop client v3",
    "TikTok Shop product promo",
    "E-commerce",
    "TikTok Shop client thumbnail with a product cutout and oversized promotional text"
  ),
  thumbnail(
    "ferrari-luce",
    "ferrari luce thumb v1",
    "Ferrari Luce at night",
    "Automotive",
    "Luxury automotive thumbnail featuring a Ferrari under dramatic night lighting"
  ),
  thumbnail(
    "geopolitics-chess",
    "geopolitics chess v1",
    "Geopolitics as a chess match",
    "Geopolitics",
    "Geopolitics explainer thumbnail using a chess piece metaphor beside world map imagery"
  ),
  thumbnail(
    "coke-effect",
    "the coke effect thumb",
    "The Coke effect",
    "Brand storytelling",
    "Coke themed video thumbnail with a drink can and strong red and cream contrast"
  ),
  thumbnail(
    "musk-interview",
    "musk thumbnail",
    "Elon Musk interview",
    "Interviews",
    "Elon Musk interview thumbnail with a close-up portrait and single-word headline"
  ),
  thumbnail(
    "claude-cheatcode",
    "claude cheatcode thumbnail v2",
    "Claude AI cheat code",
    "AI & tech",
    "Claude AI cheat code thumbnail with a terminal prompt and technical overlay text"
  ),
  thumbnail(
    "bonnie-clyde",
    "bonnie and clyde thumb v1",
    "Bonnie and Clyde",
    "True crime",
    "True crime style thumbnail for a Bonnie and Clyde story with two portrait subjects"
  ),
  thumbnail(
    "n8n-workflow",
    "n8n thumbnail white",
    "n8n automation workflow",
    "Automation",
    "n8n automation workflow thumbnail with connected node diagram and clean minimal layout"
  ),
  thumbnail(
    "taiwan-documentary",
    "taiwan thumbnail",
    "Taiwan documentary",
    "Geopolitics",
    "Taiwan documentary thumbnail with map graphic and restrained editorial typography"
  ),
  thumbnail(
    "claude-thumb",
    "CLAUDE THUMB",
    "Claude AI thumbnail",
    "AI & tech",
    "Claude AI thumbnail using abstract shapes and a single large keyword for strong recall"
  ),
  thumbnail(
    "edit-like-netflix",
    "edit like netflix white",
    "Edit like Netflix",
    "Video editing",
    "Video editing tutorial thumbnail styled after a streaming service with light neutral palette"
  ),
  thumbnail(
    "mrbeast-v4",
    "mrbeast thumbnail v4",
    "Challenge reaction",
    "Entertainment",
    "Clickbait challenge thumbnail with extreme facial expression and heavy outline text"
  ),
];
