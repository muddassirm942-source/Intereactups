# InteractUp Services Index (`SERVICES.md`)

## Overview
Replaced the previous services card grid with an editorial **Sticky-Scroll Service Index** (`src/components/services/ServicesSection.tsx` + `src/components/services/ServicesSection.module.css`), lazy-loaded in its own Vite chunk (`ServicesSection-*.js` + `ServicesSection-*.css`).

## Layout
- **Desktop (`1440px`)**: `40%` left column sticky at `top: 96px` with the uppercase `"Services"` accent label, large `Montserrat` 900 display heading (`clamp(2.85rem, 5.8vw, 5.5rem)`), existing intro copy, and live `300ms` ticking active index (`01`–`07`). `60%` right column contains the hairline-divided vertical stack of 7 rows.
- **Mobile (`390px`) & Tablet (`768px`)**: Stacked heading above a full-row accordion (`min-height: 76px`, `>= 44px` tap target) where the `4:5` mobile image renders above the title.
- **One Row Open at a Time**: Click or hover on desktop (tap on mobile) opens one row (`700ms ease-out` expansion, `500ms` reverse close), reveals the `ImageSlot` (`900ms` left-edge `clip-path` wipe + `1.12 -> 1.0` scale), rises the title (`0.6s`), and fades in the description after the image is `80%` revealed (`720ms` delay).

## Completed Tiers
- **Tier A (Complete & Verified)**:
  - Sticky left heading (`top: 96px`)
  - 7 hairline-divided service rows (`01`–`07`, exact site copy)
  - Single open row at a time (click/hover on desktop, tap accordion on mobile)
  - `ImageSlot` left-edge `clip-path` wipe (`900ms`) + `1.12 -> 1.0` scale + grayscale `0%` saturation (`600ms` color transition)
  - Title mask rise (`0.6s`), delayed description fade (`720ms`), rotating `"Open"` indicator, and `300ms` index digit tick
  - Full keyboard accordion (`Tab`, `Enter`, `Space`, `ArrowUp`, `ArrowDown`) + `2px` accent `:focus-visible` ring offset `3px`
  - `prefers-reduced-motion` `200ms` fade fallback
  - Lazy-loaded images below row `02`, explicit `width`/`height`, mobile `srcSet`, and lazy-loaded JS chunk
- **Tier B (Complete)**:
  - Desktop scroll-linked row entrance (`scale 0.94 -> 1.0`, `80ms` stagger, GSAP ScrollTrigger scrub)
  - Desktop pointer image tilt (`±4deg`, `power3.out` spring settle)
  - Desktop open-image Lenis scroll parallax (`disableParallax={!isDesktop}`)
  - Slow horizontal marquee strip (`INTERACTUP` at `8%` opacity, `36s` continuous loop, pauses on hover and `prefers-reduced-motion`)
- **Cut / Deferred**: None — both Tier A and Tier B were implemented.

## Image IDs (`public/services/`)
All 7 images were cropped strictly to the clean photo region (removing the surrounding dark studio block):
- `service-01` — Mind Nutrients (`4:3` desktop `/services/service-01.webp`, `4:5` mobile `/services/service-01-mobile.webp`)
- `service-02` — Live Projects (`4:3` desktop `/services/service-02.webp`, `4:5` mobile `/services/service-02-mobile.webp`)
- `service-03` — InspireTalk (Leadership) (`4:3` desktop `/services/service-03.webp`, `4:5` mobile `/services/service-03-mobile.webp`)
- `service-04` — Theatre Group (`4:3` desktop `/services/service-04.webp`, `4:5` mobile `/services/service-04-mobile.webp`)
- `service-05` — LinkedIn Personal Branding (`4:3` desktop `/services/service-05.webp`, `4:5` mobile `/services/service-05-mobile.webp`)
- `service-06` — Blueprint Syndicate (`4:3` desktop `/services/service-06.webp`, `4:5` mobile `/services/service-06-mobile.webp`)
- `service-07` — Corporate Collaborations & Competitions (`4:3` desktop `/services/service-07.webp`, `4:5` mobile `/services/service-07-mobile.webp`)

## Screenshots
Saved under `SERVICES_SCREENSHOTS/`:
- `services-1440-light.png` & `services-1440-dark.png`
- `services-768-light.png` & `services-768-dark.png`
- `services-390-light.png` & `services-390-dark.png`
