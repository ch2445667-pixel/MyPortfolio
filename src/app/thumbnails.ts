/**
 * Portfolio metadata. Image files are resolved through Vite so the build can
 * fingerprint and optimise them; regenerate the web derivatives from the raw
 * originals with `python scripts/optimize-thumbnails.py`.
 *
 * Gallery cards show the thumbnail alone, so each piece only carries honest
 * alt text describing what is actually in the frame (used as the accessible
 * name of the card and preview). We do not label work as client or concept
 * here, or attach results, because that context is not recorded in the source
 * files.
 */
export interface Thumbnail {
  id: string;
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

function thumbnail(id: string, baseName: string, alt: string): Thumbnail {
  return {
    id,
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
    "High contrast gaming thumbnail pairing a shocked face with a wolf for a MrBeast style video"
  ),
  thumbnail(
    "iphone-teardown",
    "iphone teardown thumbnail",
    "iPhone teardown thumbnail showing a disassembled blue iPhone laid out in parts beside a man in glasses"
  ),
  thumbnail(
    "sneaker-review",
    "sneaker thumb",
    "Sneaker review thumbnail showing a hand holding a mismatched three color Nike Dunk with I tried them all text"
  ),
  thumbnail(
    "rafale-hunter",
    "rafale hunter thumbnail",
    "Aviation thumbnail showing a Rafale fighter jet over a hunter scene with bold overlaid text"
  ),
  thumbnail(
    "china-war",
    "china war thumbnail",
    "Geopolitics thumbnail showing Xi Jinping's eyes behind miniature container ships, with a blue US-flagged ship surrounded by red Chinese-flagged ships"
  ),
  thumbnail(
    "ferrari-luce",
    "ferrari luce thumb v1",
    "Luxury automotive thumbnail featuring a Ferrari under dramatic night lighting"
  ),
  thumbnail(
    "geopolitics-chess",
    "geopolitics chess v1",
    "Geopolitics explainer thumbnail using a chess piece metaphor beside world map imagery"
  ),
  thumbnail(
    "coke-effect",
    "the coke effect thumb",
    "Coke themed video thumbnail with a drink can and strong red and cream contrast"
  ),
  thumbnail(
    "musk-interview",
    "musk thumbnail",
    "Elon Musk interview thumbnail with a close-up portrait and single-word headline"
  ),
  thumbnail(
    "trump-documentary",
    "trump documentry thumbnail",
    "Political documentary thumbnail with Donald Trump's face behind a grid of black-and-white portraits and the text The New World Order and Who Rules Next"
  ),
  thumbnail(
    "bonnie-clyde",
    "bonnie and clyde thumb v1",
    "True crime style thumbnail for a Bonnie and Clyde story with two portrait subjects"
  ),
  thumbnail(
    "n8n-workflow",
    "n8n thumbnail white",
    "n8n automation workflow thumbnail with connected node diagram and clean minimal layout"
  ),
  thumbnail(
    "taiwan-documentary",
    "taiwan thumbnail",
    "Taiwan documentary thumbnail with map graphic and restrained editorial typography"
  ),
  thumbnail(
    "claude-thumb",
    "CLAUDE THUMB",
    "Claude AI thumbnail using abstract shapes and a single large keyword for strong recall"
  ),
  thumbnail(
    "edit-like-netflix",
    "edit like netflix white",
    "Video editing tutorial thumbnail styled after a streaming service with light neutral palette"
  ),
  thumbnail(
    "practice-irl",
    "practice irl thumb 2",
    "Challenge style thumbnail showing a worried man in a vest in front of a chain-link fence and a rusty Warning Do Not Enter sign beside a watchtower and industrial plant"
  ),
];
