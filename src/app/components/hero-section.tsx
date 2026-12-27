import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { THUMBNAIL_ITEMS, type Thumbnail } from "../thumbnails";
import { ThumbnailImage } from "./ThumbnailImage";

// Interleaved so the two marquee rows never show adjacent pieces side by side.
const ROW_ONE = THUMBNAIL_ITEMS.filter((_, index) => index % 2 === 0);
const ROW_TWO = THUMBNAIL_ITEMS.filter((_, index) => index % 2 === 1);

const STATS = [
  { value: "200+", label: "Thumbnails designed" },
  { value: "24h", label: "Delivery time" },
  { value: "10+", label: "Satisfied clients" },
];

const MARQUEE_SIZES =
  "(min-width: 1024px) 288px, (min-width: 768px) 256px, (min-width: 640px) 208px, 176px";

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: Thumbnail[];
  reverse?: boolean;
}) {
  return (
    <div className="marquee-row overflow-hidden">
      <div
        className={`marquee-track flex w-max ${
          reverse ? "marquee-track--right" : "marquee-track--left"
        }`}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 gap-2.5 pr-2.5 md:gap-3 md:pr-3"
          >
            {items.map((item) => (
              <div
                key={`${item.id}-${copy}`}
                className="aspect-video w-44 shrink-0 overflow-hidden rounded-lg border border-line-cream bg-brown sm:w-52 md:w-64 lg:w-72"
              >
                <ThumbnailImage
                  item={item}
                  sizes={MARQUEE_SIZES}
                  loading="eager"
                  decoding="async"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  // null = follow the system motion preference; otherwise the visitor chose.
  const [motionChoice, setMotionChoice] = useState<"play" | "pause" | null>(
    null
  );
  const isPaused =
    motionChoice === null
      ? Boolean(prefersReducedMotion)
      : motionChoice === "pause";

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="on-dark relative w-full overflow-hidden bg-brown font-body text-cream"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center px-5 pb-8 pt-28 text-center sm:px-6 sm:pt-32 md:pb-10 md:pt-40">
        <h1
          id="hero-heading"
          className="max-w-[15ch] text-balance font-display text-[clamp(2.35rem,6.2vw,4.4rem)] font-normal leading-[1.03] tracking-normal text-cream"
        >
          Your videos deserve to be clicked.
        </h1>

        <p className="mt-5 max-w-[56ch] text-pretty text-[0.98rem] leading-[1.7] text-cream-muted sm:text-[1.05rem] md:mt-6">
          I&apos;m Muhammad Tanzeel, a YouTube thumbnail designer. I design
          every thumbnail like a mini ad with one job: making the right viewer
          stop and click.
        </p>

        <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center md:mt-8">
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cream px-6 text-[0.94rem] font-semibold text-brown transition-colors hover:bg-[#f2eee4]"
          >
            Start a project
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="#work"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-cream-strong px-6 text-[0.94rem] font-semibold text-cream transition-colors hover:bg-cream hover:text-brown"
          >
            See recent work
            <ArrowDown className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <dl className="mt-9 flex w-full max-w-[620px] items-stretch justify-center md:mt-11">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex min-w-0 flex-1 flex-col-reverse items-center gap-1.5 px-2 sm:px-5 md:px-8 ${
                index > 0 ? "border-l border-line-cream" : ""
              }`}
            >
              <dt className="text-[0.76rem] font-medium leading-[1.35] text-cream-muted sm:text-[0.82rem]">
                {stat.label}
              </dt>
              <dd className="font-display text-[clamp(1.45rem,3vw,2.05rem)] leading-none text-cream">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="pb-8 md:pb-12">
        <div
          aria-hidden="true"
          data-paused={isPaused ? "true" : "false"}
          data-user-play={motionChoice === "play" ? "true" : "false"}
          className="marquee marquee-mask flex flex-col gap-2.5 overflow-hidden md:gap-3.5"
        >
          <MarqueeRow items={ROW_ONE} />
          <MarqueeRow items={ROW_TWO} reverse />
        </div>

        <div className="mx-auto mt-4 flex max-w-[1400px] justify-center px-5 sm:px-6 md:mt-5 md:justify-end md:px-12">
          <button
            type="button"
            onClick={() => setMotionChoice(isPaused ? "play" : "pause")}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-cream-strong px-4 text-[0.82rem] font-medium text-cream transition-colors hover:bg-cream hover:text-brown"
          >
            {isPaused ? (
              <Play className="h-4 w-4" aria-hidden />
            ) : (
              <Pause className="h-4 w-4" aria-hidden />
            )}
            {isPaused ? "Play motion" : "Pause motion"}
          </button>
        </div>
      </div>
    </section>
  );
}
