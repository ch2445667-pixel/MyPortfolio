import bonnieClyde from "../assets/thumbnails-web/bonnie and clyde thumb v1.jpg";
import claudeCheatcode from "../assets/thumbnails-web/claude cheatcode thumbnail v2.jpg";
import claudeThumb from "../assets/thumbnails-web/CLAUDE THUMB.jpg";
import editLikeNetflix from "../assets/thumbnails-web/edit like netflix white.jpg";
import ferrariLuce from "../assets/thumbnails-web/ferrari luce thumb v1.jpg";
import geopoliticsChess from "../assets/thumbnails-web/geopolitics chess v1.jpg";
import iphoneTeardown from "../assets/thumbnails-web/iphone teardown thumbnail.jpg";
import mrBeastWolf from "../assets/thumbnails-web/mr beast style wolf thumb.jpg";
import mrBeastV4 from "../assets/thumbnails-web/mrbeast thumbnail v4.jpg";
import musk from "../assets/thumbnails-web/musk thumbnail.jpg";
import n8n from "../assets/thumbnails-web/n8n thumbnail white.jpg";
import rafaleHunter from "../assets/thumbnails-web/rafale hunter thumbnail.jpg";
import sneaker from "../assets/thumbnails-web/sneaker thumb.jpg";
import taiwan from "../assets/thumbnails-web/taiwan thumbnail.jpg";
import cokeEffect from "../assets/thumbnails-web/the coke effect thumb.jpg";
import tiktokShop from "../assets/thumbnails-web/tiktok shop client v3.jpg";

/**
 * All portfolio work, in a stable display order, each with alt text that
 * describes what the thumbnail actually shows. Generic alt text
 * ("Portfolio thumbnail 1") tells neither a screen reader user nor a crawler
 * what the image contains, and is a documented on-page SEO weakness.
 *
 * Sourced from the optimized 1280px copies in assets/thumbnails-web
 * (regenerate with scripts/optimize-thumbnails.ps1 after editing originals).
 */
export const THUMBNAIL_ITEMS: Array<{ src: string; alt: string }> = [
  {
    src: mrBeastWolf,
    alt: "High contrast gaming thumbnail pairing a shocked face with a wolf for a MrBeast style video",
  },
  {
    src: iphoneTeardown,
    alt: "iPhone teardown thumbnail showing a disassembled blue iPhone laid out in parts beside a man in glasses",
  },
  {
    src: sneaker,
    alt: "Sneaker review thumbnail showing a hand holding a mismatched three color Nike Dunk with I tried them all text",
  },
  {
    src: rafaleHunter,
    alt: "Aviation thumbnail showing a Rafale fighter jet over a hunter scene with bold overlaid text",
  },
  {
    src: tiktokShop,
    alt: "TikTok Shop client thumbnail with a product cutout and oversized promotional text",
  },
  {
    src: ferrariLuce,
    alt: "Luxury automotive thumbnail featuring a Ferrari under dramatic night lighting",
  },
  {
    src: geopoliticsChess,
    alt: "Geopolitics explainer thumbnail using a chess piece metaphor beside world map imagery",
  },
  {
    src: cokeEffect,
    alt: "Coke themed video thumbnail with a drink can and strong red and cream contrast",
  },
  {
    src: musk,
    alt: "Elon Musk interview thumbnail with a close-up portrait and single-word headline",
  },
  {
    src: claudeCheatcode,
    alt: "Claude AI cheat code thumbnail with a terminal prompt and technical overlay text",
  },
  {
    src: bonnieClyde,
    alt: "True crime style thumbnail for a Bonnie and Clyde story with two portrait subjects",
  },
  {
    src: n8n,
    alt: "n8n automation workflow thumbnail with connected node diagram and clean minimal layout",
  },
  {
    src: taiwan,
    alt: "Taiwan documentary thumbnail with map graphic and restrained editorial typography",
  },
  {
    src: claudeThumb,
    alt: "Claude AI thumbnail using abstract shapes and a single large keyword for strong recall",
  },
  {
    src: editLikeNetflix,
    alt: "Video editing tutorial thumbnail styled after a streaming service with light neutral palette",
  },
  {
    src: mrBeastV4,
    alt: "Clickbait challenge thumbnail with extreme facial expression and heavy outline text",
  },
];

