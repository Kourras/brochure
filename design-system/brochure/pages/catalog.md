# Catalog Page Overrides

> **PROJECT:** Brochure
> **Generated:** 2026-07-11
> **Page Type:** Editorial / Marketing

> ⚠️ **IMPORTANT:** Rules in this file **override** the Master file (`design-system/MASTER.md`).
> Only deviations from the Master are documented here. For all other rules, refer to the Master.

---

## Page-Specific Rules

### Layout Overrides

- **Max Width:** Full-width spreads, 1200px for text blocks
- **Layout:** Editorial catalog — alternating full-bleed spreads
- **Sections:** 1. Hero (Campaign), 2. Chapter Nav, 3. Category Chapters (Oils → Honey → Spices → Gifts), 4. Highlight Reel (Horizontal), 5. Download / Shop CTA

### Spacing Overrides

- **Section Rhythm:** Generous vertical padding between chapters (py-20+)
- **Spread Gap:** Large gutters between image and copy blocks

### Typography Overrides

- **Chapter Labels:** Uppercase tracking-[0.3em], accent color
- **Headlines:** Large serif display (Cormorant), italic gold emphasis

### Color Overrides

- **Strategy:** Neutral dark canvas. Let product gradient spreads carry color. Minimal accent on CTAs only.

### Component Overrides

- **Chapter Nav:** Pill links with active state (gold border)
- **Spread Cards:** Full-height gradient panels, no dense data grids

---

## Page-Specific Components

- **Brochure Spread** — alternating image/copy editorial block with product link
- **Chapter Divider** — numbered section header (01, 02, 03, 04)
- **Highlight Reel** — horizontal scroll of featured catalog items
- **Sticky Shop CTA** — floating "Shop Collection" on scroll

---

## Recommendations

- Effects: Scroll-triggered reveals, parallax on spread visuals, smooth chapter nav scroll, horizontal reel snap
- CTA Placement: Hero secondary CTA + end of each chapter + sticky footer CTA + final download band
- Print: Optional print stylesheet for catalog PDF export via browser
