import { useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * Stacked-section scroll choreography.
 *
 * The hero scrolls away in normal flow (`flow`). The Work section follows it
 * normally too (`base`), and from there every section is pulled up over the
 * tail of the previous one (see `.stack-item--pulled` in index.css). Each
 * stacked panel sticks with its bottom edge on the fold once its end reaches
 * the bottom of the viewport, so the next section slides up and over it like
 * a sheet. While that happens the covered panel sinks back (scale + lift) and
 * dims, and the incoming panel trails its slot slightly before settling: a
 * layered, parallax-style page.
 *
 * All of that motion (enter lag, recede, shade) is a native CSS scroll-driven
 * animation on view timelines (see `.stack-*` in index.css), so the sticky
 * pinning and the transforms are calculated on the compositor together
 * instead of being chased by a JavaScript scroll listener. Nothing in this
 * component subscribes to scroll.
 *
 * The `id` for each section lives on the outer wrapper, which is the panel's
 * natural (un-stuck) position. Anchors, scrollspy and deep links therefore
 * always land on the top of the section, never on its pinned end.
 */

interface StackItemProps {
  /** Anchor / scrollspy target, kept on the wrapper's natural position. */
  id: string;
  /** Paint order: later sections slide over earlier ones. */
  order: number;
  children: ReactNode;
  /** Hero: top of the page, no rounded top or shadow. */
  first?: boolean;
  /**
   * Hero: scrolls away in normal flow. No pin, no trailing room and no
   * cover progress, so the next section never slides on top of it.
   */
  flow?: boolean;
  /**
   * First stacked section (Work): sits in normal flow directly after the
   * hero, so it enters without the slide-in lag but still pins for the next
   * section to climb over it.
   */
  base?: boolean;
  /** Footer: no pin and no scroll room after it. */
  last?: boolean;
}

export function StackItem({
  id,
  order,
  children,
  first = false,
  flow = false,
  base = false,
  last = false,
}: StackItemProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Measure the panel so the sticky inset can hold its bottom edge on the
  // fold (top = 100svh - panel height) while it is pinned. Only fires when the
  // panel's own height changes (layout, resize, accordion), never on scroll.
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

  const className = [
    "stack-item",
    first && "stack-item--first",
    flow && "stack-item--flow",
    base && "stack-item--base",
    last && "stack-item--last",
    !first && !base && "stack-item--pulled",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={wrapperRef} id={id} className={className} style={{ zIndex: order }}>
      <div ref={panelRef} className="stack-panel">
        {children}
        {!last && !flow && <div aria-hidden="true" className="stack-shade" />}
      </div>
      <div className="stack-room" aria-hidden="true" />
    </div>
  );
}
