# InteractUp Theme System (`THEME.md`)

## Architecture
- **Source of Truth**: `c:\Users\DELL\Downloads\interactup.in-DESIGN.md` mapped to CSS custom properties in `src/styles/tokens.css` and W3C DTCG tokens in `src/styles/tokens.json`.
- **Single Control**: Exactly one `ThemeToggle` (`src/components/ui/ThemeToggle.tsx`) lives in a fixed top-right cluster (`top-4 right-4` on mobile, `md:top-6 md:right-6` on desktop, `z-50`), visible across every section without overlapping the left navigation rail (`NavigationRail.tsx`) or the 3D canvas (`HeroCanvas3D.tsx`).
- **Zero Flash of Wrong Theme (FOUC)**: An inline `<script>` in `index.html` runs synchronously before first paint, reading `localStorage.getItem('interactup-theme')` or falling back to `window.matchMedia('(prefers-color-scheme: dark)')`, setting `document.documentElement.dataset.theme` and `document.documentElement.style.colorScheme`.
- **Persistence**: Toggling updates `data-theme` on `<html>`, `color-scheme`, and `localStorage` (`interactup-theme`).
- **Accessibility**: `role="switch"`, `aria-checked`, `aria-label="Dark theme"`, minimum `44px × 44px` hit target, visible `:focus-visible` ring in both themes, and ≥4.5:1 body text contrast in both themes.
- **Motion**: Only the toggle knob (spring `cubic-bezier(0.34, 1.56, 0.64, 1)`, `420ms`) and Sun/Moon icon (`300ms` rotation) animate; page surfaces cross-fade over `300ms`. `HeroCanvas3D` interpolates `uThemeMix` (`0.0` ↔ `1.0`) in `useFrame` without remounting the WebGL `<Canvas>`.

## Theme Tokens

| Token | Light Theme (`[data-theme="light"]`) | Dark Theme (`[data-theme="dark"]`) | Role |
| :--- | :--- | :--- | :--- |
| `--color-neutral` | `#F6F8FC` | `#0B0D12` | Page canvas (with 1–3% grain + bloom; never pure `#000`) |
| `--color-surface` | `#FFFFFF` | `#121620` | Cards, panels, navigation rail |
| `--color-surface-elevated` | `#F1F5F9` | `#181E2C` | Inset boxes, track selectors |
| `--color-primary` | `#0F172A` | `#F8FAFC` | Display headings & primary ink |
| `--color-secondary` | `#334155` | `#CBD5E1` | Body copy (≥4.5:1 contrast) |
| `--color-muted` | `#475569` | `#94A3B8` | Metadata & secondary labels (≥4.5:1 contrast) |
| `--color-tertiary` | `#5B21B6` | `#A78BFA` | Signature civic purple accent & focus ring |
| `--color-accent` | `#1D4ED8` | `#60A5FA` | Secondary royal blue accent |
| `--color-border` | `#CBD5E1` | `#263044` | Subtle structural borders |
| `--color-border-strong` | `#0F172A` | `#475569` | Architectural cutout borders |
