import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

/**
 * Stacked-section scroll choreography.
 *
 * Every section after the hero is pulled up over the tail of the previous one
 * (see `.stack-item--pulled` in index.css). Each panel sticks with its bottom
 * edge on the fold once its end reaches the bottom of the viewport, so the
 * next section slides up and over it like a sheet. While that happens the
 * covered panel sinks back (scale + lift) and dims, and the incoming panel
 * trails its slot slightly before settling: a layered, parallax-style page.
 *
 * The `id` for each section lives on the outer wrapper, which is the panel's
 * natural (un-stuck) position. Anchors, scrollspy and deep links therefore
 * always land on the top of the section, never on its pinned end.
 */

/** How far (px) a panel trails its slot while it is climbing into view. */
const ENTER_LAG_PX = 48;
/** Depth cue for a covered panel: it shrinks, lifts and dims slightly. */
const RECEDE_SCALE = 0.95;
const RECEDE_LIFT_PX = 24;
const RECEDE_SHADE = 0.42;

interface StackProgress {
  /** 0 → 1 while the next panel climbs over this one. */
  leave: MotionValue<number>;
}

const StackProgressContext = createContext<StackProgress | null>(null);

/** Lets a section (the hero) react to the panel that is sliding over it. */
export function useStackLeave(): MotionValue<number> | null {
  return useContext(StackProgressContext)?.leave ?? null;
}

interface StackItemProps {
  /** Anchor / scrollspy target, kept on the wrapper's natural position. */
  id: string;
  /** Paint order: later sections slide over earlier ones. */
  order: number;
  children: ReactNode;
  /** Hero: top of the page, no rounded top or shadow. */
  first?: boolean;
  /** Footer: no pin and no scroll room after it. */
  last?: boolean;
}

export function StackItem({
  id,
  order,
  children,
  first = false,
  last = false,
}: StackItemProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const roomRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Measure the panel so the sticky inset can hold its bottom edge on the
  // fold (top = 100svh - panel height) while it is pinned.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const wrapper = wrapperRef.current;
    if (!panel || !wrapper) return;

    const sync = () => {
      wrapper.style.setProperty("--stack-h", `${panel.offsetHeight}px`);
    };
    sync();

    const observer = new ResizeObserver(sync);
    observer.observe(panel);
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, []);

  // 0 → 1 while this panel's top climbs from the fold to the top of the viewport.
  const { scrollYProgress: enter } = useScroll({
    target: wrapperRef,
    offset: ["start end", "start start"],
  });

  // 0 → 1 while the next panel climbs over this one: the empty room after the
  // panel scrolls past the fold at the same rate as the next panel climbs.
  const { scrollYProgress: leave } = useScroll({
    target: roomRef,
    offset: ["start end", "start start"],
  });

  const y = useTransform([enter, leave], ([enterValue, leaveValue]: number[]) => {
    if (prefersReducedMotion) return 0;
    const lag = first ? 0 : (1 - enterValue) * ENTER_LAG_PX;
    return lag - leaveValue * RECEDE_LIFT_PX;
  });
  const scale = useTransform(
    leave,
    [0, 1],
    [1, prefersReducedMotion || first ? 1 : RECEDE_SCALE]
  );
  const shade = useTransform(
    leave,
    [0, 1],
    [0, prefersReducedMotion || last ? 0 : RECEDE_SHADE]
  );

  const className = [
    "stack-item",
    first && "stack-item--first",
    last && "stack-item--last",
    !first && "stack-item--pulled",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={wrapperRef} id={id} className={className} style={{ zIndex: order }}>
      <StackProgressContext.Provider value={{ leave }}>
        <motion.div
          ref={panelRef}
          className="stack-panel"
          style={{ y, scale }}
        >
          {children}
          {!last && (
            <motion.div
              aria-hidden="true"
              className="stack-shade"
              style={{ opacity: shade }}
            />
          )}
        </motion.div>
      </StackProgressContext.Provider>
      <div ref={roomRef} className="stack-room" aria-hidden="true" />
    </div>
  );
}
