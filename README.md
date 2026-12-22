# InteractUp — Redesign (Hackathon Build)

An agency-grade, high-contrast civic redesign of **InteractUp** (`www.interactup.in`), built strictly from `interactup.in-DESIGN.md` tokens (`Montserrat` + `Inter`, `#0F172A` navy ink, `#5B21B6` purple, `#1D4ED8` blue, `#F8FAFC` / `#FFFFFF` surfaces, `4px` architectural radii).

## Tech Stack
- **React 19 + Vite + TypeScript + Tailwind CSS v4**
- **Lenis + GSAP + ScrollTrigger** (single unified RAF via `gsap.ticker`)
- **Three.js + React Three Fiber** (lazy-loaded 3D architectural sculpture with pointer parallax)
- **Lucide React** (consistent architectural SVG iconography)

## Setup & Local Development

```bash
npm install
npm run dev
```

Build and typecheck:

```bash
npm run typecheck
npm run build
npm run preview
```

## Key Architecture & Files
- `src/styles/tokens.css` & `src/styles/tokens.json` — Design tokens exported from `interactup.in-DESIGN.md`.
- `src/components/intro/LogoRevealIntro.tsx` — Preloads and plays the 32-frame InteractUp logo reveal on `<canvas>` (`public/logo-frames/frame-01.webp`..`frame-32.webp`), falling back to the final frame on slow devices or reduced motion.
- `src/components/hero/HeroSection.tsx` & `HeroCanvas3D.tsx` — Circular `clip-path` hero reveal over a lazy-loaded WebGL sculpture, paired with `CharSplitReveal` and `BlurToSharp`.
- `src/components/ui/Button.tsx` — Unified accessible button system implementing all 11 motion variants (`liquid-arrow` primary, `viewfinder` secondary, plus 9 contextual variants).
- `src/components/services/ServicesSection.tsx` — Sticky editorial index, live hover/tap preview, asymmetric grid, `MaskRise`, 3D tilt, and `arrow-reveal` CTAs for all 13+ InteractUp ecosystems.
- `src/components/transitions/TrackMatteTransition.tsx` — Scroll-scrubbed track matte wipes between sections.
- `ANIMATIONS.md` — Full inventory of every animation, duration, library, and reduced-motion fallback.
- `MOTION_QA.md` — Desktop (`1440px`) and mobile (`390px`) visual & motion audit scores.
