# Falcon Industries — B2B Website

A fully responsive, multi-page B2B website for **Falcon Industries**, an authorized dealer of
**Festo** pneumatic systems and **Genetics** pole tools / pneumatic equipment.

Built with pure **HTML5 + CSS3** and **vanilla JavaScript** (no frameworks, no build step).

## Pages

| File | Description |
|------|-------------|
| `index.html` | Home — hero, why-choose-us, categories, dealer badges, stats counters, testimonials |
| `about.html` | Company story, mission/vision, dealer credentials, values, milestone timeline |
| `products.html` | Filterable product catalog (Festo / Genetics / Pole Tools) |
| `festo.html` | Festo brand page with sub-categories and dealer assurance |
| `genetics.html` | Genetics brand page with product highlights and specs |
| `services.html` | Services & support cards and process steps |
| `contact.html` | Split contact layout with quote form, info and map placeholder |

## Structure

```
.
├── css/style.css     # Shared stylesheet (colors, layout, components, responsive)
├── js/main.js        # Navbar toggle, product filter, slider, counters, form, scroll reveal
└── *.html            # One file per page, sharing the navbar & footer markup
```

## Design

- **Colors:** Falcon Blue `#0A3D62`, Orange `#FF7F11`, Teal `#17C3B2`, Light Grey `#F4F6F8`, Charcoal `#1E272E`
- **Fonts:** Poppins (headings) + Inter (body) via Google Fonts
- **Icons:** Font Awesome 6 (CDN)
- Gradient hero banners, colorful dividers, hover animations, subtle card shadows
- Fully responsive (desktop / tablet / mobile) with a hamburger menu

## Interactivity (vanilla JS)

- Mobile hamburger navigation toggle
- Product catalog brand filter
- Auto-playing testimonial slider with arrows + dots
- Animated stat counters (triggered on scroll)
- Scroll-reveal animations
- Client-side contact-form submission feedback

## Usage

Open `index.html` directly in a browser, or serve the folder with any static
host. No build or install step required.

## Notes

- Images use `placehold.co` placeholders with descriptive `alt` text — swap in real photos.
- The contact form is client-side only (demo). Wire it to a backend or form service for production.
- Replace the map placeholder in `contact.html` with a real Google Maps `<iframe>`.
- *Festo®* and *Genetics®* are trademarks of their respective owners; all copy is placeholder.
