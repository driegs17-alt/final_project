# FAÇADES

**ARGD 4190 · Final project · A generative brand identity in p5.js · Dylan Riegert · Fall 2026**

*Six cities and the colours they are built from.* One p5.js system draws a street for Charleston, Amsterdam, Lisbon, Paris, Havana and Jaipur. The layout, type and structure stay the same on every poster. Each city changes two things: its **grammar** (how its houses are built) and its **palette** (five colours taken from the place, named after the landscape). Every street is generated from a seed, a year from the city's history.

<p>
  <img src="assets/img/posters/charleston.jpg" width="32%" alt="FAÇADES No. 01, Charleston">
  <img src="mockups/mockup-wall.jpg" width="66%" alt="The six posters on a wall">
</p>

**Website:** https://driegs17-alt.github.io/final_project/ (or open `index.html` in this folder).

## Final project deliverables

| Deliverable | File |
| --- | --- |
| **p5.js sketch** (the identity system) | [`sketch/`](sketch/) · live page [`sketch/index.html`](sketch/index.html) · code [`sketch/sketch.js`](sketch/sketch.js) |
| **Poster**, No. 01 Charleston, 11 × 17 in | [`poster/FACADES_01_Charleston_11x17.pdf`](poster/FACADES_01_Charleston_11x17.pdf) |
| Same poster on a 13 × 19 in sheet, bleed + crop marks | [`poster/FACADES_01_Charleston_13x19-sheet_cropmarks.pdf`](poster/FACADES_01_Charleston_13x19-sheet_cropmarks.pdf) |
| The rest of the series, No. 02–06 | [`poster/`](poster/) (PDF) · [`poster/print-files/`](poster/print-files/) (300 dpi JPG) |
| **Presentation**: idea · iteration & process (with sketch links) · mockups · credits | [`presentation/FACADES_presentation.pdf`](presentation/FACADES_presentation.pdf) · web deck [`presentation/deck.html`](presentation/deck.html) |
| **Process** write-up | [`process/index.html`](process/index.html) |
| **Mockups**: wall, tote, postcards, 4:5 motion | [`mockups/`](mockups/) |
| **Credits & sources** | [below](#credits--licenses) and on the site |

**Printing (Epson inkjet):** print at 100 % ("fit to page" off) on matte paper. The poster has a paper-coloured background, so on 11 × 17 paper the printer's margin leaves a thin white edge. For a clean edge, print the 13 × 19 sheet and trim on the crop marks.

## The sketch

Open [`sketch/index.html`](sketch/index.html) in a browser, or paste `sketch/sketch.js` into [editor.p5js.org](https://editor.p5js.org) (there it draws with system fonts).

| Key | |
| --- | --- |
| `1`–`6` | switch city |
| `N` or click | new street |
| `R` | back to the poster's own seed |
| `B` | watch the poster build |
| `V` | full poster or street only |
| `P` | save the print: the whole poster at 3300 × 5100 px, 11 × 17 in at 300 dpi |
| `S` | save what's on screen |

Links can open a city and seed directly: `sketch/index.html?city=lisbon&seed=2024`.

**How it works**

1. **Seed.** Each poster's seed is a year from the city's history (Charleston 1670, Amsterdam 1275, Lisbon 1755, Paris 1853, Havana 1519, Jaipur 1727). The same seed always draws the same street.
2. **Street.** Houses are laid edge to edge at random widths from the city's range, then the row is scaled to fit the frame exactly.
3. **Grammar.** Each house rolls its floors, roof and windows from its city's rules: step, neck or bell gables in Amsterdam, azulejo tiles in Lisbon, jharokhas and jali in Jaipur.
4. **Light and life.** One light source casts every shadow; each city has a landmark in the haze and life on the street (a palmetto, canal bikes, the 28 tram, a café, a '50s car, a rickshaw).
5. **Colour.** Every colour comes from the city's five-swatch palette, so the swatch strip is the key to the image.
6. **Layout.** The sketch also sets the type and the palette strip, so one file makes the whole poster, on screen and at print size.

**Explorations:** [`sketch/explorations/v1-flat`](sketch/explorations/v1-flat) is the first, flat version of the system; [`sketch/explorations/open-windows`](sketch/explorations/open-windows) is an earlier direction, where the window grammar started.

## The website and shop

The landing page ([`index.html`](index.html)) puts the course work first: the live poster, the six deliverables, the idea, the identity system, the series, process, mockups and credits. The shop ([`shop/`](shop/)) sells each poster as an archival 11 × 17 print; every product page draws its poster live.

The shop is in **preview**: the cart works, checkout says "opening soon" and nothing is charged. [`shop/SETUP.md`](shop/SETUP.md) walks through connecting Shopify and a print-on-demand partner.

## Folder structure

```
index.html            Landing page (course deliverables first, then the shop)
sketch/               The p5.js sketch: index.html (live page) + sketch.js
  explorations/       v1-flat and open-windows
poster/               Print PDFs; print-files/ = 300 dpi JPGs for all six
presentation/         deck.html (web deck), FACADES_presentation.pdf, slides/
process/              Process page and its images
mockups/              Wall, tote, postcards, series sheet; videos/ (4:5 MP4)
shop/                 Shop, one page per print, info, SETUP.md
assets/               css/, js/ (site + cart), fonts/ (OFL), img/, vendor/p5.min.js
data/site.json        Shop settings, prices, Shopify ids, the six prints
tools/                build.py (site pages), render-prints.js + make-pdfs.py (print files), make-deck.js (deck PDF)
```

**Editing:** change `data/site.json` or the templates in `tools/build.py`, then run `python3 tools/build.py`. **Print files:** `node tools/render-prints.js` then `python3 tools/make-pdfs.py` (needs Node + Playwright, Python + Pillow + reportlab). **Deck PDF:** serve the folder (`python3 -m http.server 8811` from its parent) and run `node final_project/tools/make-deck.js`.

**Publishing:** in the repository's **Settings → Pages**, set the source to *Deploy from a branch*, branch `main`, folder `/ (root)`. The site appears at https://driegs17-alt.github.io/final_project/.

## Credits & licenses

- [p5.js](https://p5js.org) 1.11.3, Processing Foundation (LGPL 2.1). A copy is in `assets/vendor/`.
- *Generative Design* by Benedikt Gross, Hartmut Bohnacker, Julia Laub and Claudius Lazzeroni, for rule-based composition and parameterised grids.
- [Instrument Serif](https://github.com/Instrument/instrument-serif) by Instrument (SIL OFL 1.1) and [Inter](https://rsms.me/inter/) by Rasmus Andersson (SIL OFL 1.1). Licenses in `assets/fonts/`.
- Architectural references: Rainbow Row, the Herengracht, Alfama, the Haussmann boulevards, Habana Vieja and Hawa Mahal. The styles were drawn from general knowledge, not traced from photos.

The sketch code, city grammars, palettes and mockup scenes were written for this project with help from an AI coding assistant (Claude), directed and edited by me. No stock photos or mockup templates were used.
