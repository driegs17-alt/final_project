# ARGD 4190 · Final project · FAÇADES

**A generative brand identity in p5.js · Dylan Riegert · Fall 2026**

This folder holds the class side of FAÇADES: the deliverables for the brief, the process and the presentation. The public website and shop live one level up.

**Open the overview page:** [`index.html`](index.html) (on the site: https://driegs17-alt.github.io/final_project/argd4190/).

## Deliverables

| Deliverable | File |
| --- | --- |
| **p5.js sketch** (the identity system) | live page [`../sketch/index.html`](../sketch/index.html) · code [`../sketch/sketch.js`](../sketch/sketch.js) |
| **Poster**, No. 01 Charleston, 11 × 17 in | [`poster/FACADES_01_Charleston_11x17.pdf`](poster/FACADES_01_Charleston_11x17.pdf) |
| Same poster on a 13 × 19 in sheet, bleed + crop marks | [`poster/FACADES_01_Charleston_13x19-sheet_cropmarks.pdf`](poster/FACADES_01_Charleston_13x19-sheet_cropmarks.pdf) |
| The rest of the series, No. 02–06 | [`poster/`](poster/) (PDF) · [`poster/print-files/`](poster/print-files/) (300 dpi JPG) |
| **Presentation**: idea · iteration & process (with sketch links) · mockups · credits | [`presentation/FACADES_presentation.pdf`](presentation/FACADES_presentation.pdf) · web deck [`presentation/deck.html`](presentation/deck.html) |
| **Process** write-up | [`process/index.html`](process/index.html) |
| **Mockups**: wall, tote, postcards, 4:5 motion | [`mockups/`](mockups/) |
| **Explorations** | [`sketches/explorations/v1-flat`](sketches/explorations/v1-flat) (the first, flat version) · [`sketches/explorations/open-windows`](sketches/explorations/open-windows) (the earlier direction) |
| **Credits & sources** | below, and on the overview page |

**Printing (Epson inkjet):** print at 100 % ("fit to page" off) on matte paper. The poster has a paper-coloured background, so on 11 × 17 paper the printer's margin leaves a thin white edge. For a clean edge, print the 13 × 19 sheet and trim on the crop marks.

## How the sketch works

1. **Seed.** Each poster's seed is a year from the city's history (Charleston 1670, Amsterdam 1275, Lisbon 1755, Paris 1853, Havana 1519, Jaipur 1727). The same seed always draws the same street.
2. **Street.** Houses are laid edge to edge at random widths from the city's range, then the row is scaled to fit the frame exactly.
3. **Grammar.** Each house rolls its floors, roof and windows from its city's rules: step, neck or bell gables in Amsterdam, azulejo tiles in Lisbon, jharokhas and jali in Jaipur.
4. **Light and life.** One light source casts every shadow; each city has a landmark in the haze and life on the street (a palmetto, canal bikes, the 28 tram, a café, a '50s car, a rickshaw).
5. **Colour.** Every colour comes from the city's five-swatch palette, so the swatch strip is the key to the image.
6. **Layout.** The sketch also sets the type and the palette strip, so one file makes the whole poster, on screen and at print size.


## Credits & licenses

- [p5.js](https://p5js.org) 1.11.3, Processing Foundation (LGPL 2.1). A copy is in `assets/vendor/`.
- *Generative Design* by Benedikt Gross, Hartmut Bohnacker, Julia Laub and Claudius Lazzeroni, for rule-based composition and parameterised grids.
- [Instrument Serif](https://github.com/Instrument/instrument-serif) by Instrument (SIL OFL 1.1) and [Inter](https://rsms.me/inter/) by Rasmus Andersson (SIL OFL 1.1). Licenses in `assets/fonts/`.
- Architectural references: Rainbow Row, the Herengracht, Alfama, the Haussmann boulevards, Habana Vieja and Hawa Mahal. The styles were drawn from general knowledge, not traced from photos.

The sketch code, city grammars, palettes and mockup scenes were written for this project with help from an AI coding assistant (Claude), directed and edited by me. No stock photos or mockup templates were used.
