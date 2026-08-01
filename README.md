# Bharat Darshan – Explore Incredible India 

A responsive, single-page travel agency website showcasing tour packages and destinations across India. Built with plain HTML, CSS, and vanilla JavaScript — no frameworks or build tools required.

## Features

- **Sticky navigation bar** with scroll-based styling and mobile hamburger menu
- **Hero banner** with parallax scroll effect
- **Trip search bar** (destination, date, travelers)
- **Popular destinations grid** — Goa, Kerala, Rajasthan, Agra, Himachal Pradesh, Leh-Ladakh
- **Tour packages section** with a featured/highlighted plan
- **Special offers** section with limited-time deals
- **Photo gallery** with hover zoom effects
- **Customer reviews carousel** with auto-play, dots, and prev/next controls
- **Animated statistics counters** (triggered on scroll into view)
- **About Us section** with company info and stats
- **Contact form** with client-side validation and confirmation alert
- **Scroll-to-top button**
- **Scroll-triggered fade-in animations** throughout the page
- Fully **responsive design** (desktop, tablet, mobile)

## Project Structure

```
bharat-darshan/
├── index.html          # Main HTML page (all sections)
├── css/
│   └── styles.css      # All styling, theming, and responsive rules
└── js/
    └── script.js        # Interactivity: nav, carousel, forms, animations
```

> Note: `index.html` references `css/styles.css` and `js/script.js` via relative paths — keep the folder structure intact when deploying.

## Tech Stack

- **HTML5** — semantic markup
- **CSS3** — custom properties (CSS variables), Flexbox, CSS Grid, animations, media queries
- **Vanilla JavaScript** — DOM manipulation, `IntersectionObserver` for scroll animations, no external JS libraries
- **Font Awesome 6** (via CDN) — icons
- Images sourced from Unsplash, iStock, Getty Images, Thrillophilia (external hotlinks — see note below)

## Screenshots

| Hero Section | Search Bar | Popular Destinations |
|---|---|---|
| ![Hero section](screenshots/hero-section.jpg) | ![Search bar](screenshots/search-bar.jpg) | ![Destinations section](screenshots/destinations-section.jpg) |

## Getting Started

No build step is required — this is a static site.

1. Download or clone the project files, keeping the folder structure above.
2. Open `index.html` directly in a browser, **or** serve it locally for the best experience:

   ```bash
   # Using Python
   python3 -m http.server 8000

   # Or using Node's http-server
   npx http-server .
   ```

3. Visit `http://localhost:8000` in your browser.

## Customization Tips

- **Colors & theme**: edit the CSS custom properties at the top of `css/styles.css` (`:root` block) — e.g. `--primary`, `--secondary`, `--dark`.
- **Destinations / Packages / Offers**: duplicate the relevant card block in `index.html` and update text, image, and pricing.
- **Review carousel timing**: change the `5000` (ms) value in `startReviewTimer()` inside `js/script.js`.
- **Stats counters**: update the `data-target` attribute on each `.stat-number` element in the About section.

## Known Limitations / Suggested Next Steps

- Search and contact forms currently only show a JS `alert()` confirmation — there's no backend, so submissions aren't actually sent or stored. Hook up a form service (e.g. Formspree) or a backend API for production use.
- Several images are hotlinked from third-party stock photo sites (Unsplash, iStock, Getty Images, Thrillophilia). For production, replace these with **licensed, self-hosted images** to avoid broken links and licensing issues.
- The "Valid until August 31, 2025" offer date is outdated — update seasonal offer copy periodically.
- No dedicated pages exist yet for booking flow, package details, or blog — all links currently anchor within the single page.

## License

This codebase is provided as-is for the Bharat Darshan sample project. Update this section with your actual license terms before distribution.
