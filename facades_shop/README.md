# FAÇADES

*Six cities and the colours they are built from.* An online print shop by Dylan Riegert. There are six generative city prints, Charleston, Amsterdam, Lisbon, Paris, Havana and Jaipur, and a complete set. All are archival matte, 11 × 17 in, and printed to order.

The site is plain HTML, CSS and JavaScript. It has no framework and nothing to install, so it runs on GitHub Pages, Netlify or any static host.

## What's here

```
index.html              Home page
shop/                   The shop: index, one page per print, the complete set, thank-you page, care & shipping (info.html)
legal/                  Privacy, terms of sale, cookies, accessibility, legal notice
assets/                 css/, js/ (site.js, cart.js), fonts/ (with their OFL licences), img/ (posters, wall mockup, icons)
404.html, favicon.ico, site.webmanifest, sitemap.xml, .nojekyll
data/site.json          The shop's settings: status, checkout, prices, payment links, the six prints and the set
tools/build.py          Writes every page from data/site.json
docs/SHOP_SETUP.md      How to switch on real checkout (Stripe Payment Links now, Shopify later)
docs/LEGAL_CHECKLIST.md Registrations, tax and policies to sort before selling (not legal advice)
```

The full-resolution print files are **not** in this repo, because anyone could download them from a public repo. Keep them in `facades_print_masters/`, outside the repo.

## Put it online (GitHub Pages)

1. Create a new repository called `facades_shop` on GitHub, then upload the contents of this folder or push them.
2. In the repository, open **Settings → Pages**. Set the source to *Deploy from a branch*, with branch `main` and folder `/ (root)`, then save. Tick **Enforce HTTPS**.
3. The shop appears at `https://driegs17-alt.github.io/facades_shop/` within a minute or two.

If you name the repo something else or add your own domain, change `"pages"` and `"repo"` in `data/site.json` and run `python3 tools/build.py`. Those addresses are used for the 404 page, link previews and the sitemap.

## Change something

Edit `data/site.json` (prices, payment links, status, contact email) or the page templates in `tools/build.py`. Then run:

```
python3 tools/build.py
```

Commit and push. The shop starts in **preview**: the cart works, checkout says "opening soon" and nothing is charged. To take real orders, follow `docs/SHOP_SETUP.md`.

## Security and privacy

Every page carries a content security policy, so only this site's own scripts run, and a strict referrer policy. There are no analytics, trackers or third-party scripts, and the site sets no cookies. The cart is kept in the browser's local storage, and the cart code checks what it reads from there. Payment happens on the payment provider's own secure checkout.

## Credits

- [Instrument Serif](https://github.com/Instrument/instrument-serif) by Instrument and [Inter](https://rsms.me/inter/) by Rasmus Andersson, both under the SIL Open Font License 1.1. The licences are in `assets/fonts/`.
- The posters were drawn with [p5.js](https://p5js.org), from a sketch made for ARGD 4190 at the University of Georgia.

© 2026 Dylan Riegert. The artwork and text are all rights reserved.
