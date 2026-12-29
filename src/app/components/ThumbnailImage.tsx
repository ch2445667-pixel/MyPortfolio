import { useState } from "react";
import { ImageOff } from "lucide-react";
import type { Thumbnail } from "../thumbnails";

interface ThumbnailImageProps {
  item: Thumbnail;
  /** Matches the CSS layout width so the browser picks the right WebP variant. */
  sizes: string;
  className?: string;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
  /** Override to "" when the surrounding block is decorative. */
  alt?: string;
  draggable?: boolean;
}

/**
 * Responsive WebP image with a 1280px JPEG fallback and a graceful in-frame
 * placeholder if the file fails to load.
 */
export function ThumbnailImage({
  item,
  sizes,
  className = "",
  loading = "lazy",
  decoding = "async",
  alt,
  draggable = false,
}: ThumbnailImageProps) {
  const [failed, setFailed] = useState(false);
  const altText = alt ?? item.alt;

  if (failed) {
    const decorative = altText === "";
    return (
      <div
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : altText}
        aria-hidden={decorative ? true : undefined}
        className={`flex items-center justify-center bg-white/15 text-white ${className}`}
      >
        <ImageOff aria-hidden className="h-7 w-7 opacity-70" />
      </div>
    );
  }

  const webpSrcSet = `${item.webp[480]} 480w, ${item.webp[768]} 768w, ${item.webp[1280]} 1280w`;

  return (
    <picture className="block h-full w-full">
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={item.jpeg}
        srcSet={`${item.jpeg} 1280w`}
        sizes={sizes}
        alt={altText}
        width={1280}
        height={720}
        loading={loading}
        decoding={decoding}
        draggable={draggable}
        onError={() => setFailed(true)}
        className={className}
      />
    </picture>
  );
}
