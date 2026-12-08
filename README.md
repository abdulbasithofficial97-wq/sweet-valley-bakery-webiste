# Sweets Valley — Official Business Website (proposed)

A complete, responsive single-page website for **Sweets Valley**, a bakery in Kattangal, Kozhikode, Kerala.

*Fresh Moments. Sweet Memories.*

Built with plain **HTML5, CSS3 and vanilla JavaScript** — no frameworks, no build step, no paid services. Ready for free hosting on GitHub Pages.

---

## Project structure

```
sweets-valley-website/
├── index.html              Page markup, SEO metadata, structured data
├── style.css               Design system and all layouts (desktop / tablet / mobile)
├── script.js               Editable content (SITE object) + page behaviour
├── assets/
│   ├── images/             Optimised JPEG photos (illustrative) + CREDITS.md
│   ├── icons/              Line icons as individual SVGs (also inlined in index.html)
│   └── logo/               Favicon + placeholder wordmark (dark and light)
├── docs/
│   └── business-profile.md Business interview / information model (verified vs proposed)
├── .nojekyll               Tells GitHub Pages to serve files as-is
└── README.md
```

## Website sections

1. **Navigation** — sticky header that turns solid after the hero; full-screen menu on mobile (Esc to close)
2. **Hero** — full-width photograph, headline, *Explore Our Menu* and *Get in Touch*
3. **Our Story** — neutral brand introduction (no invented history), editorial photo pair
4. **Menu** — five categories with tabs (keyboard arrows supported), product cards rendered from data
5. **Signature** — "Something delicious for every craving": four shortcuts that jump to a menu category
6. **Gallery** — mosaic grid with a lightbox (arrows, swipe, Esc)
7. **Why Sweets Valley** — four brand features
8. **Visit Us** — location, phone, hours, Call Now, optional WhatsApp and Directions buttons
9. **Contact** — phone, WhatsApp (when confirmed), location and an honest enquiry form
10. **Footer** — branding, quick links, contact, location, social, copyright

## Editing content (no coding knowledge needed)

Open `script.js`. Everything editable is in the `SITE` object at the top:

| To change… | Edit |
|---|---|
| Phone number | `phone` and `phoneDisplay` |
| Turn on WhatsApp | set `whatsappVerified: true` (only after the business confirms the number) |
| Google Maps directions | paste the shop's share link into `location.mapsUrl` |
| Opening hours | add rows to `hours`, e.g. `{ days: "Monday – Saturday", time: "8:00 am – 10:00 pm" }` |
| Social media | add `{ label: "Instagram", url: "https://instagram.com/…" }` to `social` |
| Menu items | edit the `menu` list — name, description, image, `price` (number or `null`) |
| Mark an item as real | set `confirmed: true` (removes the "Sample item" label) |
| Gallery | edit the `gallery` list; `size` can be `""`, `"w2"`, `"h2"` or `"w2 h2"` |
| Hide the draft notice | `showDraftNotice: false` |

Replace photos by dropping new files into `assets/images/` with the same names.

## What is verified and what is proposed

The brief supplied: business name, category, locality, owner name, phone number, tagline and colour palette. These are shown as facts.

Everything else is **proposed draft content** and is labelled on the site:

- Menu items are *sample items*; no prices are shown ("Price on request").
- All photos are *illustrative* Unsplash images, not photos of Sweets Valley.
- Opening hours, street address, map pin, WhatsApp and social links are hidden or shown as "to be confirmed" until supplied.
- No founding story, establishment year, awards, reviews or customer numbers are claimed.

See `docs/business-profile.md` for the full interview and the owner's checklist.

## Contact form

There is no server, so the form **does not send anything by itself**. When submitted it:

1. validates name, phone and message,
2. shows the composed message, clearly marked as *not sent yet*,
3. offers **Send as SMS** (opens the phone's messaging app with the text filled in), **Copy message**, **Call instead**, and **Send on WhatsApp** once `whatsappVerified` is `true`.

It never displays a fake "message sent" confirmation.

## SEO and accessibility

- Title, meta description, canonical, Open Graph and Twitter card tags
- `Bakery` structured data (JSON-LD) with verified details only — add `streetAddress`, `geo` and `openingHours` once confirmed
- One `h1`, logical `h2`/`h3` order, descriptive `alt` text on every image
- Lazy-loaded images below the fold, explicit image sizes, preloaded hero
- Skip link, visible focus states, keyboard-operable menu tabs, mobile nav and lightbox
- 44px+ touch targets, 16px form inputs (no iOS zoom), `prefers-reduced-motion` respected
- A fallback replaces any image that fails to load with a branded placeholder, so there are never broken-image icons

## Deploy on GitHub Pages (free)

1. Create a new public repository on GitHub, e.g. `sweets-valley-website`.
2. Upload **the contents** of this folder (so `index.html` is at the top level of the repo).
3. Go to **Settings → Pages**.
4. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. After a minute the site is live at `https://<your-username>.github.io/sweets-valley-website/`.
6. Update `og:image` in `index.html` to the full URL (e.g. `https://<your-username>.github.io/sweets-valley-website/assets/images/og-image.jpg`) so link previews show the photo.

To preview locally, just open `index.html` in a browser.

## Before launch — owner checklist

- [ ] Approve the introduction copy
- [ ] Confirm menu items and prices
- [ ] Confirm opening hours
- [ ] Share the Google Maps pin
- [ ] Confirm the WhatsApp number
- [ ] Supply real photos, logo and social handles

## Credits

- Fonts: Cormorant Garamond and Manrope (Google Fonts, SIL Open Font License)
- Photography: Unsplash (see `assets/images/CREDITS.md`)
- Icons: custom line icons drawn for this project
