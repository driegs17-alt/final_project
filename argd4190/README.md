# Façades

**Final project · brand identity made with p5.js**

*Six cities and the colours they are built from.* Façades is a poster series and identity. A single p5.js system draws a street for each city: Charleston, Amsterdam, Lisbon, Paris, Havana and Jaipur. The layout, type and structure stay the same on every poster. Each city changes two things: its **grammar** (how its houses are built: widths, floors, roofs, windows, street) and its **palette** (five colours taken from the place, named after the landscape).

<p>
  <img src="poster/poster-preview.jpg" width="36%">
  <img src="mockups/mockup-wall.jpg" width="62%">
</p>

## Deliverables

| | |
| --- | --- |
| Hero poster: No. 01 Charleston, 11 × 17 in | [`poster/FACADES_01_Charleston_11x17.pdf`](poster/FACADES_01_Charleston_11x17.pdf) |
| Same poster on a 13 × 19 in sheet with bleed + crop marks | [`poster/FACADES_01_Charleston_13x19-sheet_cropmarks.pdf`](poster/FACADES_01_Charleston_13x19-sheet_cropmarks.pdf) |
| The rest of the series (No. 02–06) | [`poster/series/`](poster/series/) |
| Presentation (Idea · Iteration & Process · Mockups · Credits) | [`presentation/FACADES_presentation.pdf`](presentation/FACADES_presentation.pdf) |
| Mockups | [`mockups/`](mockups/): series on the wall, canvas tote, postcard set |

**Printing (Epson inkjet):** print at 100 % (turn off "fit to page") on matte paper. The poster has a paper-coloured background, so on 11 × 17 paper the printer's margin will leave a thin white edge. For a clean edge, print the 13 × 19 sheet version and trim on the crop marks.

## Sketches

Open `index.html` in a browser, or paste `sketch.js` into [editor.p5js.org](https://editor.p5js.org).

| Sketch | What it is |
| --- | --- |
| [`sketches/facades`](sketches/facades) | The final system. `1`–`6` switch city · click or `N` = new street · `P` = 300 dpi print PNG · `S` = save the screen |
| [`sketches/explorations/open-windows`](sketches/explorations/open-windows) | An earlier direction: a generated building whose lit windows spell OPEN. It is where the window grammar started. |

## How it works

1. **Seed.** Each poster's seed is a year from the city's history (Charleston 1670, Amsterdam 1275, Lisbon 1755, Paris 1853, Havana 1519, Jaipur 1727). The same seed always makes the same street.
2. **Street.** Houses are laid edge to edge at random widths from the city's range, then the row is scaled to fit the frame exactly.
3. **Grammar.** Each house rolls its floors, roof type and window details from its city's rules: step, neck or bell gables in Amsterdam, azulejo tiles in Lisbon, jharokhas and jali in Jaipur, and so on.
4. **Colour.** Every colour comes from the city's five-swatch palette, so the poster's swatch strip is the real key to the image.
5. **Texture.** A light pixel grain gives the flat colour a printed feel.

## Credits & licenses

- [p5.js](https://p5js.org) 1.11, Processing Foundation (LGPL 2.1)
- *Generative Design* by Benedikt Gross, Hartmut Bohnacker, Julia Laub and Claudius Lazzeroni, for rule-based composition and parameterised grids
- [Instrument Serif](https://github.com/Instrument/instrument-serif) by Instrument (SIL OFL 1.1), used in the poster and deck
- [Inter](https://rsms.me/inter/) by Rasmus Andersson (SIL OFL 1.1), used in the poster and deck
- Architectural references: Rainbow Row, Herengracht, Alfama, the Haussmann boulevards, Habana Vieja and Hawa Mahal. The styles were drawn from general knowledge, not traced from photos.

The sketch code, city grammars, palettes and mockup scenes were written for this project with help from an AI coding assistant (Claude), directed and edited by me. No stock photos or mockup templates were used.
