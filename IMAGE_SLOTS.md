# InteractUp Image Slots (`IMAGE_SLOTS.md`)

All visual media uses `src/components/ui/ImageSlot.tsx` — a fixed-aspect-ratio placeholder with labeled slot IDs, clip-path reveal, Lenis-driven GPU parallax, and subtle hover zoom (`scale(1.04)`). Replacing any placeholder with a real `src` preserves the exact aspect ratio and layout (`CLS = 0`).

| Slot ID | Aspect Ratio | Section | Suggested Reveal | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hero-main` | `16 / 9` | Hero (`#hero`) | `circle` | Connect Circle live speaking session |
| `project-01` | `16 / 9` | Live Projects (`#live-projects`) | `wipe-up` | Field execution snapshot for active Live Project track |
| `service-01` | `21 / 9` | Services (`#initiatives`) | `wipe-up` | Featured lead initiative card visual |
| `service-02` | `16 / 9` | Services (`#initiatives`) | `inset` | Second ecosystem card visual |
| `service-03` | `16 / 9` | Services (`#initiatives`) | `circle` | Third ecosystem card visual |
| `campus-01` | `21 / 9` | Partnerships (`#partnerships`) | `inset` | Pan-India campus chapter activation & student leadership summit |
