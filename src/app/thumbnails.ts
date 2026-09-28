import bonnieClyde from "../assets/thumbnails-web/bonnie and clyde thumb v1.jpg";
import claudeCheatcode from "../assets/thumbnails-web/claude cheatcode thumbnail v2.jpg";
import claudeThumb from "../assets/thumbnails-web/CLAUDE THUMB.jpg";
import editLikeNetflix from "../assets/thumbnails-web/edit like netflix white.jpg";
import ferrariLuce from "../assets/thumbnails-web/ferrari luce thumb v1.jpg";
import geopoliticsChess from "../assets/thumbnails-web/geopolitics chess v1.jpg";
import mrBeastWolf from "../assets/thumbnails-web/mr beast style wolf thumb.jpg";
import mrBeastV4 from "../assets/thumbnails-web/mrbeast thumbnail v4.jpg";
import musk from "../assets/thumbnails-web/musk thumbnail.jpg";
import n8n from "../assets/thumbnails-web/n8n thumbnail white.jpg";
import rafaleHunter from "../assets/thumbnails-web/rafale hunter thumbnail.jpg";
import taiwan from "../assets/thumbnails-web/taiwan thumbnail.jpg";
import cokeEffect from "../assets/thumbnails-web/the coke effect thumb.jpg";
import tiktokShop from "../assets/thumbnails-web/tiktok shop client v3.jpg";

/**
 * All portfolio work, in a stable display order.
 * Sourced from the optimized 1280px copies in assets/thumbnails-web
 * (regenerate with scripts/optimize-thumbnails.ps1 after editing originals).
 */
export const THUMBNAILS: string[] = [
  mrBeastWolf,
  rafaleHunter,
  tiktokShop,
  ferrariLuce,
  geopoliticsChess,
  cokeEffect,
  musk,
  claudeCheatcode,
  bonnieClyde,
  n8n,
  taiwan,
  claudeThumb,
  editLikeNetflix,
  mrBeastV4,
];

export const THUMBNAIL_COUNT = THUMBNAILS.length;

/** Interleaved so the two marquee rows never show adjacent pieces side by side. */
export const MARQUEE_ROW_ONE = THUMBNAILS.filter((_, i) => i % 2 === 0);
export const MARQUEE_ROW_TWO = THUMBNAILS.filter((_, i) => i % 2 === 1);
