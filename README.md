# FAÇADES

*Six cities and the colours they are built from.* A generative poster series by Dylan Riegert. One p5.js system draws a street for Charleston, Amsterdam, Lisbon, Paris, Havana and Jaipur, each in five colours taken from the place, printed as 11 × 17 in archival prints.

<p>
  <img src="assets/img/posters/charleston.jpg" width="32%" alt="FAÇADES No. 01, Charleston">
  <img src="assets/img/in-use/mockup-wall.jpg" width="66%" alt="The six posters on a wall">
</p>

**Website:** https://driegs17-alt.github.io/final_project/ (or open `index.html` in this folder).

**Class project (ARGD 4190):** everything for the course, the poster PDFs, the presentation, the process and the mockups, is in [`argd4190/`](argd4190/). Start with [`argd4190/README.md`](argd4190/README.md).

## Folder structure

```
index.html            Landing page
sketch/               The live p5.js sketch: index.html + sketch.js (draws every poster)
shop/                 Shop, one page per print, shipping & returns (info.html), SETUP.md
legal/                Privacy, terms of use & sale, cookie policy
assets/               css/, js/ (site + cart), fonts/ (OFL), img/ (posters, icons, in-use), video/, vendor/p5.min.js
argd4190/             The class project: overview page, poster/, presentation/, process/, mockups/, sketches/
data/site.json        Shop settings, prices, Shopify ids, the six prints
tools/                build.py (every page), render-prints.js + make-pdfs.py (print files), make-deck.js (deck PDF)
favicon.ico, site.webmanifest, sitemap.xml
```

## The sketch

Open [`sketch/index.html`](sketch/index.html). Keys: `1`–`6` city · `N` or click new street · `R` the poster's own seed · `B` build · `V` poster or street only · `P` 300 dpi print (3300 × 5100 px) · `S` save the screen. Links can open a city and seed directly: `sketch/index.html?city=lisbon&seed=2024`.

**How it works**

1. **Seed.** Each poster's seed is a year from the city's history (Charleston 1670, Amsterdam 1275, Lisbon 1755, Paris 1853, Havana 1519, Jaipur 1727). The same seed always draws the same street.
2. **Street.** Houses are laid edge to edge at random widths from the city's range, then the row is scaled to fit the frame exactly.
3. **Grammar.** Each house rolls its floors, roof and windows from its city's rules: step, neck or bell gables in Amsterdam, azulejo tiles in Lisbon, jharokhas and jali in Jaipur.
4. **Light and life.** One light source casts every shadow; each city has a landmark in the haze and life on the street (a palmetto, canal bikes, the 28 tram, a café, a '50s car, a rickshaw).
5. **Colour.** Every colour comes from the city's five-swatch palette, so the swatch strip is the key to the image.
6. **Layout.** The sketch also sets the type and the palette strip, so one file makes the whole poster, on screen and at print size.


## Shop, security and legal

- The shop is in **preview**: the cart works, checkout says "opening soon" and nothing is charged. [`shop/SETUP.md`](shop/SETUP.md) covers connecting Shopify and a print partner.
- **Security.** GitHub Pages serves the site over HTTPS. Every page carries a content security policy (only this site's own scripts run, plus Shopify's API for checkout), a strict referrer policy, and no third-party scripts, analytics or trackers. The cart sanitises what it reads from the browser and only redirects to an HTTPS checkout. In the repository settings, also tick **Enforce HTTPS** under Pages.
- **Legal pages** ([`legal/`](legal/)): privacy policy, terms of use & sale, and cookie policy, plus shipping & returns in `shop/info.html`. They are plain-language templates written for this shop. Review them, and ideally have them checked, before taking real orders; they are not legal advice.
- **Cookies.** The site sets none. A one-time notice explains the two items kept in local storage (the cart and the notice itself).

## Editing and publishing

Change `data/site.json` or the templates in `tools/build.py`, then run `python3 tools/build.py`. **Print files:** `node tools/render-prints.js` then `python3 tools/make-pdfs.py`. **Deck PDF:** serve the folder (`python3 -m http.server 8811` from its parent) and run `node final_project/tools/make-deck.js`.

**Publishing:** in the repository's **Settings → Pages**, set the source to *Deploy from a branch*, branch `main`, folder `/ (root)`, and tick *Enforce HTTPS*.

## Credits & licenses

- [p5.js](https://p5js.org) 1.11.3, Processing Foundation (LGPL 2.1). A copy is in `assets/vendor/`.
- *Generative Design* by Benedikt Gross, Hartmut Bohnacker, Julia Laub and Claudius Lazzeroni, for rule-based composition and parameterised grids.
- [Instrument Serif](https://github.com/Instrument/instrument-serif) by Instrument (SIL OFL 1.1) and [Inter](https://rsms.me/inter/) by Rasmus Andersson (SIL OFL 1.1). Licenses in `assets/fonts/`.
- Architectural references: Rainbow Row, the Herengracht, Alfama, the Haussmann boulevards, Habana Vieja and Hawa Mahal. The styles were drawn from general knowledge, not traced from photos.

The sketch code, city grammars, palettes and mockup scenes were written for this project with help from an AI coding assistant (Claude), directed and edited by me. No stock photos or mockup templates were used.

## Stamperia finish (Dec 2026)

- Each poster now carries a second, local landmark: Ravenel Bridge (Charleston), De Gooyer windmill (Amsterdam), Elevador de Santa Justa (Lisbon), Sacré-Cœur (Paris), El Morro lighthouse (Havana), the Samrat Yantra at Jantar Mantar (Jaipur).
- Vintage Italian print-shop finish: aged paper, etching-style plate mark, a wine-label "Annata" seal with the seed year, and a blind-embossed DR chop mark with "Designed & printed by Dylan Riegert".
- Shop: Stripe Payment Links checkout (no monthly fee), *The complete series* bundle ($190), launch steps in `shop/SETUP.md`.
