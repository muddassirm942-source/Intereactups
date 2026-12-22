# InteractUp Redesign — Motion QA & Visual Audit (`MOTION_QA.md`)

**Tooling:** Headless Microsoft Edge via Playwright (`1440×900` Desktop, `390×844` Mobile, and `prefers-reduced-motion: reduce`), plus pixel-level inspection of 11 rendered screenshots.  
**Result:** 0 console errors, 0 page errors, 0px horizontal overflow (`scrollWidth === 1440` on desktop, `scrollWidth === 390` on mobile), `Montserrat` & `Inter` verified loaded via `document.fonts.check`.

---

## Section-by-Section Motion QA Scores (1–5 Scale)

| Component / Section | Purpose | Placement | Restraint | Feel | Craft | Avg | Status & Notes |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **32-Frame Logo Reveal + Middle-Dot Arch Transition** (`IntroTransition.tsx`) | 5 | 5 | 5 | 5 | 5 | **5.0** | Calibrated middle-dot anchor (`49.44%`, `33.68%`) verified via `getBoundingClientRect()` on both `1440×900` (`717, 384`) and `390×844` (`193, 373`); `0.00-0.30s` dot pulse, `0.30-1.30s` `inset(... round)` arch grow + `1.15->1.0` zoom settle, `1.20-2.00s` hero stagger strictly after `>= 90%` viewport coverage. Recordings saved in `recordings/`. |
| **Hero Text FX (Word Stagger + Mask Rise + CTA Fade)** (`HeroSection.tsx`) | 5 | 5 | 5 | 5 | 5 | **5.0** | Moved `ink-underline` onto `.hero-word` with `pb-1.5` so purple underlines rise cleanly with each word rather than appearing before reveal. |
| **Track Matte Transitions** (`TrackMatteTransition.tsx`) | 4 | 5 | 5 | 5 | 5 | **4.8** | Scroll-scrubbed polygonal `clip-path` wipe between major sections; mobile scroll offset `-64px` prevents sticky topbar overlap on anchor jumps. |
| **Active Competitions & Work Promise** (`PromiseAndImpactSection.tsx`) | 5 | 5 | 5 | 5 | 5 | **5.0** | `ScrambleDecode` on badge + `WordStagger` on heading + `CountUp` (`6,000+`, `45+`) with `tabular-nums`; zero competing loops. |
| **Live Projects Match Cut** (`LiveProjectsSection.tsx`) | 5 | 5 | 5 | 5 | 5 | **5.0** | View Transitions API (`view-transition-name: live-project-stage`) with GSAP morph fallback when switching tracks; verified clean state update on click. |
| **Services 13+ Ecosystems** (`ServicesSection.tsx`) | 5 | 5 | 5 | 5 | 5 | **5.0** | Sticky left index + live preview card + asymmetric editorial grid + `MaskRise` + 3D hover tilt + `arrow-reveal` CTA. Fixed CTA label wrapping with `whitespace-nowrap`. |
| **Partnerships Carousel & FAQ** (`PartnershipsAndFaqSection.tsx`) | 5 | 5 | 5 | 5 | 5 | **5.0** | Interactive 7-benefit carousel (`1/7`..`7/7`) and keyboard-accessible FAQ accordion with zero layout shift. |
| **Application Portal & Modal** (`ApplicationPortalSection.tsx`, `ApplicationModal.tsx`) | 5 | 5 | 5 | 5 | 5 | **5.0** | `rollover` portal buttons, `data-lenis-prevent` scroll lock, inline email validation, and `Escape` dismissal verified. |
| **Unified 11-Variant Button** (`Button.tsx`) | 5 | 5 | 5 | 5 | 5 | **5.0** | All 11 variants (`liquid-arrow`, `viewfinder`, `liquid-glass`, `bouncy`, `fast-forward`, `side-swap`, `arrow-shift`, `pixel-dissolve`, `arrow-reveal`, `dock`, `rollover`) verified in Motion Lab modal at `>= 50px` hit height. |
| **Theme Switch (`ThemeToggle.tsx`) & 3D Uniform Cross-Fade** | 5 | 5 | 5 | 5 | 5 | **5.0** | Single fixed top-right switch (`top-4 right-4` mobile, `md:top-6 md:right-6` desktop, `z-[60]`, `44px+` touch target). Knob spring + icon swap rotation; `300ms` page cross-fade; `HeroCanvas3D` interpolates `uThemeMix` without remounting; `index.html` inline script prevents FOUC. |
| **ImageSlot (`ImageSlot.tsx`)** | 5 | 5 | 5 | 5 | 5 | **5.0** | Fixed aspect ratios (`hero-main`, `project-01`, `service-01..03`, `campus-01`), clip-path reveals, Lenis-driven GPU `translate3d` parallax (cached `ResizeObserver` bounds), and subtle hover zoom. |

---

## Anti-Slop & Vibe-Code Audit Checklist
- [x] **No generic gradient blobs or neon AI purple/blue glow**: Strict `#0F172A` 2px architectural ink borders and cutout offset shadows per `interactup.in-DESIGN.md`.
- [x] **No identical fade-ups or repeated card grids**: Services grid mixes `wide`, `tall`, and `standard` editorial spans alongside sticky scroll preview.
- [x] **No stock stats or fabricated claims**: Only verified InteractUp copy (`6,000+` members, `45+` campuses, 13 ecosystems, 6 live project tracks, 7 college benefits).
- [x] **No emoji icons**: Consistent `lucide-react` SVG stroke weights across navigation, badges, and buttons.
- [x] **Touch & Reduced Motion verified**: Zero hover-only interactions; `prefers-reduced-motion: reduce` verified (`heroOpacity: "1"`, static final logo frame).

## Defects Found & Resolved During QA
1. **Console 404 (`/favicon.ico`)**: Added inline SVG `<link rel="icon">` in `index.html` -> re-verified `consoleErrors: []`.
2. **Wrapped CTA Label (`OPEN TRACK`)**: Added `whitespace-nowrap` in `src/components/ui/Button.tsx` -> verified single-line rendering at `1440px` and `390px`.
3. **Mobile Sticky Header Overlap on Anchor Scroll**: Added `-64px` scroll offset for `<768px` viewports in `src/App.tsx` -> verified clean section reveal below mobile header.
4. **Mobile Hero 3D Opacity**: Tuned `HeroCanvas3D.tsx` container to `opacity-45 md:opacity-90` -> cleaner text legibility on `390px` screens.
5. **Frame-Rate-Dependent Intro Playback**: Replaced `frameIndex += 1` tick counting in `LogoRevealIntro.tsx` with wall-clock `950ms` elapsed progress so playback timing stays deterministic across devices.
6. **Mobile Topbar Overlap (`390×844`)**: Moved `"UI Lab"` into the mobile slide-down menu and increased mobile header right padding to `pr-[112px]` in `NavigationRail.tsx` so `"Open navigation menu"` never overlaps the fixed top-right `ThemeToggle`.
7. **Theme Transition Lockstep & Z-Index**: Unified tab/rail color transitions to `300ms` and raised `ThemeToggle` to `z-[60]` so controls never flash low-contrast mid-transition or get blocked by `archClipLayerRef`.
