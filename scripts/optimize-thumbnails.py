"""Generate web-ready thumbnail images from the raw source folder.

Outputs, per source image, into src/assets/thumbnails-web/:
  <name>.jpg         1280px JPEG fallback
  <name>-480.webp    480px WebP
  <name>-768.webp    768px WebP
  <name>-1280.webp   1280px WebP

Run from the project root:
  python scripts/optimize-thumbnails.py
"""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SOURCE = ROOT / ".source-assets" / "Thumbnails"
FALLBACK_SOURCE = ROOT / "src" / "assets" / "Thumbnails"
DEFAULT_OUT = ROOT / "src" / "assets" / "thumbnails-web"
WIDTHS = (480, 768, 1280)


def flatten(image: Image.Image) -> Image.Image:
    """Drop transparency onto the site's cream background before encoding."""
    if image.mode in ("RGBA", "LA") or "transparency" in image.info:
        rgba = image.convert("RGBA")
        background = Image.new("RGB", rgba.size, (229, 225, 212))
        background.paste(rgba, mask=rgba.getchannel("A"))
        return background
    return image.convert("RGB")


def resize_to_width(image: Image.Image, width: int) -> Image.Image:
    scale = min(1.0, width / image.width)
    size = (round(image.width * scale), round(image.height * scale))
    return image.resize(size, Image.Resampling.LANCZOS)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", type=Path, default=None)
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT)
    args = parser.parse_args()

    source = args.source or (DEFAULT_SOURCE if DEFAULT_SOURCE.exists() else FALLBACK_SOURCE)
    if not source.exists():
        raise SystemExit(f"Source folder not found: {source}")

    args.out.mkdir(parents=True, exist_ok=True)
    total_jpg = 0
    total_webp = 0

    for path in sorted(source.iterdir()):
        if path.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
            continue

        with Image.open(path) as original:
            image = ImageOps.exif_transpose(original)
            image = flatten(image)
            stem = path.stem

            full = resize_to_width(image, WIDTHS[-1])
            jpg_path = args.out / f"{stem}.jpg"
            full.save(jpg_path, "JPEG", quality=82, optimize=True, progressive=True)
            total_jpg += jpg_path.stat().st_size

            webp_sizes = []
            for width in WIDTHS:
                variant = resize_to_width(image, width)
                webp_path = args.out / f"{stem}-{width}.webp"
                variant.save(webp_path, "WEBP", quality=80, method=6)
                webp_sizes.append(webp_path.stat().st_size)
                total_webp += webp_path.stat().st_size

            print(
                f"{path.name}: jpg {jpg_path.stat().st_size / 1024:.0f} KB, "
                + ", ".join(
                    f"{w}px {s / 1024:.0f} KB" for w, s in zip(WIDTHS, webp_sizes)
                )
            )

    print(f"\nTotal JPEG: {total_jpg / 1024 / 1024:.2f} MB")
    print(f"Total WebP (all widths): {total_webp / 1024 / 1024:.2f} MB")


if __name__ == "__main__":
    main()
