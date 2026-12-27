import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { THUMBNAIL_ITEMS, type Thumbnail } from "../thumbnails";
import { ThumbnailImage } from "./ThumbnailImage";

const ITEMS = THUMBNAIL_ITEMS;
const TOTAL = ITEMS.length;

const CARD_SIZES =
  "(min-width: 1400px) 311px, (min-width: 1024px) 23vw, (min-width: 640px) 45vw, 46vw";
const LIGHTBOX_SIZES =
  "(min-width: 1088px) 1040px, (min-width: 640px) 88vw, 92vw";

const ROUND_BUTTON =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-brown shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-colors hover:bg-[#f2eee4]";

function WorkCard({
  item,
  onOpen,
}: {
  item: Thumbnail;
  onOpen: (trigger: HTMLButtonElement) => void;
}) {
  return (
    <button
      type="button"
      onClick={(event) => onOpen(event.currentTarget)}
      aria-haspopup="dialog"
      className="work-card group relative block aspect-video w-full overflow-hidden rounded-xl border border-line-dark bg-brown"
    >
      <ThumbnailImage
        item={item}
        sizes={CARD_SIZES}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-cream/95 text-brown opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <Maximize2 className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}

export function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isLightboxOpen = activeIndex !== null;
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    // Wait for the dialog to unmount, then return focus to the card that opened it.
    window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? index : (index - 1 + TOTAL) % TOTAL
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index === null ? index : (index + 1) % TOTAL));
  }, []);

  // Scroll lock, initial focus and global keys while the preview is open.
  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isLightboxOpen, closeLightbox, showPrevious, showNext]);

  // Keep Tab / Shift+Tab inside the dialog.
  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      )
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const current = document.activeElement;

    if (!dialog.contains(current)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && current === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const currentIndex = activeIndex ?? 0;
  const activeItem = activeIndex === null ? null : ITEMS[activeIndex];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="on-light relative w-full bg-cream px-5 py-20 font-body text-brown sm:px-6 md:px-12 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="max-w-[660px]">
          <h2
            id="work-heading"
            className="max-w-[19ch] text-balance font-display text-[clamp(2.05rem,4.6vw,3.5rem)] font-normal leading-[1.05] text-brown"
          >
            Thumbnails I&apos;ve designed for creators.
          </h2>
          <p className="mt-4 max-w-[56ch] text-pretty text-[1rem] leading-[1.7] text-ink-muted md:mt-5 md:text-[1.05rem]">
            A few of my latest thumbnails, made to stop the scroll and get the
            play. Open any piece to view it full size.
          </p>
        </div>

        <ul
          aria-label="Thumbnail portfolio"
          className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 lg:grid-cols-4 lg:gap-5"
        >
          {ITEMS.map((item, index) => (
            <li key={item.id}>
              <WorkCard
                item={item}
                onOpen={(trigger) => openLightbox(index, trigger)}
              />
            </li>
          ))}
        </ul>

        <div className="on-dark mt-14 flex flex-col items-start gap-6 rounded-[1.75rem] bg-brown p-6 text-cream sm:p-8 md:mt-20 md:flex-row md:items-center md:justify-between md:gap-10 md:p-10">
          <div className="max-w-[46ch]">
            <h3 className="text-balance font-display text-[1.55rem] font-normal leading-[1.12] text-cream sm:text-[1.9rem]">
              Have a video coming up?
            </h3>
            <p className="mt-2 text-pretty text-[0.96rem] leading-[1.65] text-cream-muted sm:text-[1.02rem]">
              Send me the topic and I&apos;ll take it from there.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-cream px-6 text-[0.94rem] font-semibold text-brown transition-colors hover:bg-[#f2eee4]"
          >
            Start a project
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>

      {activeItem &&
        createPortal(
          <div
            className="lightbox-overlay on-dark fixed inset-0 z-[100] overflow-y-auto"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeLightbox();
            }}
          >
            <div
              className="flex min-h-full items-center justify-center px-3 py-16 sm:px-6 sm:py-20"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) closeLightbox();
              }}
            >
              <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label="Thumbnail preview"
                onKeyDown={handleDialogKeyDown}
                className="relative w-full max-w-[1040px]"
              >
                <div className="aspect-video w-full overflow-hidden rounded-xl border border-line-cream bg-brown shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                  <ThumbnailImage
                    item={activeItem}
                    sizes={LIGHTBOX_SIZES}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close thumbnail preview"
                  className={`${ROUND_BUTTON} absolute -top-14 right-0`}
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>

                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous thumbnail"
                  className={`${ROUND_BUTTON} absolute left-2 top-1/2 -translate-y-1/2 sm:left-3 xl:-left-7`}
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next thumbnail"
                  className={`${ROUND_BUTTON} absolute right-2 top-1/2 -translate-y-1/2 sm:right-3 xl:-right-7`}
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>

                <p aria-live="polite" className="sr-only">
                  Thumbnail {currentIndex + 1} of {TOTAL}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
