# DOOH Philippines — Website

Static site (plain HTML, CSS and JavaScript — no build step) restyled to match the Figma design.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, What we offer, Nationwide + Make it shine, Our clients |
| `about.html` | About: intro, mission/vision, services, "Behind the success" CEO note, team |
| `booking.html` | Booking hub: choose **Static billboards** or **LED billboards**. Old `booking.html#BMND6N` links forward to the right page |
| `booking-static.html` | Static billboard booking: 54 sites (size, material, orientation, daily traffic, location; monthly rental, production and installation cost). Deep-link with `booking-static.html#AMN7S` |
| `booking-led.html` | LED billboard booking: 18 sites (panel size in feet and pixels; regular, prime and block time rates). Deep-link with `booking-led.html#BMND6N` |
| `js/sites-static.js` | Static inventory, from `DOOH_STATIC_BILLBOARD_2026.pdf`. Edit this to change or add static sites; photos go in `assets/booking/static/` |
| `js/sites-led.js` | LED inventory, from `DOOH_DIGITAL_BILLBOARD_2026.pdf`. Edit this to change or add LED sites; photos go in `assets/booking/led/` |
| `contact.html` | Contact page with a map of the office |
| `css/style.css` | All styling. Colours, fonts and spacing tokens are at the top under `:root` |
| `js/script.js` | Loading screen, header colour on scroll, mobile menu, Products dropdown, footer year |

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080   # then visit http://localhost:8080
```

## Things to finish

- **Images cropped from the Figma screenshots are low resolution.** In Figma, select each one and export at 2x, then overwrite the files (same names):
  - `assets/offer/*.jpg` — the five product photos
  - `assets/clients/*.png` — the 19 client logos (SVG would be best; if you switch to `.svg`, update the `src` in `index.html`)
  - `assets/nationwide-bg.jpg`
- **NCR traffic count** — the Figma frame shows "vehicles/day" with no number. Fill it in `index.html` (search for `TODO`).
- **Fonts** — Bricolage Grotesque (headlines) and Inter (body) are stand-ins loaded from Google Fonts. If the Figma uses other fonts, change `--font-display` / `--font-body` in `css/style.css` and the `<link>` in each page's `<head>`.
- **Booking** — each site page has a **Book this site** button that opens an email to outdoorman@mac.com with the site name and code filled in. Check the `TODO(confirm)` in `js/sites-static.js`: the PDF lists SLEX Alabang SB (ASLX2S) twice with different monthly rentals (600,000 and 675,000); the file uses 675,000. Blank costs in the PDF (Aguinaldo Blvd. production/installation, Cebu traffic count) show as "On request".
- **Old booking photos** — `assets/booking/*.jpg` (directly in that folder) were used by the previous single booking page and are no longer referenced; safe to delete.
- **Contact panel** — the grey rounded panel in Figma is filled with a Google map. Replace the `<iframe>` in `contact.html` with a form if that was the intent.

## Loading screen

`assets/loading-animation.mp4` plays full-screen on a white background when the site is opened, then slides away once the page has loaded. It plays once per browser session; to play it on every page instead, set `SHOW_ONCE_PER_SESSION` to `false` in `initLoader()` in `js/script.js`. Visitors with "reduce motion" turned on skip it. To swap the animation, replace the mp4 (keep it silent-friendly and on a white background). The markup is the `#loader` block at the top of each page's `<body>`; styling is section 14 of `css/style.css`.

## Deploying to GitHub Pages

Push the folder to a repo, then Settings → Pages → Source: `main` branch, root folder.
