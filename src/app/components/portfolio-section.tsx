import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { CONTACT } from "../tokens";
import { THUMBNAIL_ITEMS, type Thumbnail } from "../thumbnails";
import { ThumbnailImage } from "./ThumbnailImage";
import { EASE_OUT, Reveal } from "./reveal";

const ITEMS = THUMBNAIL_ITEMS;
const TOTAL = ITEMS.length;

const CARD_SIZES =
  "(min-width: 1400px) 311px, (min-width: 1024px) 23vw, (min-width: 640px) 45vw, 46vw";
const LIGHTBOX_SIZES =
  "(min-width: 1088px) 1040px, (min-width: 640px) 88vw, 92vw";

const ROUND_BUTTON =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition-[filter] hover:brightness-110";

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
      className="work-card group relative block aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-ink"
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
        className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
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
      className="on-light relative w-full bg-ink bg-pattern-light px-5 py-20 font-body text-white sm:px-6 md:px-12 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <Reveal className="max-w-[660px]">
          <h2
            id="work-heading"
            className="max-w-[19ch] text-balance font-display text-[clamp(2.05rem,4.6vw,3.5rem)] font-normal leading-[1.05] text-white"
          >
            Made to stop the scroll.
          </h2>
          <p className="mt-4 max-w-[56ch] text-pretty text-[1rem] leading-[1.55] text-white-muted md:mt-5 md:text-[1.05rem]">
            Recent thumbnails I&apos;ve designed for creators. Click any one to
            see it full size.
          </p>
        </Reveal>

        <ul
          aria-label="Thumbnail portfolio"
          className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 md:grid-cols-3 lg:grid-cols-4 lg:gap-5"
        >
          {ITEMS.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: (index % 4) * 0.07,
                ease: EASE_OUT,
              }}
            >
              <WorkCard
                item={item}
                onOpen={(trigger) => openLightbox(index, trigger)}
              />
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
          className="on-dark mt-14 flex flex-col items-start gap-6 rounded-[1.75rem] bg-pattern-gradient p-6 text-white sm:p-8 md:mt-20 md:flex-row md:items-center md:justify-between md:gap-10 md:p-10"
        >
          <div className="max-w-[46ch]">
            <h3 className="text-balance font-display text-[1.55rem] font-normal leading-[1.12] text-white sm:text-[1.9rem]">
              Got a video coming up?
            </h3>
            <p className="mt-2 text-pretty text-[0.96rem] leading-[1.5] text-white-muted sm:text-[1.02rem]">
              Send me the topic. I&apos;ll bring the thumbnail idea.
            </p>
          </div>
          <a
            href={CONTACT.briefHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-[0.94rem] font-semibold text-white transition-[background-color,border-color,transform] hover:border-white/40 hover:bg-white/20 active:scale-[0.98]"
          >
            Start a project
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        </motion.div>
      </div>

      {activeItem &&
        createPortal(
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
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
              <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label="Thumbnail preview"
                onKeyDown={handleDialogKeyDown}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.32, ease: EASE_OUT }}
                className="relative w-full max-w-[1040px]"
              >
                <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/20 bg-ink shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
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
              </motion.div>
            </div>
          </motion.div>,
          document.body
        )}
    </section>
  );
}
