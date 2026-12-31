# Tanzeelgfx Portfolio

Portfolio site for Muhammad Tanzeel, a YouTube thumbnail designer. Built with
React 18, Vite 6, Tailwind CSS v4 and Motion.

## Running the code

This project uses **pnpm**.

- `pnpm install` installs dependencies.
- `pnpm dev` starts the Vite development server on `0.0.0.0:3000`.
- `pnpm build` creates a production build in `dist/`.
- `pnpm preview` serves the production build locally.

## Content and structure

- `src/app/App.tsx` is the page shell: skip link, fixed `<Navbar />`, `main`
  with the Hero, Work, Process, Why, Pricing and FAQ sections, then the
  footer. Every section and the footer are wrapped in a `StackItem` from
  `section-stack.tsx`, which owns the section `id` (`hero`, `work`, `process`,
  `why`, `pricing`, `faq`, `contact`); the inner `<section>`/`<footer>`
  elements no longer carry ids. The hero and Work scroll just like normal
  sections; from Work onward the wrapped sections overlap and stack over one
  another as you scroll (see "Motion and scroll behaviour" below).
  The navbar is fixed at the top and never scrolls away. At rest it is a
  compact white rounded card, 680px wide and 56px tall on tablet/desktop
  (52px on mobile), sitting 20/24/28px from the top, with a 36–40px logo,
  ink section links and the blue gradient "Let's work" button, over the
  gradient hero. On scroll it morphs into a thin rectangular scroll-progress
  bar: desktop/tablet 56px → 16px tall (mobile 52px → 14px), sliding up to sit
  10px from the top edge, corner radius 12px → 4px (10px → 4px on mobile),
  with a frosted glass track and a left-to-right fill, over a full-width
  transparent-to-black gradient scrim that fades in with the collapsed state
  (no blur on the scrim itself). Its content fades out by 40px of scroll,
  becomes inert and is removed from the accessibility tree, and the bar expands
  back to the full navigation when you return to the top. The fill tracks total
  page scroll progress.
  The footer is the closing CTA on ink (headline, subline and two buttons:
  the WhatsApp gradient pill plus a glass "Start a project" button that opens
  the Notion project-brief form in a new tab) with a gradient bottom bar
  holding the social links and legal row, and it is the `#contact` anchor, so
  the navbar "Let's work" button scrolls to it. It fills one viewport with the
  CTA centred and the gradient bar on the fold. The Work banner's "Start a
  project" button opens the same Notion form. The navbar links are Work,
  Process, Why me, Pricing and FAQ (no separate Contact link); the "Let's
  work" button goes to `#contact`.
- The Pricing section (`pricing-section.tsx`) sits between Why and FAQ: a
  gradient band with rounded bottom corners on the ink surface, with three
  white plan cards (Single Thumbnail, Creator Pack, Channel Partner)
  overlapping its lower edge. Each "Get started" button opens WhatsApp with a
  draft naming that package. Plan names, prices, descriptions and feature
  lists live in the `PLANS` array at the top of the component (and are
  mirrored in the static fallback).
- `src/app/tokens.ts` holds the shared brand colours, font stacks, contact
  links (prefilled WhatsApp draft, Notion brief form URL) and social profile
  URLs. The brief form link is mirrored as plain `href`s in the static
  fallback in `index.html` - update both when it changes.
- `src/app/thumbnails.ts` is the portfolio list: alt text and image paths for
  each of the 16 pieces. Gallery cards show only the thumbnail (no title or
  category text); a card's accessible name comes from its alt text, and the
  lightbox previews the image alone. The Work grid is 2 columns on phones and
  3 columns from 768px up (so the 16th item sits alone on the last row).
- `src/app/components/` contains one component per section plus
  `section-stack.tsx` (stacked slide-over/parallax wrapper), `navbar.tsx`,
  `hero-section.tsx`, `reveal.tsx` (shared easing and reveal variants),
  `ThumbnailImage.tsx` (responsive `<picture>` with a JPEG fallback and an
  in-frame error state) and `error-boundary.tsx`.
- `src/app/intro.ts` holds the shared intro timeline constants
  (`INTRO.scramble`, `hold`, `slide`, `navDelay`) and `shouldPlayIntro()`.
- `src/styles/` holds self-hosted `@font-face` rules (`fonts.css`), Tailwind
  theme tokens (`theme.css`, including the logo-derived pattern textures) and
  global focus, skip-link, marquee, work-card, lightbox, section-stack and
  reduced-motion rules (`index.css`).

## Motion and scroll behaviour

- **Intro (fresh visits only):** on a visit at the top of the page with no
  hash and no reduced-motion preference, an ink backdrop with the light
  pattern covers the viewport while the hero heading sits centred at its normal
  size. It types and scrambles in, holds briefly, then glides up into its hero
  slot while the backdrop fades out to the gradient. The navbar drops in
  during the slide (`INTRO.navDelay`), and the hero subline, stats count-up
  and marquee reveal together at that same beat. Scrolling before it lands
  (or opening a hash link / restored scroll position) skips the intro.
  `prefers-reduced-motion` skips it too.
- **Navbar morph:** see the navbar notes above (`navbar.tsx`:
  `MORPH_RANGE_PX = 120`, `COLLAPSE_PX = 40`, `TARGET_TOP_GAP_PX = 10`).
- **Section stack (`section-stack.tsx` + `.stack-*` rules in `index.css`):**
  the hero (`flow`) scrolls away in normal flow and the Work section (`base`)
  follows it in normal flow too - no pin, no negative pull and no slide-in
  lag - so Work never slides on top of the hero and its top edge simply meets
  the hero's bottom. Work is the base of the stack: from Work onward every
  section is pulled up over the tail of the previous one. Each panel fills at
  least one viewport (`100svh`), sticks with its bottom edge on the fold while
  it is being covered, and then recedes (scales to 0.95, lifts 24px and dims
  under a 42% veil) as the next panel climbs over it. The incoming panel
  trails 48px behind its slot before settling into place, which gives the
  layered parallax feel. Panels have rounded top corners (20–32px) and a soft
  top shadow. z-index ascends from hero (1) to footer (7), so later sections
  always paint on top. The footer is not pinned
  and has no trailing scroll room. Each section's `id` lives on the wrapper's
  natural, un-stuck position, so anchor links, deep links (`/#pricing`),
  scrollspy and the mobile menu all land with the panel top at the viewport
  top. Panel heights are measured into `--stack-h` (kept in sync with a
  `ResizeObserver`), so FAQ accordion changes re-pin the geometry correctly.
  The enter lag, recede (scale/lift) and shade are native CSS scroll-driven
  animations (`.stack-*` keyframes under `@supports (animation-timeline:
  view())`), driven by named view timelines on the wrapper (`--stack-enter`)
  and its trailing room (`--stack-leave`, scoped with `timeline-scope`).
  Nothing in `section-stack.tsx` or `hero-section.tsx` subscribes to scroll
  for this, so the panels stay in lockstep with sticky pinning on the
  compositor instead of being chased by a JavaScript scroll listener (which
  caused the visible jitter). Browsers without scroll-driven animations still
  get the sticky stacking, just without the lag, recede and shade (the shade
  defaults to `opacity: 0`). With `prefers-reduced-motion`, the stack is
  disabled entirely: panels flow in normal document order with natural
  heights, no pinning, overlap, scaling, dimming, rounded edges or shadows,
  and `--stack-room` is 0.

## Images and fonts

- Thumbnails are served from `src/assets/thumbnails-web/` as WebP at 480, 768
  and 1280 px wide plus a 1280 px JPEG fallback. Regenerate those derivatives
  from the raw originals in `.source-assets/Thumbnails/` with:

  ```sh
  python scripts/optimize-thumbnails.py
  ```

  `.source-assets/` is ignored by git and is not part of the deployed build.
- `public/assets/og-cover.jpg` is generated by
  `powershell -ExecutionPolicy Bypass -File scripts\make-og-image.ps1`.
- Fonts: Manrope (variable, `src/assets/fonts/Manrope-latin.woff2`) is loaded
  via `@font-face` in `fonts.css` and is the only bundled web font. The display
  token still lists `Coconat` first, but no `@font-face` is registered for it
  (and `Coconat-Regular.otf` is not requested), so headings currently render
  in Manrope. There are no third-party font requests.

## Static fallback

`index.html` contains a text-first fallback inside `#root` so crawlers and
visitors without JavaScript still get the page copy, landmarks, section ids
and contact links. A `<noscript>` note at the top tells visitors they are
seeing the static version. Before React mounts, `public/boot.js` adds
`html.js-boot` so the ink surface with the logo pattern covers the gap.
The fallback header is fixed at the top and repeats the navbar's rest
geometry (52px tall, 20px from the top on mobile; 56px tall, 24/28px from the
top at `sm`/`md`, 680px max width). Where CSS scroll-driven animations are supported, it also
mirrors the app's morph on desktop/tablet (collapse to a 16px bar with 4px
corners, 10px from the top, glass track + rectangular scroll-progress fill,
content fading out) and cross-fades the surface/glass/fill on mobile. Hero,
Work, Process, Why, Pricing and FAQ use the same pattern backgrounds and copy
as the app; Work shows the same 16 thumbnails as plain images, Pricing lists
the same three packages, and the footer repeats the closing CTA on ink
(headline, subline and two contact buttons) with a gradient bottom bar for
the social links and legal row, as the `#contact` target. React replaces it
when it mounts. The fallback is not a pixel-identical copy of the app: the
lightbox, FAQ accordion, intro, navbar scrollspy/mobile menu and the stacked
section slide-over/parallax exist only in the React version (the fallback's
sections simply flow in order). When updating section copy, gallery items or
contact details, update both `src/app/` and the fallback in `index.html`.

## Deployment notes

- Security headers (including CSP) live in `public/_headers` (Netlify-style
  hosts) and `vercel.json` (Vercel). The CSP allows only same-origin styles,
  scripts, fonts and images.
- `guidelines/Guidelines.md` records project conventions for AI tooling.
