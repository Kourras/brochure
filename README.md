# Brochure Shop

Premium Mediterranean e-commerce site built with **HTML + Tailwind CSS**, powered by the [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) design intelligence skill for Cursor.

## Quick start

```powershell
npm install
npm run build:css
```

**Preview the site:**

```powershell
npx serve public
```

Then open:

- http://localhost:3000/example.html — smoke test (verify Tailwind works)
- http://localhost:3000/index.html — home page
- http://localhost:3000/catalog.html — visual campaign catalog
- http://localhost:3000/products.html — product catalog with filters
- http://localhost:3000/products/olive-oil-classic.html — product detail example

Or use the **Live Server** extension in Cursor/VS Code on any file in `public/`.

## Development

```powershell
npm run dev      # watch Tailwind CSS changes
npm run build:css  # production CSS build
```

## Project structure

```
├── .cursor/skills/ui-ux-pro-max/   # UI UX Pro Max skill (auto-activated on UI requests)
├── design-system/brochure/          # Generated design system
│   ├── MASTER.md                   # Global design tokens
│   └── pages/                      # Per-page overrides
├── public/                         # Web document root
│   ├── index.html                  # Home
│   ├── about.html                  # About
│   ├── catalog.html               # Visual campaign catalog
│   ├── products.html               # Catalog + filters
│   ├── example.html                # Smoke test page
│   ├── products/*.html             # Individual product pages
│   └── assets/
│       ├── css/styles.css          # Compiled Tailwind
│       └── js/                     # nav.js, products-filter.js
├── src/
│   ├── input.css                   # Tailwind source
│   ├── data/products.json          # Product catalog data
│   └── partials/                   # Reusable HTML templates (for PHP later)
└── package.json
```

## Pages

| Page | URL | Features |
|------|-----|----------|
| Home | `/index.html` | Hero, categories, featured products |
| About | `/about.html` | Brand story, values, contact |
| Catalog | `/catalog.html` | Visual campaign catalog with chapter spreads, highlight reel, PDF export |
| Products | `/products.html` | Grid with category, price, stock, search filters |
| Cart | `/cart.html` | Add/remove items, qty controls, subtotal, free delivery message |
| Product detail | `/products/[slug].html` | Gallery, description, add to cart, related products |
| Example | `/example.html` | Quick Tailwind smoke test |

## Cart system

Cart state is stored in `localStorage` (`brochure-cart`) via `public/assets/js/cart.js`.

- **Add to cart** — product detail pages (`data-add-to-cart` buttons)
- **View cart** — header cart icon with live badge (`#cart-count`)
- **Manage cart** — `cart.html` (quantity +/-, remove, clear, subtotal)
- **Free delivery** — shown when subtotal is under/over €50
- **Out of stock** — Spice Gift Set cannot be added

```javascript
// Debug in browser console
BrochureCart.getCart()
BrochureCart.getSubtotal()
```

## Product filtering

The products page (`products.html`) uses client-side filtering via `assets/js/products-filter.js`:

- **Category** — oils, honey, spices, gifts
- **Price range** — under €20, €20–50, over €50
- **In stock only** toggle
- **Search** by product name
- **Sort** — price, name

Pre-set a category via URL: `products.html?category=oils`

## Design system

Generated with UI UX Pro Max:

```powershell
python .cursor/skills/ui-ux-pro-max/scripts/search.py "e-commerce product catalog" --design-system --persist -p "Brochure" --stack html-tailwind
```

Design tokens (from `design-system/brochure/MASTER.md`):

- Primary: `#1E3A8A`
- Secondary: `#3B82F6`
- Accent/CTA: `#7C3AED`
- Fonts: Rubik + Nunito Sans

## Using the skill in Cursor

The skill auto-activates when you request UI/UX work. Example prompts:

```
Build a new product card component for Brochure.
Read design-system/brochure/MASTER.md first.
HTML + Tailwind only.
```

```
Add a newsletter signup section to the home page.
Follow ui-ux-pro-max pre-delivery checklist.
```

## PHP migration (future)

When ready to add PHP:

1. Rename `public/*.html` → `public/*.php`
2. Rename `src/partials/*.html` → `src/partials/*.php`
3. Replace static markup with includes:

```php
<?php include __DIR__ . '/../src/partials/header.php'; ?>
```

4. Replace `products.html` with `products.php` (server-side filtering via `$_GET`)
5. Replace `products/[slug].html` with `product.php?slug=olive-oil-classic`
6. Read catalog from `src/data/products.json` (or migrate to a database)
7. Point your web server document root at `public/`

No Tailwind class changes needed — only file renames and PHP includes.

## Test checklist

- [ ] `example.html` loads with styled layout
- [ ] Home → Products → filter by category → click product → detail page
- [ ] Breadcrumb and back navigation work
- [ ] Out-of-stock product (`spice-gift-set`) shows disabled Add to Cart
- [ ] Mobile nav toggle works
- [ ] Responsive at 375px, 768px, 1024px
