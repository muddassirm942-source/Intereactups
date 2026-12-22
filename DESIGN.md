# InteractUp Design System (`DESIGN.md`)

## 1. Visual Direction
- **Themes**: Dual-mode **Evening (Dark)** default and **Morning (Light)** toggle (`data-theme` on `<html>`, persisted in `localStorage`).
- **Single Accent**: Emerald (`#10B981` in Evening, `#047857` in Morning) used exclusively for primary CTAs, active navigation states, pill indicators, and focus rings. Zero purple-to-blue gradients and zero multi-color glows.
- **No Nested Cards**: Every card or panel uses a single surface (`--color-surface`), `16px` radius (`--radius-lg`), `1px` low-opacity border (`--color-border`), and soft shadow (`--shadow-cutout`).

## 2. Color Tokens

| Token | Evening (`[data-theme="dark"]`) | Morning (`[data-theme="light"]`) | Contrast / Usage |
| :--- | :--- | :--- | :--- |
| `--color-neutral` | `#111113` | `#F7F7F5` | Page canvas (never `#000000`, never navy-purple) |
| `--color-surface` | `#18181B` | `#FFFFFF` | Primary card & panel surface |
| `--color-surface-elevated` | `#202024` | `#EFEFEC` | Inner tiles, chips, elevated rows |
| `--color-primary` | `#F4F4F5` | `#141416` | Headings & primary ink (`>= 14:1` on canvas) |
| `--color-secondary` | `#D4D4D8` | `#3F3F46` | Body copy (`>= 9:1` on canvas & surface) |
| `--color-muted` | `#A1A1AA` | `#52525B` | Metadata & labels (`>= 4.5:1` WCAG AA) |
| `--color-tertiary` | `#10B981` | `#047857` | Single accent color (CTAs, active states, focus) |
| `--color-tertiary-fg` | `#09130D` | `#FFFFFF` | Text on filled accent CTA (`>= 4.5:1` WCAG AA) |
| `--color-border` | `rgba(255,255,255,0.10)` | `rgba(20,20,22,0.12)` | Single `1px` low-opacity card/divider border |
| `--color-error` | `#F87171` | `#DC2626` | Inline validation errors |

## 3. Typography (Sentence Case Throughout)
- **Display Face**: `'Bricolage Grotesque', system-ui, sans-serif` (weights `600`, `700`, `800`) — used for `h1`–`h4` in **sentence case** (no all-caps section headings).
- **Body Face**: `'Plus Jakarta Sans', system-ui, sans-serif` (weights `400`, `500`, `600`, `700`).
- **Scale**:
  - `Display (h1)`: `clamp(2.15rem, 3.8vw, 3.5rem)`, `line-height: 1.06`, `letter-spacing: -0.03em` (fits 2 lines on `1440px` desktop)
  - `Section (h2)`: `clamp(1.75rem, 3vw, 2.5rem)`, `line-height: 1.12`, `letter-spacing: -0.025em`
  - `Subheading (h3)`: `clamp(1.25rem, 2vw, 1.5rem)`, `line-height: 1.24`
  - `Card Title (h4)`: `1.125rem`, `line-height: 1.3`
  - `Body`: `1rem`–`1.125rem`, `line-height: 1.6`

## 4. Spacing (8px Grid) & Radii
- **Max Content Width**: `1200px`
- **Spacing Scale**: `8px` (`--space-xs`), `16px` (`--space-sm`), `24px` (`--space-md`), `32px` (`--space-lg`), `48px` (`--space-xl`), `96px` (`--space-section`)
- **Radii**: `6px` (`sm`), `10px` (`md` buttons), `16px` (`lg` cards), `9999px` (`full` pills/chips)

## 5. Motion Timings
- **Reveal Ease**: `cubic-bezier(0.16, 1, 0.3, 1)`
- **Micro-interaction**: `200ms` (button press `scale(0.97)`, focus ring)
- **Component / Card Hover**: `300ms`–`400ms` (staggered `400ms` fade-up on load; `4px` lift on card hover)
- **Intro Arch Reveal**: `1200ms` once per session from middle dot of speech bubble, skippable via click or key press
- **Reduced Motion**: Disables WebGL 3D, Lenis smooth scroll, parallax, marquee, and wipes; uses `200ms` opacity fade only.
