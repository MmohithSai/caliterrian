# Design

Captured from the shipping code (`src/index.css`, homepage components) and the locked 2026 redesign decisions in `REDESIGN_STATUS.md`. This system is **locked identity**: refine it, never replace it.

## Theme

Dark, cinematic, facility-first. Near-black blue-tinted base; photography under scrims is the surface. Scene: a prospective member on a phone at night, deciding whether this gym is serious. The dark theme is the gym at golden hour on video, not "dark mode."

## Color

Strategy: **Committed** — one electric blue carries the identity across glows, ticks, connectors, and states on a near-black field.

- `--color-obsidian: #0B1016` — page background
- `--color-surface: #131B25` — cards/surfaces (elevated: `#1A2230`)
- Border: `#1E2A38`
- **Caliterrain Blue** `#2E8DFF` (hover `#1F6FE0`, ink `#04101F`, bright tint `#6FB0FF`)
- Secondary text: `#9AA7B6`; hint text `#5C6B7C`
- Deep-band background: `#03070D` (journey)
- Gold `#F2B84B` — reserved for mastery/final-stage moments only
- Success `#34D399`, danger `#F87171`

Rules: blue glow is an accent (shadows, 1px ticks, node rings), never a wash. Gold appears only at journey summits.

## Typography

- Display: **Bebas Neue** — uppercase, line-height 0.85–0.92, tracking 0.01–0.06em. Two-tone convention: white headline + one blue accent word (`.ct-display .accent`).
- Body/UI: **Manrope** 300–800. Uppercase micro-labels at 600–700 weight with 0.22–0.34em tracking.
- Eyebrow grammar: `.ct-eyebrow` — blue uppercase Manrope with a leading 2px glowing tick.
- Stats and counters use tabular figures.

## Components

- `.ct-media` — cinematic media slot: parallax layer, scrim, CSS color grade, hover zoom; placeholder variant with blueprint grid + moving sheen.
- `.ct-card` — surface card, blue edge-glow lift on hover.
- `.ct-node` / `.ct-skill` — skill-tree nodes with mastered/in-progress/available/locked states.
- `.ct-connector` — gradient hairlines joining stages (connectors, not grids).
- `.ct-ring` — conic-gradient progress rings.
- Buttons: sharp corners (`--radius: 2px` globally), primary blue with glow shadow and a light sweep on hover.
- `ClosingCta` — the one closing band every inner page ends on (deep field, blue light from above, two-tone heading, trial + WhatsApp).
- `Modal` — native `<dialog>` shell for every pop-up (trial booking, spin wheel, gallery lightbox, video players).
- `ProofLines` — verified figures set as display type, one claim per line. No percentage rings, no metric tiles.
- `.ct-input` / `.ct-label` — form fields; 16px on phones so iOS does not zoom on focus.

## Motion

- Lenis smooth scroll + GSAP (journey timeline, 3D gallery focus transitions) + framer-motion + React Bits (SplitText, CountUp, SpotlightCard, Magnet, GlareHover, ClickSpark, Particles, DotGrid, ElectricBorder, ShinyText, FuzzyText).
- Lenis runs on mouse/trackpad devices only (`src/lib/smoothScroll.js`); touch and reduced-motion keep native scrolling.
- Atmosphere layers: Particles (cursor-parallax blue specks) behind every PageHero band; interactive DotGrid (proximity glow + inertia scatter + click ripple) as the fixed backdrop of every inner page (`PageBackdrop`). ElectricBorder is reserved for offer/reward moments only. No flat blue bands: blue is light and accent, never a wash.
- House easing: `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-quint family). Durations 220–800ms.
- Scroll reveals: `.scroll-fade` rise-and-fade with staggered delays.
- Every animation has a `prefers-reduced-motion: reduce` fallback. This is non-negotiable.

## Layout

- Sharp geometry: 2px radius, 1px hairline borders, thin blue scrollbar.
- Sections vary density deliberately; one dominant element per section.
- Film grain / noise overlays at 0.03–0.04 opacity for texture.
