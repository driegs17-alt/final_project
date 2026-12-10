/*
  FAÇADES — six cities and the colours they are built from
  A generative brand identity in p5.js 1.11 · ARGD 4190 final project · Dylan Riegert
  ---------------------------------------------------------------------------
  One system, six cities. Each city is a "grammar": how wide its houses are,
  how many floors, what the roofs, windows and street look like, and a
  five-colour palette taken from the place itself. random() rolls each house
  from that grammar, so every seed is a new street that still belongs to the
  same city. The seed of each printed poster is a year from the city's history.

  This one file draws everything in the project:
    · the live sketch            sketch/index.html
    · the posters on the site    index.html, shop/
    · the print files            press P → 3300 × 5100 px PNG (11 × 17 in at 300 dpi)

  Keys (sketch page): 1–6 city · N or click = new street · R = the poster's own seed
                      B = watch it build · V = poster / street only
                      P = save the 300 dpi print · S = save what's on screen

  Structure of this file
    1. settings + the six cities
    2. setup / draw / poster layout / export
    3. drawing helpers (light, shadow, glass, iron, foliage)
    4. one section per city: houses, landmark in the distance, street life
    5. paper grain
*/

// ========================== 1. settings ==========================
let CITY = 'charleston';
let SEED = 1670;
let VIEW = 'poster';                     // 'poster' = the full 11 × 17 layout, 'field' = the street only
const FW = 1000, FH = 1050, GY = 930;    // street field size; GY = street line
const PW = 1100, PH = 1700;              // poster: 11 × 17 in at 100 units per inch
const M = 55;                            // poster margin
const FIELD = { x: M, y: 305.67, w: PW - 2 * M };
FIELD.h = FIELD.w * FH / FW;
const PAPER = '#F1E8D3', INK = '#1B1A15', INK2 = '#45433B', INK3 = '#5A574F';
const PRINT_SCALE = 3;                   // 1100 × 3 = 3300 px = 11 in at 300 dpi
let C;                                   // current city

// Fonts live next to the site's own: ../assets/fonts (SIL OFL 1.1).
const FONT_BASE = (document.currentScript && document.currentScript.src)
  ? new URL('../assets/fonts/', document.currentScript.src).href : '';
const SERIF = '"Instrument Serif", "Iowan Old Style", Georgia, serif';
const SANS = 'Inter, "Helvetica Neue", Arial, sans-serif';

// The six cities. Palettes are named after the landscape they come from.
// seed = the poster's own street: a year from the city's history.
const CITIES = {
  charleston: {
    seed: 1670, seedNote: 'the year Charleston was founded',
    no: '01', name: 'Charleston', coords: '32.7765° N, 79.9311° W',
    note: 'Rainbow Row, East Bay Street. Georgian single houses, louvered shutters, wrought iron.',
    sky: '#F1E6D2', sun: '#E8A48F', ground: '#CDBFA5',
    palette: [['Rainbow Row coral', '#E9AFA3'], ['Battery butter', '#F2D58E'], ['Harbor haze', '#A9C7D8'], ['Spanish moss', '#B9CDB0'], ['Charleston green', '#22352D']],
  },
  amsterdam: {
    seed: 1275, seedNote: 'the year of Amsterdam’s first charter',
    no: '02', name: 'Amsterdam', coords: '52.3676° N, 4.9041° E',
    note: 'Herengracht. Canal houses with step, neck and bell gables, hoist beams, white sash.',
    sky: '#DCDDD6', sun: '#E9D9B5', ground: '#3E5A4E',
    palette: [['Canal green', '#3E5A4E'], ['Brick umber', '#6B3F2E'], ['Gable black', '#24211F'], ['Herring grey', '#9AA19B'], ['Sash white', '#F2EEE4']],
  },
  lisbon: {
    seed: 1755, seedNote: 'the year Lisbon began rebuilding after the great earthquake',
    no: '03', name: 'Lisbon', coords: '38.7223° N, 9.1393° W',
    note: 'Alfama. Azulejo-tiled fronts, ochre plaster, French windows with iron balconies.',
    sky: '#F4E2C2', sun: '#E2A93B', ground: '#E9E1D2',
    palette: [['Azulejo blue', '#2D5AA5'], ['Tile white', '#F2EEE5'], ['Alfama ochre', '#E2A93B'], ['Telha terracotta', '#C25E3A'], ['Tagus teal', '#7DB0B2']],
  },
  paris: {
    seed: 1853, seedNote: 'the year Haussmann began rebuilding Paris',
    no: '04', name: 'Paris', coords: '48.8566° N, 2.3522° E',
    note: 'Boulevard Haussmann. Lutetian limestone, continuous iron balconies, zinc mansards.',
    sky: '#DDE1E3', sun: '#F1D7B8', ground: '#BDB6AA',
    palette: [['Lutetian limestone', '#E4D7BF'], ['Zinc roof', '#8E9BA5'], ['Balcony iron', '#232527'], ['Seine slate', '#5E6E74'], ['Café awning', '#9E2F2B']],
  },
  havana: {
    seed: 1519, seedNote: 'the year Havana moved to its harbour',
    no: '05', name: 'Havana', coords: '23.1136° N, 82.3666° W',
    note: 'Habana Vieja. Colonial arcades, tall louvered doors, sun-faded colour.',
    sky: '#BFE1E3', sun: '#F7D46B', ground: '#E8D9BD',
    palette: [['Malecón turquoise', '#3FA7A0'], ['Faded coral', '#EC8467'], ['Tobacco gold', '#EFC04C'], ['Bougainvillea', '#E58FA2'], ['Colonial white', '#F4EDE0']],
  },
  jaipur: {
    seed: 1727, seedNote: 'the year Jaipur was founded',
    no: '06', name: 'Jaipur', coords: '26.9124° N, 75.7873° E',
    note: 'The Pink City. Lime-washed terracotta, white line ornament, jharokha balconies.',
    sky: '#F4DCC0', sun: '#F2A33A', ground: '#E3B78D',
    palette: [['Pink City terracotta', '#D9826C'], ['Lime-wash white', '#F7EFE4'], ['Marigold', '#F2A33A'], ['Sandstone', '#E7B27F'], ['Hawa Mahal rose', '#B95A4C']],
  },
};

const ORDER = Object.keys(CITIES);

// ========================== 2. setup / draw ==========================
// The sketch draws into #facades when the page has one (the website), or into
// a canvas that fits the window (the p5.js web editor). Settings come from the
// host's data-* attributes: data-city, data-seed, data-view, data-animate="load",
// data-duration, data-keys (keyboard on), data-url (read ?city=&seed= from the URL).

// T runs 0 → 1 while a poster "builds": the title wipes in, the sun rises,
// the houses come up out of the street one by one, then the palette lands.
// At T = 1 the frame is identical to the print.
let T = 1, ANIM = null, BUF = null, PBUF = null, READY = false, DONE = null;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (v) => 1 - Math.pow(1 - v, 3);
const easeBack = (v) => { const c = 1.25; return 1 + (c + 1) * Math.pow(v - 1, 3) + c * Math.pow(v - 1, 2); };

function host() { return document.getElementById('facades'); }
function aspect() { return VIEW === 'poster' ? PH / PW : FH / FW; }

function setup() {
  const h = host();
  if (h) {
    if (h.dataset.city && CITIES[h.dataset.city]) CITY = h.dataset.city;
    SEED = h.dataset.seed ? +h.dataset.seed : CITIES[CITY].seed;
    if (h.dataset.view) VIEW = h.dataset.view;
    if (h.dataset.url !== undefined) {
      const q = new URLSearchParams(location.search);
      if (CITIES[q.get('city')]) { CITY = q.get('city'); SEED = CITIES[CITY].seed; }
      if (q.get('seed')) SEED = +q.get('seed') || SEED;
      if (q.get('view') === 'field') VIEW = 'field';
    }
  }
  pixelDensity(Math.min(2, window.devicePixelRatio || 1));
  const [w, hh] = fitSize();
  const cnv = createCanvas(w, hh);
  if (h) cnv.parent(h);
  cnv.elt.setAttribute('role', 'img');
  noLoop();
  loadFonts().then(() => {
    READY = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (h && h.dataset.animate === 'load' && !reduced) startAnim(+h.dataset.duration || 3200);
    else redraw();
  });
}

function fitSize() {
  const h = host();
  if (h) { const w = h.clientWidth || 600; return [w, Math.round(w * aspect())]; }
  const hh = Math.min(windowHeight - 40, (windowWidth - 40) * aspect());
  return [Math.round(hh / aspect()), Math.round(hh)];
}

function windowResized() {
  const [w, h] = fitSize();
  if (Math.abs(w - width) < 2 && Math.abs(h - height) < 2) return;
  resizeCanvas(w, h); redraw();
}

function loadFonts() {
  if (!document.fonts || !window.FontFace) return Promise.resolve();
  const want = [
    ['Instrument Serif', 'instrument-serif-italic.woff2', { style: 'italic' }],
    ['Inter', 'inter-wght-normal.woff2', { weight: '100 900' }],
  ];
  const jobs = want.map(([fam, file, desc]) => {
    // Already declared by the page's CSS? Then just make sure it's loaded.
    const own = [...document.fonts].filter((f) => f.family.replace(/"/g, '') === fam && (f.style === (desc.style || 'normal')));
    if (own.length) return Promise.all(own.map((f) => f.load().catch(() => {})));
    if (!FONT_BASE) return Promise.resolve();
    const f = new FontFace(fam, 'url(' + FONT_BASE + file + ')', desc);
    return f.load().then((ff) => document.fonts.add(ff)).catch(() => {});
  });
  // Never wait more than 2.5 s: fall back to system fonts rather than a blank poster.
  return Promise.race([Promise.all(jobs), new Promise((r) => setTimeout(r, 2500))]);
}

function detail() {
  return { city: CITY, name: C.name, no: C.no, coords: C.coords, sky: C.sky, palette: C.palette, seed: SEED, posterSeed: C.seed, view: VIEW };
}
function emit(type) { const h = host(); if (h) h.dispatchEvent(new CustomEvent(type, { bubbles: true, detail: detail() })); }

function startAnim(ms) {
  C = CITIES[CITY];
  ANIM = { start: millis(), ms: ms || 3200 };
  T = 0; loop();
  emit('facades:start');
}

function draw() {
  if (!READY) return;
  if (ANIM) {
    T = clamp01((millis() - ANIM.start) / ANIM.ms);
    if (T >= 1) { ANIM = null; noLoop(); dropLayers(); }
  }
  const S = width / PW * pixelDensity();
  const g = VIEW === 'poster' ? renderPoster(S, T) : renderAt(width / FW * pixelDensity(), T);
  clear();
  image(g, 0, 0, width, height);
  if (T >= 1) {
    elt().setAttribute('aria-label', 'FAÇADES No. ' + C.no + ', ' + C.name + ': a generated street, seed ' + SEED);
    emit('facades:drawn');
  }
}
const elt = () => document.querySelector(host() ? '#facades canvas' : 'canvas');

// ---------- the street field (1000 × 1050 units) ----------
function renderAt(S, t = 1) {
  C = CITIES[CITY];
  const W = Math.round(FW * S), H = Math.round(FH * S);
  if (!BUF || BUF.width !== W || BUF.height !== H) { if (BUF) BUF.remove(); BUF = createGraphics(W, H); BUF.pixelDensity(1); }
  const g = BUF;
  const ft = VIEW === 'poster' ? clamp01((t - 0.06) / 0.8) : t;   // in the poster, the street builds inside the poster's timeline
  const key = CITY + ':' + SEED + ':' + W;
  if (ft < 1 && ANIM) {                       // while building: move pre-drawn layers, don't redraw the street
    if (!LAYERS || LAYERS.key !== key) buildLayers(S, W, H, key);
    composite(g, S, ft);
    DONE = null;
    return g;
  }
  if (DONE === key) return g;                 // this exact street is already in the buffer
  DONE = key;
  randomSeed(SEED); noiseSeed(SEED);
  g.push(); g.scale(S); g.noStroke();
  g.background(C.sky);
  street(g, 1);
  g.pop();
  grain(g);
  return g;
}

// ---------- the poster (1100 × 1700 units = 11 × 17 in) ----------
// Fixed layout, the same for every city: header with series, number and
// coordinates · the city name in Instrument Serif Italic · a short note ·
// the street · the five-swatch palette strip · the colophon with the seed.
function renderPoster(S, t = 1) {
  C = CITIES[CITY];
  const W = Math.round(PW * S), H = Math.round(PH * S);
  const field = renderAt(FIELD.w * S / FW, t);           // street first: it shares BUF's size logic
  if (!PBUF || PBUF.width !== W || PBUF.height !== H) { if (PBUF) PBUF.remove(); PBUF = createGraphics(W, H); PBUF.pixelDensity(1); }
  const g = PBUF, c = g.drawingContext;
  g.push();
  g.background(PAPER);
  g.scale(S);
  g.noStroke();

  // header
  const hdrT = easeOut(clamp01(t / 0.18));
  c.globalAlpha = hdrT;
  type(g, 'FAÇADES', M, 62, { size: 12.3, weight: 500, spacing: 1.45 });
  type(g, 'NO. ' + C.no + ' / 06', PW / 2, 62, { size: 12.3, weight: 500, spacing: 1.45, align: 'center' });
  type(g, C.coords.toUpperCase(), PW - M, 62, { size: 12.3, weight: 500, spacing: 1.45, align: 'right' });
  g.fill(INK); g.rect(M, 78, (PW - 2 * M) * easeOut(clamp01(t / 0.3)), 1.1);
  c.globalAlpha = 1;

  // city name, wiped in from the left
  const titleT = easeOut(clamp01((t - 0.04) / 0.26));
  c.save(); c.beginPath(); c.rect(M - 30, 88, (PW - 2 * M + 60) * titleT, 214); c.clip();
  // Short names are set bigger; long ones (Charleston, Amsterdam) step down to fit beside the note.
  const big = C.name.length <= 7;
  type(g, C.name, big ? M - 10 : M - 7.5, big ? 253.7 : 215, { size: big ? 188 : 143.5, family: SERIF, style: 'italic', weight: 400, spacing: big ? -2 : -1.5 });
  c.restore();

  // note, top right
  c.globalAlpha = easeOut(clamp01((t - 0.2) / 0.2));
  const lines = wrap(g, C.note, 310, { size: 12.4 });
  lines.forEach((ln, i) => type(g, ln, PW - M, 241 + i * 17.7, { size: 12.4, align: 'right' }));
  c.globalAlpha = 1;

  // the street, inside its plate mark
  plateMark(g, c);
  c.drawImage(field.elt, FIELD.x, FIELD.y, FIELD.w, FIELD.h);

  // palette strip
  const sw = (PW - 2 * M - 4 * 11.7) / 5;
  C.palette.forEach(([name, hex], i) => {
    const k = easeOut(clamp01((t - 0.72 - i * 0.03) / 0.12));
    if (k <= 0) return;
    const x = M + i * (sw + 11.7), y = 1371.7, h = 62.7;
    c.globalAlpha = k;
    g.fill(hex); g.stroke(shade(hex, -0.18)); g.strokeWeight(0.7);
    g.rect(x + 0.35, y + 0.35 + (1 - k) * 12, sw - 0.7, h - 0.7);
    g.noStroke();
    type(g, name, x, 1453.3, { size: 11.6, weight: 520 });
    type(g, hex.toUpperCase(), x, 1471.3, { size: 10.2, weight: 400, spacing: 0.83, color: INK3 });
    c.globalAlpha = 1;
  });

  // colophon
  c.globalAlpha = easeOut(clamp01((t - 0.88) / 0.12));
  const seedLine = SEED === C.seed
    ? 'Street generated in p5.js · seed ' + SEED + ', ' + C.seedNote + '.'
    : 'Street generated in p5.js · seed ' + SEED + '.';
  type(g, 'A series of six cities and the colours they are built from.', M, 1631.3, { size: 10.45, color: INK2 });
  type(g, seedLine, M, 1646.7, { size: 10.45, color: INK2 });
  type(g, 'Designed & printed by Dylan Riegert', PW - M, 1631.3, { size: 10.45, color: INK2, align: 'right' });
  type(g, 'No. ' + C.no + ' — ' + C.name, PW - M, 1646.7, { size: 10.45, color: INK2, align: 'right' });
  vintageSeal(g, c, PW / 2, 1588);
  chopMark(g, c);
  c.globalAlpha = 1;
  agedPaper(g, c);
  g.pop();
  return g;
}

// Text straight on the canvas context, so the poster can use font weights,
// italics and letter spacing that p5's text() doesn't expose.
function type(g, str, x, y, o = {}) {
  const c = g.drawingContext;
  c.save();
  c.font = (o.style || 'normal') + ' ' + (o.weight || 400) + ' ' + o.size + 'px ' + (o.family || SANS);
  if ('letterSpacing' in c) c.letterSpacing = (o.spacing || 0) + 'px';
  c.fillStyle = o.color || INK;
  c.textBaseline = 'alphabetic';
  let ax = x;
  const w = c.measureText(str).width - (o.spacing || 0);     // drop the trailing letter space
  if (o.align === 'right') ax = x - w; else if (o.align === 'center') ax = x - w / 2;
  c.fillText(str, ax, y);
  c.restore();
}
function wrap(g, str, maxW, o) {
  const c = g.drawingContext;
  c.save(); c.font = '400 ' + o.size + 'px ' + SANS;
  const out = []; let line = '';
  for (const word of str.split(' ')) {
    const test = line ? line + ' ' + word : word;
    if (c.measureText(test).width > maxW && line) { out.push(line); line = word; } else line = test;
  }
  if (line) out.push(line);
  c.restore();
  return out;
}

// ---------- export ----------
// P saves the print: the whole poster at 300 dpi (3300 × 5100 px).
function savePrint() {
  const was = T; ANIM = null; T = 1;
  const v = VIEW; VIEW = 'poster';
  const g = renderPoster(PRINT_SCALE, 1);
  const name = 'FACADES_' + C.no + '_' + C.name + '_seed' + SEED + '_11x17_300dpi';
  g.elt.toBlob((b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
  PBUF.remove(); PBUF = null; BUF.remove(); BUF = null; DONE = null;     // free the big buffers
  VIEW = v; T = was; redraw();
}

// ---------- interaction ----------
function keysOn() { const h = host(); return !h || h.dataset.keys !== undefined; }
function mousePressed() {
  const h = host();
  if (mouseX < 0 || mouseY < 0 || mouseX > width || mouseY > height) return;
  if (h && h.dataset.click === undefined) return;
  Facades.shuffle(2200);
}
function keyPressed() {
  if (!keysOn() || document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  if (key >= '1' && key <= '6') Facades.city(ORDER[+key - 1], 2600);
  else if (key === 'n' || key === 'N') Facades.shuffle(2200);
  else if (key === 'r' || key === 'R') Facades.seed(CITIES[CITY].seed, 2600);
  else if (key === 'b' || key === 'B') Facades.build(3200);
  else if (key === 'v' || key === 'V') Facades.view(VIEW === 'poster' ? 'field' : 'poster');
  else if (key === 'p' || key === 'P') savePrint();
  else if (key === 's' || key === 'S') saveCanvas('FACADES_' + CITIES[CITY].name + '_seed' + SEED, 'png');
}

// The website's buttons talk to the sketch through this.
window.Facades = {
  city(name, animate) { if (!CITIES[name]) return; CITY = name; SEED = CITIES[name].seed; animate ? startAnim(animate) : redraw(); },
  shuffle(animate) { SEED = Math.floor(Math.random() * 10000); animate ? startAnim(animate) : redraw(); },
  seed(n, animate) { SEED = +n; animate ? startAnim(animate) : redraw(); },
  view(v) { VIEW = v === 'field' ? 'field' : 'poster'; const [w, h] = fitSize(); resizeCanvas(w, h); redraw(); emit('facades:drawn'); },
  build(ms) { startAnim(ms); },
  print() { savePrint(); },
  // For rendering video and print files: draw one exact frame.
  frame(t) { ANIM = null; noLoop(); T = clamp01(t); redraw(); },
  state() { return detail(); },
  renderPoster, renderAt,
};

// ---------- layers for the build animation ----------
// The street is drawn once, part by part (sky, distance, each house, the
// street), and each animation frame only slides those layers into place.
let LAYERS = null, REFLECT_SRC = null;
function buildLayers(S, W, H, key) {
  dropLayers();
  randomSeed(SEED); noiseSeed(SEED);
  BUF.push(); BUF.scale(S); BUF.noStroke(); street(BUF, 1); BUF.pop();
  const fin = document.createElement('canvas'); fin.width = W; fin.height = H; fin.getContext('2d').drawImage(BUF.elt, 0, 0);
  const made = {};
  const mk = (k) => { if (!made[k]) { const l = createGraphics(W, H); l.pixelDensity(1); l.scale(S); l.noStroke(); made[k] = l; } return made[k]; };
  REFLECT_SRC = fin;
  randomSeed(SEED); noiseSeed(SEED);
  const info = street(null, 1, mk);
  REFLECT_SRC = null;
  LAYERS = { key, made, info };
}
function dropLayers() { if (LAYERS) for (const k in LAYERS.made) LAYERS.made[k].remove(); LAYERS = null; }
function composite(g, S, t) {
  const { made, info } = LAYERS, c = ctx(g), sunT = easeOut(clamp01(t / 0.55));
  c.drawImage(made.sky.elt, 0, 0);
  g.push(); g.scale(S); g.noStroke(); sun(g, info.sx, info.sy, info.sd, sunT); g.pop();
  if (made.back) c.drawImage(made.back.elt, 0, Math.round((1 - sunT) * 420 * S));
  for (let i = 0; i < info.n; i++) {
    const local = clamp01((t - 0.12 - i * (0.5 / info.n)) / 0.42);
    if (local > 0) c.drawImage(made['house' + i].elt, 0, Math.round((1 - easeBack(local)) * (GY + 60) * S));
  }
  const local = clamp01((t - 0.7) / 0.3);
  if (local > 0 && made.front) c.drawImage(made.front.elt, 0, Math.round((1 - easeBack(local)) * 300 * S));
}

// ========================== 3. drawing helpers ==========================
// ---------- colour helpers ----------
const P = (i) => C.palette[i][1];
const _cc = {};
function rgb(hex) {
  if (_cc[hex]) return _cc[hex];
  const c = color(hex); return (_cc[hex] = [red(c), green(c), blue(c)]);
}
function shade(hex, k) {            // k<0 darker, k>0 lighter
  const [r, gg, b] = rgb(typeof hex === 'string' ? hex : hex.toString('#rrggbb'));
  const t = k < 0 ? 0 : 255, a = Math.abs(k);
  return color(lerp(r, t, a), lerp(gg, t, a), lerp(b, t, a));
}
function mix(a, b, k) { const A = rgb(a), B = rgb(b); return color(lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k)); }
function rgba(hex, a) { const [r, gg, b] = rgb(typeof hex === 'string' ? hex : hex.toString('#rrggbb')); return `rgba(${r | 0},${gg | 0},${b | 0},${a})`; }
const hx = (c) => (typeof c === 'string' ? c : c.toString('#rrggbb'));

// ---------- light ----------
// One light for the whole street: it comes from the sun's side, so everything
// that projects from a wall (sills, cornices, shutters, iron) drops a crisp
// shadow away from it. Shadows are flat and translucent, like a second ink pass.
let SUNX = 500, LX = 1;                                   // +1: shadows fall to the right
const SH = 'rgba(46, 28, 52, 0.2)';           // shadow ink
const SH2 = 'rgba(46, 28, 52, 0.11)';         // soft shadow ink
const ctx = (g) => g.drawingContext;
function drop(g, x, y, w, h, d, r = 0, ink = SH) { g.fill(ink); g.rect(x + LX * d, y + d, w, h, r); }
function vgrad(g, x, y, w, h, stops) {
  const c = ctx(g), gr = c.createLinearGradient(0, y, 0, y + h);
  for (const [o, col] of stops) gr.addColorStop(o, col);
  c.fillStyle = gr; c.fillRect(x, y, w, h);
}
function hgrad(g, x, y, w, h, stops) {
  const c = ctx(g), gr = c.createLinearGradient(x, 0, x + w, 0);
  for (const [o, col] of stops) gr.addColorStop(o, col);
  c.fillStyle = gr; c.fillRect(x, y, w, h);
}
// a projecting box: shadow, face, a lit top edge and a dark under edge
function ledge(g, x, y, w, h, col, d = 4) {
  drop(g, x, y, w, h, d);
  g.fill(col); g.rect(x, y, w, h);
  g.fill(shade(col, 0.4)); g.rect(x, y, w, Math.min(1.4, h * 0.3));
  g.fill(shade(col, -0.16)); g.rect(x, y + h - Math.min(1.4, h * 0.3), w, Math.min(1.4, h * 0.3));
}
// lime plaster: a little mottling and weathering so walls read as material, not fill
function plaster(g, x, y, w, h, body, amt = 1) {
  const c = ctx(g); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  for (let k = 0; k < 14; k++) {
    g.fill(random() < 0.5 ? rgba(shade(body, 0.35), 0.07 * amt) : rgba(shade(body, -0.3), 0.05 * amt));
    g.ellipse(x + random(w), y + random(h), random(40, 140), random(20, 80));
  }
  vgrad(g, x, y, w, h, [[0, 'rgba(255,250,240,0.10)'], [0.55, 'rgba(255,250,240,0)'], [0.9, 'rgba(40,24,40,0.04)'], [1, 'rgba(40,24,40,0.12)']]);
  // light on the sun side of the front, a little shade on the other
  const lit = LX > 0 ? x : x + w - 5, dim = LX > 0 ? x + w - 4 : x;
  g.fill('rgba(255,252,244,0.16)'); g.rect(lit, y, 5, h);
  g.fill('rgba(40,24,40,0.08)'); g.rect(dim, y, 4, h);
  c.restore();
}
// glass: dark at the head, a reflection of the sky, and the shadow of the reveal
function glass(g, x, y, w, h, tint, arch = false, curtain = 0) {
  const c = ctx(g); c.save(); c.beginPath();
  if (arch) { c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); }
  else c.rect(x, y, w, h);
  c.clip();
  vgrad(g, x, y, w, h, [[0, hx(shade(tint, -0.55))], [0.6, hx(shade(tint, -0.3))], [1, hx(shade(tint, -0.12))]]);
  c.fillStyle = 'rgba(255,255,255,0.13)';
  c.beginPath(); c.moveTo(x + w * 0.2, y + h); c.lineTo(x + w * 0.62, y); c.lineTo(x + w * 0.86, y); c.lineTo(x + w * 0.44, y + h); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.07)';
  c.beginPath(); c.moveTo(x + w * 0.52, y + h); c.lineTo(x + w * 0.94, y); c.lineTo(x + w * 1.02, y); c.lineTo(x + w * 0.6, y + h); c.fill();
  if (curtain) {                                       // sheer curtain gathered to one side
    const cw = w * curtain, cx0 = LX > 0 ? x + w - cw : x;
    g.fill('rgba(250,244,232,0.78)');
    g.beginShape(); g.vertex(cx0, y); g.vertex(cx0 + cw, y);
    if (LX > 0) { g.vertex(cx0 + cw, y + h); g.bezierVertex(cx0 + cw * 0.4, y + h * 0.8, cx0 + cw * 0.1, y + h * 0.4, cx0, y); }
    else { g.bezierVertex(cx0 + cw * 0.9, y + h * 0.4, cx0 + cw * 0.6, y + h * 0.8, cx0, y + h); }
    g.endShape(CLOSE);
  }
  g.fill('rgba(20,12,24,0.32)'); g.rect(x, y, w, h * 0.07);                        // head of the reveal
  g.fill('rgba(20,12,24,0.22)'); g.rect(LX > 0 ? x : x + w - w * 0.09, y, w * 0.09, h);
  c.restore();
}
function muntins(g, x, y, w, h, col, cols, rows, sw, arch = false) {
  g.stroke(col); g.strokeWeight(sw); g.strokeCap(SQUARE);
  const y0 = arch ? y + w / 2 : y;
  for (let k = 1; k < cols; k++) g.line(x + w * k / cols, y0, x + w * k / cols, y + h);
  for (let k = 1; k < rows; k++) g.line(x, y + h * k / rows, x + w, y + h * k / rows);
  g.noStroke();
}
// louvered shutter, open against the wall
function shutter(g, x, y, w, h, col) {
  drop(g, x, y, w, h, 3);
  g.fill(shade(col, -0.12)); g.rect(x, y, w, h);
  g.fill(col); g.rect(x + 1.6, y + 2, w - 3.2, h - 4);
  const mid = y + h * 0.48;
  for (let yy = y + 5; yy < y + h - 4; yy += 4.4) {
    if (Math.abs(yy - mid) < 3) continue;
    g.fill(shade(col, -0.32)); g.rect(x + 2.6, yy, w - 5.2, 1.5);
    g.fill(shade(col, 0.2)); g.rect(x + 2.6, yy + 1.5, w - 5.2, 0.9);
  }
  g.fill(shade(col, -0.08)); g.rect(x + 1.6, mid - 2.5, w - 3.2, 5);
  g.fill(shade(col, 0.25)); g.rect(LX > 0 ? x : x + w - 1, y, 1, h);
}
// wrought iron: rails, balusters and paired C-scrolls
function ironRail(g, x, y, w, h, col, k = 1) {
  g.stroke(col); g.noFill(); g.strokeCap(ROUND);
  g.strokeWeight(2.6 * k); g.line(x, y, x + w, y);
  g.strokeWeight(1.8 * k); g.line(x, y + h, x + w, y + h); g.line(x, y + h - 5, x + w, y + h - 5);
  const n = Math.max(2, Math.round(w / 26)), pw = w / n;
  for (let p = 0; p <= n; p++) { g.strokeWeight(2 * k); g.line(x + p * pw, y, x + p * pw, y + h); }
  g.strokeWeight(1.05 * k);
  for (let p = 0; p < n; p++) {
    const px = x + p * pw, m = px + pw / 2, r = Math.min(pw * 0.22, h * 0.2);
    g.line(m, y + 3, m, y + h - 5);
    g.arc(m - r, y + h * 0.32, r * 2, r * 2, -HALF_PI, HALF_PI * 1.6);
    g.arc(m + r, y + h * 0.32, r * 2, r * 2, HALF_PI * 0.4, PI + HALF_PI);
    g.arc(m - r, y + h * 0.68, r * 2, r * 2, -HALF_PI * 1.6, HALF_PI);
    g.arc(m + r, y + h * 0.68, r * 2, r * 2, HALF_PI, PI * 1.8);
    g.line(px + 3, y + 4, px + 3, y + h - 5); g.line(px + pw - 3, y + 4, px + pw - 3, y + h - 5);
  }
  g.noStroke();
}
function balcony(g, x, y, w, h, iron, slab) {
  ledge(g, x - 4, y + h, w + 8, 6, slab, 6);
  for (const bx of [x + 6, x + w - 14]) { drop(g, bx, y + h + 6, 8, 12, 4); g.fill(shade(slab, -0.1)); g.triangle(bx, y + h + 6, bx + 8, y + h + 6, bx + 4, y + h + 18); }
  g.push(); g.translate(LX * 8, 12); ironRail(g, x, y, w, h, 'rgba(46,28,52,0.18)'); g.pop();
  ironRail(g, x, y, w, h, iron);
}
// planting: clustered leaves with lit tops and a few flowers
function foliage(g, x, y, w, h, green, flower, n = 26) {
  for (let k = 0; k < n; k++) {
    const fx = x + random(w), fy = y + h - random(h) * (0.4 + 0.6 * Math.sin(Math.PI * (fx - x) / w)), r = random(5, 11);
    g.fill(shade(green, random(-0.25, 0.05))); g.circle(fx, fy, r);
    g.fill(rgba(shade(green, 0.35), 0.6)); g.circle(fx - LX * r * 0.18, fy - r * 0.2, r * 0.45);
  }
  if (flower) for (let k = 0; k < n * 0.4; k++) { g.fill(random() < 0.5 ? flower : shade(flower, 0.4)); g.circle(x + random(w), y + h - random(h * 0.9), random(2.5, 4.5)); }
}
function windowBox(g, x, y, w, box, green, flower) {
  foliage(g, x + 2, y - 16, w - 4, 20, green, flower, Math.round(w / 2.2));
  ledge(g, x, y, w, 10, box, 4);
  for (let k = 0; k < 4; k++) { g.fill(shade(green, -0.2)); g.ellipse(x + 4 + random(w - 8), y + 12 + random(6), 4, 10); }
}

// ========================== 4. the cities ==========================
// ---------- sky, distance, street ----------
function sky(g, sx, sy, sd, sunT) {
  vgrad(g, 0, 0, FW, GY, [[0, hx(shade(C.sky, -0.05))], [0.7, C.sky], [1, hx(shade(C.sky, 0.3))]]);
  if (sunT !== null) sun(g, sx, sy, sd, sunT);
}
function sun(g, sx, sy, sd, sunT) {
  const c = ctx(g), y = sy + (1 - sunT) * (GY - sy + sd);
  const gr = c.createRadialGradient(sx, y, sd * 0.45, sx, y, sd * 1.25);
  gr.addColorStop(0, rgba(C.sun, 0.35)); gr.addColorStop(1, rgba(C.sun, 0));
  c.fillStyle = gr; c.fillRect(sx - sd * 1.3, y - sd * 1.3, sd * 2.6, sd * 2.6);
  g.fill(C.sun); g.circle(sx, y, sd);
  g.fill(rgba(shade(C.sun, 0.35), 0.5)); g.arc(sx, y, sd, sd, PI * 0.95, PI * 1.55, CHORD);
}
const distant = (k = 0) => mix(C.sky, P(2), 0.32 + k);
function haze(g) { vgrad(g, 0, 380, FW, GY - 380, [[0, rgba(C.sky, 0)], [1, rgba(shade(C.sky, 0.2), 0.55)]]); }

// ---------- the street ----------
function street(g, t = 1, layer = null) {
  const G = (k) => (layer ? layer(k) : g);
  LAST = null;
  const sx = random(0.18, 0.82) * FW, sy = random(150, 260), sd = random(150, 210);
  LX = sx < FW / 2 ? 1 : -1; SUNX = sx;
  const sunT = easeOut(clamp01(t / 0.55));
  sky(G('sky'), sx, sy, sd, layer ? null : sunT);
  const back = { charleston: charlestonDistance, amsterdam: amsterdamDistance, lisbon: lisbonDistance, paris: parisDistance, havana: havanaDistance, jaipur: jaipurDistance }[CITY];
  if (back) { const d = G('back'); d.push(); if (!layer) d.translate(0, (1 - sunT) * 420); back(d, sx); haze(d); d.pop(); }
  const gen = { charleston: charlestonHouse, amsterdam: amsterdamHouse, lisbon: lisbonHouse, paris: parisBlock, havana: havanaHouse, jaipur: jaipurHouse }[CITY];
  const widths = { charleston: [190, 250], amsterdam: [120, 165], lisbon: [170, 230], paris: [330, 420], havana: [190, 260], jaipur: [220, 300] }[CITY];
  const ws = []; let tot = 0;
  while (tot < FW) { const w = random(...widths); ws.push(w); tot += w; }
  const k = FW / tot;
  let x = 0;
  for (let i = 0; i < ws.length; i++) {
    const w = ws[i] * k;
    const local = clamp01((t - 0.12 - i * (0.5 / ws.length)) / 0.42);
    const lift = local > 0 ? (1 - easeBack(local)) * (GY + 60) : FH * 2;
    if (layer) gen(layer('house' + i), x, w, i);
    else if (lift) { g.push(); g.translate(0, lift); gen(g, x, w, i); g.pop(); } else gen(g, x, w, i);
    x += w;
  }
  const front = { charleston: charlestonStreet, amsterdam: amsterdamStreet, lisbon: lisbonStreet, paris: parisStreet, havana: havanaStreet, jaipur: jaipurStreet }[CITY];
  if (front) {
    const local = clamp01((t - 0.7) / 0.3);
    const lift = local > 0 ? (1 - easeBack(local)) * 300 : FH * 2;
    const f = G('front'); f.push(); if (!layer) f.translate(0, lift); front(f, ws.map((w) => w * k)); f.pop();
  } else ground(g);
  return { sx, sy, sd, n: ws.length };
}

function ground(g) {
  if (CITY === 'amsterdam') {
    g.fill(P(0)); g.rect(0, GY + 22, FW, FH - GY);
    g.fill(shade(P(4), -0.15)); g.rect(0, GY, FW, 22);
    g.stroke(shade(P(0), 0.18)); g.strokeWeight(1.6);
    for (let y = GY + 34; y < FH; y += 9) for (let x = random(-40, 0); x < FW; x += random(30, 70)) g.line(x, y, x + random(10, 34), y);
    g.noStroke();
  } else if (CITY === 'lisbon') {
    g.fill(C.ground); g.rect(0, GY, FW, FH - GY);
    g.noFill(); g.stroke('#2B2B2B'); g.strokeWeight(7);
    for (let y = GY + 30; y < FH + 20; y += 44) { g.beginShape(); for (let x = -20; x <= FW + 20; x += 10) g.vertex(x, y + sin(x * 0.02) * 12); g.endShape(); }
    g.noStroke();
  } else {
    g.fill(C.ground); g.rect(0, GY, FW, FH - GY);
    g.fill(shade(C.ground, -0.12)); g.rect(0, GY, FW, 6);
    g.fill(shade(C.ground, -0.06)); for (let x = 0; x < FW; x += 52) g.rect(x, GY + 6, 1.4, FH - GY);
  }
}

// ---------- shared parts (older cities) ----------
function clipR(g, x, y, w, h, r = 0) { g.drawingContext.save(); g.drawingContext.beginPath(); g.drawingContext.roundRect(x, y, w, h, r); g.drawingContext.clip(); }
function unclip(g) { g.drawingContext.restore(); }
function sash(g, x, y, w, h, frame, glass, cols = 2, rows = 3, arch = false) {
  g.fill(frame); const r0 = arch ? w / 2 + 3 : 0, r1 = arch ? w / 2 : 0;
  g.rect(x - 3, y - 3, w + 6, h + 6, r0, r0, 0, 0);
  g.fill(glass); g.rect(x, y, w, h, r1, r1, 0, 0);
  g.stroke(frame); g.strokeWeight(max(1.2, w * 0.045));
  for (let c = 1; c < cols; c++) g.line(x + w * c / cols, y + (arch ? w / 2 : 0), x + w * c / cols, y + h);
  for (let r = 1; r < rows; r++) g.line(x, y + h * r / rows, x + w, y + h * r / rows);
  g.noStroke();
}
function shutters(g, x, y, w, h, col) {             // open louvered shutters beside a window
  const sw = w / 2;
  for (const sx of [x - sw - 4, x + w + 4]) {
    g.fill(col); g.rect(sx, y - 3, sw, h + 6);
    g.stroke(shade(col, 0.22)); g.strokeWeight(0.9);
    for (let yy = y + 3; yy < y + h; yy += 4.2) g.line(sx + 3, yy, sx + sw - 3, yy);
    g.noStroke();
  }
}
function railing(g, x, y, w, h, col, style = 'bars') {
  g.stroke(col); g.strokeWeight(2.2); g.line(x, y, x + w, y); g.line(x, y + h, x + w, y + h);
  g.strokeWeight(1.1);
  if (style === 'bars') for (let k = x + 4; k < x + w; k += 6) g.line(k, y, k, y + h);
  else for (let k = x; k < x + w - 1; k += 14) { g.noFill(); g.ellipse(k + 7, y + h * 0.3, 10, h * 0.5); g.ellipse(k + 7, y + h * 0.75, 10, h * 0.45); }
  g.noStroke();
}
function cornice(g, x, y, w, col, h = 14) {
  g.fill(shade(col, -0.18)); g.rect(x - 4, y + h, w + 8, 4);
  g.fill(col); g.rect(x - 6, y, w + 12, h);
  g.fill(shade(col, -0.1)); for (let k = x; k < x + w; k += 9) g.rect(k, y + h - 5, 4, 5);
}
function doorArch(g, cx, w, h, frame, leaf, fan = true) {
  const y = GY - h;
  g.fill(frame); g.rect(cx - w / 2 - 5, y - 5, w + 10, h + 5, w / 2 + 5, w / 2 + 5, 0, 0);
  g.fill(leaf); g.rect(cx - w / 2, y, w, h, w / 2, w / 2, 0, 0);
  if (fan) {
    g.fill(shade(C.sky, -0.05)); g.arc(cx, y + w / 2, w - 6, w - 6, PI, TWO_PI);
    g.stroke(frame); g.strokeWeight(1.2); for (let k = 1; k < 6; k++) { const a = PI + k * PI / 6; g.line(cx, y + w / 2, cx + cos(a) * w / 2, y + w / 2 + sin(a) * w / 2); }
    g.line(cx - w / 2, y + w / 2, cx + w / 2, y + w / 2); g.noStroke();
  }
  g.stroke(shade(leaf, 0.15)); g.strokeWeight(1); g.line(cx, y + w / 2, cx, GY); g.noStroke();
}


// ---------- 01 Charleston: Rainbow Row ----------
// Georgian row houses in lime stucco. Rusticated ground floors, 6-over-6 sash
// with Charleston-green shutters, iron balconies, earthquake bolts, parapets
// over a dentil cornice, tile roofs and chimneys behind.
let LAST = null;
function pickBody(list) { let b; for (let k = 0; k < 6; k++) { b = random(list); if (b !== LAST) break; } LAST = b; return b; }
const TRIM = '#F7F2E7', IRON = '#1F2421';

function charlestonWindow(g, cx, wy, ww, wh, trim, green, curtain, box) {
  const x = cx - ww / 2, sw = ww * 0.46;
  shutter(g, x - sw - 6, wy - 3, sw, wh + 6, green);
  shutter(g, x + ww + 6, wy - 3, sw, wh + 6, green);
  // flat arch with keystone
  ledge(g, x - 9, wy - 15, ww + 18, 11, trim, 5);
  g.fill(rgba(shade(trim, -0.3), 0.5)); for (let k = 1; k < 7; k++) { const vx = x - 9 + (ww + 18) * k / 7; g.rect(vx, wy - 15, 0.8, 11); }
  ledge(g, cx - 6, wy - 19, 12, 17, trim, 4);
  // frame, glass, sash bars, meeting rail
  drop(g, x - 4, wy - 4, ww + 8, wh + 8, 2);
  g.fill(trim); g.rect(x - 4, wy - 4, ww + 8, wh + 8);
  glass(g, x, wy, ww, wh, P(2), false, curtain);
  muntins(g, x, wy, ww, wh, trim, 3, 4, Math.max(1.3, ww * 0.035));
  g.fill(trim); g.rect(x, wy + wh / 2 - 1.8, ww, 3.6);
  g.fill(rgba(shade(trim, -0.35), 0.6)); g.rect(x, wy + wh / 2 + 1.8, ww, 0.9);
  // sill, and the weathering it leaves below
  ledge(g, x - 10, wy + wh + 4, ww + 20, 7, trim, 5);
  vgrad(g, x - 6, wy + wh + 11, ww + 12, 38, [[0, 'rgba(40,24,40,0.07)'], [1, 'rgba(40,24,40,0)']]);
  if (box) windowBox(g, x - 6, wy + wh - 2, ww + 12, shade(green, 0.05), P(3), random([P(0), '#F4F0E6', shade(P(0), -0.2)]));
}

function charlestonDoor(g, cx, w, h, trim, leaf, body, lantern) {
  const stone = mix(C.ground, '#ffffff', 0.25);
  for (let s = 2; s >= 0; s--) ledge(g, cx - w / 2 - 16 - s * 7, GY - (s + 1) * 8, w + 32 + s * 14, 8, shade(stone, -s * 0.04), 3);
  const dy = GY - 24, top = dy - h;
  // reveal and opening
  g.fill(shade(body, -0.25)); g.rect(cx - w / 2 - 3, top - 3, w + 6, h + 3);
  const fh = w * 0.42;
  glass(g, cx - w / 2, top, w, fh, P(2));
  g.stroke(trim); g.strokeWeight(1.3); g.noFill();
  for (let k = 1; k < 8; k++) { const a = PI + k * PI / 8; g.line(cx, top + fh, cx + cos(a) * w * 0.48, top + fh + sin(a) * fh); }
  g.arc(cx, top + fh, w * 0.32, fh * 0.6, PI, TWO_PI); g.noStroke();
  g.fill(trim); g.rect(cx - w / 2, top + fh, w, 4);
  // six-panel door
  const ly = top + fh + 4, lh = dy - ly;
  g.fill(leaf); g.rect(cx - w / 2, ly, w, lh);
  const pw = (w - 18) / 2, ph = (lh - 24) / 3;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    const px = cx - w / 2 + 6 + c * (pw + 6), py = ly + 6 + r * (ph + 6), hh = r === 0 ? ph * 0.7 : ph * 1.15;
    const yy = r === 0 ? py : ly + 6 + ph * 0.7 + 6 + (r - 1) * (ph * 1.15 + 6);
    g.fill(shade(leaf, -0.25)); g.rect(px, yy, pw, hh);
    g.fill(shade(leaf, 0.08)); g.rect(px + 2, yy + 2, pw - 4, hh - 4);
    g.fill(shade(leaf, 0.22)); g.rect(px + 2, yy + hh - 3, pw - 4, 1);
  }
  g.fill(mix(P(1), '#8a5a20', 0.45)); g.circle(cx + w * 0.3, ly + lh * 0.55, 5);
  g.fill('rgba(20,12,24,0.25)'); g.rect(LX > 0 ? cx - w / 2 : cx + w / 2 - 6, ly, 6, lh);
  // surround: pilasters, entablature, cornice
  ledge(g, cx - w / 2 - 17, top - 2, 12, h + 2, trim, 4);
  ledge(g, cx + w / 2 + 5, top - 2, 12, h + 2, trim, 4);
  ledge(g, cx - w / 2 - 22, top - 18, w + 44, 14, trim, 6);
  ledge(g, cx - w / 2 - 28, top - 25, w + 56, 7, trim, 7);
  if (lantern) charlestonLantern(g, cx + (w / 2 + 34) * (LX > 0 ? 1 : -1), top + h * 0.18);
}
function charlestonLantern(g, x, y) {
  g.push(); g.translate(LX * 9, 12); lanternShape(g, x, y, SH2); g.pop();
  lanternShape(g, x, y);
}
function lanternShape(g, x, y, ink) {
  const metal = ink || '#2A2622', glow = ink || mix(P(1), '#ffffff', 0.35);
  g.stroke(metal); g.strokeWeight(2); g.line(x - LX * 16, y - 12, x, y - 12); g.noStroke();
  g.fill(metal); g.triangle(x - 12, y - 6, x + 12, y - 6, x, y - 20); g.rect(x - 2, y - 26, 4, 7);
  g.fill(glow); g.rect(x - 9, y - 6, 18, 28);
  if (!ink) { g.fill('rgba(255,236,190,0.6)'); g.rect(x - 9, y - 6, 18, 28); g.fill(mix(P(1), '#ffffff', 0.7)); g.ellipse(x, y + 10, 5, 10); }
  g.fill(metal); g.rect(x - 11, y - 7, 22, 2.5); g.rect(x - 9, y + 22, 18, 3); g.rect(x - 0.8, y - 6, 1.6, 28);
  g.triangle(x - 6, y + 25, x + 6, y + 25, x, y + 33);
}

function charlestonHouse(g, x, w, i) {
  const body = pickBody(C.palette.slice(0, 4).map((p) => p[1])), green = P(4), trim = TRIM;
  const ups = random() < 0.55 ? 2 : 3, ufh = random(116, 128), gfh = random(150, 162);
  const top = GY - gfh - ups * ufh;
  const ent = 34, par = random(22, 30);
  const roof = random() < 0.55, chim = floor(random(0, 3));
  // behind: pitched tile roof and chimneys
  const tile = mix(shade(P(0), -0.42), C.ground, 0.15);
  if (roof) {
    const rh = random(46, 70), ry = top - ent - par + 6;
    g.fill(tile); g.quad(x + 6, ry, x + w - 6, ry, x + w - 34, ry - rh, x + 34, ry - rh);
    for (let yy = ry - rh + 7; yy < ry; yy += 7) { const k = (ry - yy) / rh * 28; g.fill(rgba(shade(tile, -0.35), 0.6)); g.rect(x + 6 + k, yy, w - 12 - 2 * k, 1.4); }
    g.fill(rgba(shade(tile, 0.25), 0.5)); g.rect(x + 34, ry - rh, w - 68, 3);
  }
  for (let c = 0; c < chim; c++) {
    const cx = x + (c === 0 ? random(18, w * 0.32) : random(w * 0.62, w - 46)), ch = random(70, 104), cy = top - ent - par - ch + 30;
    g.fill(shade(body, -0.06)); g.rect(cx, cy, 30, ch);
    g.fill(rgba(shade(body, -0.4), 0.25)); g.rect(LX > 0 ? cx + 22 : cx, cy, 8, ch);
    ledge(g, cx - 4, cy - 8, 38, 8, trim, 3);
    g.fill('#3A302C'); g.rect(cx + 5, cy - 16, 8, 8); g.rect(cx + 17, cy - 13, 8, 5);
  }
  // the front
  const wallTop = top - ent - par;
  g.fill(body); g.rect(x, wallTop, w, GY - wallTop);
  plaster(g, x, wallTop, w, GY - wallTop, body);
  // rusticated ground floor
  for (let yy = GY - gfh + 14; yy < GY - 6; yy += 15) {
    g.fill(rgba(shade(body, -0.35), 0.45)); g.rect(x, yy, w, 1.6);
    g.fill(rgba(shade(body, 0.4), 0.5)); g.rect(x, yy + 1.6, w, 1);
  }
  if (random() < 0.4) for (const qx of [x, x + w - 18]) for (let yy = top + 6; yy < GY - gfh - 10; yy += 30) {
    drop(g, qx, yy, 18, 13, 2); g.fill(shade(body, 0.16)); g.rect(qx, yy, 18, 13); g.fill(shade(body, 0.4)); g.rect(qx, yy, 18, 1);
  }
  // cornice: frieze, dentils, corona; then the parapet and its cap
  g.fill(shade(body, 0.1)); g.rect(x, top - 14, w, 14);
  for (let k = x + 4; k < x + w - 6; k += 9) { drop(g, k, top - 22, 5, 8, 2); g.fill(trim); g.rect(k, top - 22, 5, 8); }
  ledge(g, x - 3, top - 34, w + 6, 12, trim, 9);
  const pt = random(['flat', 'flat', 'pediment', 'balustrade', 'stepped']);
  const capY = wallTop;
  if (pt === 'pediment') {
    const pw = w * 0.5, ph = 34;
    g.fill(body); g.triangle(x + w / 2 - pw / 2, capY, x + w / 2 + pw / 2, capY, x + w / 2, capY - ph);
    g.fill(rgba(shade(body, 0.3), 0.5)); g.triangle(x + w / 2 - pw / 2 + 14, capY - 4, x + w / 2 + pw / 2 - 14, capY - 4, x + w / 2, capY - ph + 10);
    g.stroke(trim); g.strokeWeight(5); g.line(x + w / 2 - pw / 2 - 4, capY + 1, x + w / 2, capY - ph - 2); g.line(x + w / 2, capY - ph - 2, x + w / 2 + pw / 2 + 4, capY + 1); g.noStroke();
    g.fill(shade(body, -0.25)); g.circle(x + w / 2, capY - ph * 0.42, 12);
  } else if (pt === 'stepped') {
    g.fill(body); g.rect(x + w * 0.28, capY - 18, w * 0.44, 18);
    ledge(g, x + w * 0.28 - 3, capY - 24, w * 0.44 + 6, 6, trim, 4);
  }
  if (pt === 'balustrade') {
    const by = capY + 4, bh = par - 6;
    for (let k = x + 10; k < x + w - 14; k += 13) {
      drop(g, k, by, 8, bh, 2);
      g.fill(trim); g.rect(k + 1, by, 6, bh); g.ellipse(k + 4, by + bh * 0.62, 9, bh * 0.5);
      g.fill(rgba(shade(trim, -0.3), 0.5)); g.rect(k + (LX > 0 ? 5 : 1), by, 2, bh);
    }
  }
  ledge(g, x - 2, capY - 6, w + 4, 7, trim, 4);
  // upper floors
  const bays = w > 215 ? 3 : 2, bw = w / bays, ww = Math.min(bw * 0.4, 40), wh = ufh * 0.64;
  const bal = random() < 0.55;
  for (let f = 0; f < ups; f++) {
    const fy = top + f * ufh;
    if (f > 0) ledge(g, x, fy - 3, w, 6, shade(body, 0.22), 3);
    for (let b = 0; b < bays; b++) {
      const cx = x + bw * b + bw / 2;
      const wy = fy + ufh * 0.2, h = f === ups - 1 ? wh * (1 + 0.12 * (ups === 2)) : wh * (ups === 3 && f === 0 ? 0.86 : 1);
      charlestonWindow(g, cx, wy, ww, h, trim, green, random() < 0.45 ? random(0.3, 0.45) : 0, !bal && f === ups - 1 && random() < 0.4);
    }
    if (bal && f === ups - 1) balcony(g, x + 12, top + f * ufh + ufh * 0.2 + wh * 0.62, w - 24, wh * 0.4 + 6, IRON, trim);
    if (f === 0 && random() < 0.5) for (const ex of [x + 16, x + w - 16]) {   // earthquake bolts
      g.fill(SH2); g.circle(ex + LX * 2, fy - 8 + 2, 12); g.fill(IRON); g.circle(ex, fy - 8, 12); g.fill(shade(IRON, 0.3)); g.circle(ex - 1, fy - 9, 4);
    }
  }
  ledge(g, x, GY - gfh - 6, w, 9, trim, 5);           // belt course over the ground floor
  // ground floor: a house door, or arched openings
  const doorBay = bays === 3 ? (random() < 0.5 ? 0 : 2) : (LX > 0 ? 1 : 0);
  const arcade = random() < 0.4;
  for (let b = 0; b < bays; b++) {
    const cx = x + bw * b + bw / 2;
    if (b === doorBay) { charlestonDoor(g, cx, Math.min(46, bw * 0.46), gfh * 0.66, trim, green, body, random() < 0.6); continue; }
    if (arcade) {
      const aw = Math.min(bw * 0.58, 62), ah = gfh * 0.7, ay = GY - ah - 10;
      g.fill(trim); g.rect(cx - aw / 2 - 7, ay - 7, aw + 14, ah + 7, aw / 2 + 7, aw / 2 + 7, 0, 0);
      g.fill(rgba(shade(trim, -0.3), 0.45)); for (let k = 0; k <= 8; k++) { const a = PI + k * PI / 8; g.rect(cx + cos(a) * (aw / 2 + 3.5) - 0.5, ay + aw / 2 + sin(a) * (aw / 2 + 3.5) - 3, 1, 6); }
      glass(g, cx - aw / 2, ay, aw, ah * 0.72, P(2), true);
      muntins(g, cx - aw / 2, ay, aw, ah * 0.72, trim, 2, 3, 1.6, true);
      g.stroke(trim); g.strokeWeight(1.4); for (let k = 1; k < 6; k++) { const a = PI + k * PI / 6; g.line(cx, ay + aw / 2, cx + cos(a) * aw / 2, ay + aw / 2 + sin(a) * aw / 2); } g.noStroke();
      g.fill(shade(green, 0.05)); g.rect(cx - aw / 2, ay + ah * 0.72, aw, ah * 0.28);
      g.fill(shade(green, -0.25)); g.rect(cx - aw / 2 + 5, ay + ah * 0.72 + 5, aw - 10, ah * 0.28 - 10);
      ledge(g, cx - 7, ay - 12, 14, 16, trim, 4);
      ledge(g, cx - aw / 2 - 10, GY - 12, aw + 20, 12, mix(C.ground, '#ffffff', 0.2), 2);
    } else charlestonWindow(g, cx, GY - gfh + gfh * 0.2, ww, gfh * 0.55, trim, green, random() < 0.4 ? 0.35 : 0, false);
  }
}

function charlestonDistance(g, sx) {
  const far = distant(0), near = distant(0.1);
  // rooftops and live oaks over the street
  for (let k = 0; k < 9; k++) {
    const rx = random(-40, FW), rw = random(80, 150), ry = random(560, 640);
    g.fill(far); g.rect(rx, ry, rw, GY - ry); g.triangle(rx - 6, ry, rx + rw + 6, ry, rx + rw / 2, ry - random(22, 40));
  }
  for (let k = 0; k < 7; k++) {
    const tx = random(FW), ty = random(560, 660);
    for (let b = 0; b < 9; b++) { g.fill(b % 2 ? near : mix(near, P(3), 0.25)); g.ellipse(tx + random(-60, 60), ty + random(-20, 24), random(50, 90), random(34, 56)); }
  }
  // St. Michael's steeple, set away from the sun
  const st = LX > 0 ? random(0.6, 0.86) * FW : random(0.14, 0.4) * FW;
  const stone = mix(C.sky, P(2), 0.16), side = mix(C.sky, P(2), 0.34);
  const half = (y, w, h) => { g.fill(stone); g.rect(st - w / 2, y, w, h); g.fill(side); g.rect(LX > 0 ? st : st - w / 2, y, w / 2, h); };
  const op = (y, w, h, n) => { g.fill(far); for (let k = 0; k < n; k++) { const ox = st - w / 2 + (k + 0.5) * w / n; g.rect(ox - w / n * 0.2, y, w / n * 0.4, h, w / n * 0.2, w / n * 0.2, 0, 0); } };
  half(430, 84, GY - 430); op(470, 84, 70, 2);
  g.fill(stone); g.rect(st - 50, 420, 100, 12);
  half(352, 66, 70); g.fill(far); g.circle(st, 388, 34); g.fill(stone); g.circle(st, 388, 26);
  g.stroke(far); g.strokeWeight(2); g.line(st, 388, st, 378); g.line(st, 388, st + 7, 391); g.noStroke();
  g.fill(stone); g.rect(st - 40, 344, 80, 10);
  half(286, 54, 60); op(296, 54, 44, 3);
  g.fill(stone); g.rect(st - 33, 280, 66, 8);
  half(240, 40, 42); op(248, 40, 28, 3);
  g.fill(stone); g.rect(st - 25, 234, 50, 7);
  g.fill(stone); g.triangle(st - 18, 236, st + 18, 236, st, 120);
  g.fill(side); g.triangle(st, 236, LX > 0 ? st + 18 : st - 18, 236, st, 120);
  g.fill(far); g.circle(st, 116, 8); g.rect(st - 1, 90, 2, 24); g.triangle(st, 96, st + 16, 100, st, 104);
  ravenelBridge(g);
}

// in front: brick walk, granite curb, cobbles, palmettos and gas lamps
function palmetto(g, x, base, h, ink) {
  const trunk = ink || mix(C.ground, P(4), 0.35), dark = ink || shade(mix(C.ground, P(4), 0.35), -0.25);
  const lean = random(-14, 14), tx = x + lean, ty = base - h;
  g.fill(trunk); g.quad(x - 10, base, x + 10, base, tx + 8, ty, tx - 8, ty);
  if (!ink) {
    for (let yy = base - 8; yy > ty + h * 0.32; yy -= 7) { const k = (base - yy) / h; g.fill(rgba(hx(shade(trunk, -0.25)), 0.6)); g.rect(lerp(x, tx, k) - 8, yy, 16, 1.6); }
    g.stroke(dark); g.strokeWeight(1.6);
    for (let yy = ty + h * 0.32; yy > ty + 4; yy -= 6) { const k = (base - yy) / h, cx = lerp(x, tx, k); g.line(cx - 8, yy, cx + 2, yy - 7); g.line(cx + 8, yy, cx - 2, yy - 7); }
    g.noStroke();
  }
  // fronds all the way round; the back ones darker, the sunlit ones in moss
  const fronds = 22, order = [];
  for (let f = 0; f < fronds; f++) order.push([-PI - 0.95 + (PI + 1.9) * f / (fronds - 1) + random(-0.1, 0.1), random(46, 70), random(), random(40, 62)]);
  for (const pass of [0, 1]) for (const [a, L, z, BL] of order) {
    if ((z < 0.4) !== (pass === 0)) continue;
    const fx = tx + cos(a) * L, fy = ty + sin(a) * L * 0.75 + 6;
    const lit = cos(a) * -LX > 0.2;
    const col = ink || (pass === 0 ? shade(P(4), -0.05) : lit ? mix(P(3), P(4), 0.25) : mix(P(4), P(3), 0.4));
    g.stroke(ink || shade(P(4), -0.15)); g.strokeWeight(1.7); g.noFill(); g.line(tx, ty, fx, fy);
    g.stroke(col); g.strokeWeight(1.7);
    for (let b = 0; b < 13; b++) {
      const ba = a + (b / 12 - 0.5) * 1.5, bl = BL * (0.75 + 0.25 * Math.sin(Math.PI * b / 12));
      const ex = fx + cos(ba) * bl, ey = fy + sin(ba) * bl * 0.7 + bl * 0.42;
      g.bezier(fx, fy, fx + cos(ba) * bl * 0.55, fy + sin(ba) * bl * 0.45, ex, ey - bl * 0.3, ex, ey);
    }
    g.noStroke();
  }
}
function gasLamp(g, x, base, ink) {
  const m = ink || '#25231F';
  g.fill(m); g.rect(x - 6, base - 22, 12, 22); g.rect(x - 3, base - 150, 6, 130); g.rect(x - 7, base - 154, 14, 6);
  lanternShape(g, x, base - 178, ink);
}
function charlestonStreet(g, ws) {
  vgrad(g, 0, GY - 14, FW, 14, [[0, 'rgba(40,24,40,0)'], [1, 'rgba(40,24,40,0.16)']]);
  const brick = mix(shade(P(0), -0.38), C.ground, 0.35), mortar = mix(C.ground, '#ffffff', 0.25);
  g.fill(mortar); g.rect(0, GY, FW, 58);
  let yy = GY + 1, row = 0;
  for (const rh of [5, 6, 7, 8, 9, 10, 11]) {
    const bw = rh * 3.2;
    for (let xx = (row % 2) * -bw / 2; xx < FW; xx += bw) { g.fill(shade(brick, random(-0.08, 0.1))); g.rect(xx + 0.7, yy, bw - 1.4, rh - 1.2); }
    yy += rh; row++;
  }
  vgrad(g, 0, GY, FW, 20, [[0, 'rgba(40,24,40,0.18)'], [1, 'rgba(40,24,40,0)']]);
  const granite = mix(C.ground, '#ffffff', 0.4);
  g.fill(granite); g.rect(0, GY + 57, FW, 9); g.fill(shade(granite, 0.5)); g.rect(0, GY + 57, FW, 1.5);
  g.fill(shade(granite, -0.3)); g.rect(0, GY + 66, FW, 4);
  g.fill(shade(C.ground, -0.18)); g.rect(0, GY + 70, FW, FH - GY - 70);
  let cy = GY + 72; row = 0;
  for (const ch of [8, 10, 12, 14, 16, 18]) {
    const cw = ch * 1.5;
    for (let xx = (row % 2) * -cw / 2 + random(-4, 4); xx < FW; xx += cw) { g.fill(shade(C.ground, random(-0.1, 0.06))); g.rect(xx + 1, cy, cw - 2, ch - 2, ch * 0.4); g.fill(rgba(shade(C.ground, 0.4), 0.5)); g.rect(xx + 3, cy + 1, cw - 8, 1.5, 1); }
    cy += ch; row++;
  }
  // one or two palmettos and a lamp at house boundaries, each with its shadow on the wall
  const edges = []; let ex = 0; for (const w of ws) { ex += w; if (ex > 60 && ex < FW - 60) edges.push(ex); }
  const pal = [random(edges.length ? edges : [FW / 2])];
  if (random() < 0.6 && edges.length > 2) pal.push(random(edges.filter((e) => Math.abs(e - pal[0]) > 300).concat([pal[0]])));
  const lampX = random(edges.filter((e) => pal.every((p) => Math.abs(p - e) > 120)).concat([FW * 0.08]));
  const seeds = pal.map(() => [random(340, 400), random(100000)]);
  pal.forEach((px, k) => { if (k && px === pal[0]) return; const [h, s] = seeds[k];
    randomSeed(s); g.push(); g.translate(LX * 42, -14); palmetto(g, px, GY + 46, h, SH2); g.pop();
    randomSeed(s); palmetto(g, px, GY + 46, h); });
  g.push(); g.translate(LX * 30, -10); gasLamp(g, lampX, GY + 54, SH2); g.pop();
  gasLamp(g, lampX, GY + 54);
}

// ---------- textures drawn once and used as fills ----------
const PAT = {};
function rng(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function hashStr(t) { let h = 2166136261; for (let k = 0; k < t.length; k++) { h ^= t.charCodeAt(k); h = Math.imul(h, 16777619); } return h >>> 0; }
function tile(key, w, h, paint) {
  if (!PAT[key]) { const cv = document.createElement('canvas'); cv.width = w * 4; cv.height = h * 4; const c = cv.getContext('2d'); c.scale(4, 4); paint(c, rng(hashStr(key)), w, h); PAT[key] = cv; }
  return PAT[key];
}
function fillTile(g, cv, x, y, w, h, ox = 0, oy = 0) {
  const c = ctx(g), pat = c.createPattern(cv, 'repeat'); pat.setTransform(new DOMMatrix().scale(0.25));
  c.save(); c.translate(x + ox, y + oy); c.fillStyle = pat; c.fillRect(-ox, -oy, w, h); c.restore();
}
function brickTile(col) {
  return tile('brick' + hx(col), 52, 20, (c, r) => {
    c.fillStyle = rgba(mix(col, '#d8cfc0', 0.55), 1); c.fillRect(0, 0, 52, 20);
    for (let row = 0; row < 4; row++) for (let k = -1; k < 5; k++) {
      const bx = k * 13 + (row % 2) * 6.5, t = (r() - 0.5) * 0.22;
      c.fillStyle = rgba(shade(col, t), 1); c.fillRect(bx + 0.6, row * 5 + 0.6, 11.8, 3.9);
      c.fillStyle = rgba(shade(col, 0.25), 0.35); c.fillRect(bx + 0.6, row * 5 + 0.6, 11.8, 0.6);
    }
  });
}
// a mirrored, softened copy of everything above the waterline
function reflect(g, yw, alpha) {
  const c = ctx(g), m = c.getTransform(), Y = Math.round(m.f + yw * m.d), Hh = Math.min(g.height - Y, Y);
  if (Hh <= 0) return;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = alpha;
  c.filter = 'blur(' + (1.3 * m.d).toFixed(1) + 'px)';
  c.translate(0, 2 * Y); c.scale(1, -1);
  c.drawImage(REFLECT_SRC || g.elt, 0, Y - Hh, g.width, Hh, 0, Y - Hh, g.width, Hh);
  c.restore();
}
function tree(g, x, base, h, spread, leaf, bark, ink) {
  const ty = base - h;
  g.fill(ink || bark); g.quad(x - 8, base, x + 8, base, x + 4, ty + 90, x - 4, ty + 90);
  if (!ink) { g.fill(rgba(shade(bark, 0.3), 0.5)); g.rect(x - LX * 5 - 1, ty + 100, 2, h - 110); }
  g.stroke(ink || bark); g.noFill();
  for (let b = 0; b < 6; b++) { const a = -HALF_PI + random(-1.1, 1.1), L = random(60, spread * 0.8); g.strokeWeight(random(2.5, 5)); g.line(x, ty + 100 + random(-10, 40), x + cos(a) * L, ty + 70 + sin(a) * L * 0.6); }
  g.noStroke();
  // leaves in clumps: dark underside first, then mid, then the lit crowns
  const clumps = [];
  for (let k = 0; k < 36; k++) { const a = random(TWO_PI), d = Math.sqrt(random()) * spread; clumps.push([x + cos(a) * d, ty + 60 + sin(a) * d * 0.6, random(30, 48)]); }
  clumps.sort((p, q) => p[1] - q[1]);
  for (const pass of [0, 1, 2]) for (const [cx, cy, r] of clumps) {
    const n = pass === 0 ? 9 : 11;
    for (let k = 0; k < n; k++) {
      const lx = cx + random(-r, r) * 0.7, ly = cy + random(-r, r) * 0.5 - pass * r * 0.18, lr = random(7, 13);
      const lit = (lx - x) * -LX > -spread * 0.2 && pass === 2;
      g.fill(ink || (pass === 0 ? shade(leaf, -0.3) : pass === 1 ? leaf : lit ? mix(leaf, '#efe9c8', 0.32) : shade(leaf, 0.08)));
      g.ellipse(lx, ly, lr * 1.25, lr);
    }
  }
}

// ---------- 02 Amsterdam: canal houses on the Herengracht ----------
// Brick and painted fronts that lean a little, sandstone gables (step, neck,
// bell, spout, cornice), hoist beams, many-paned sash windows, raised stoops,
// gable stones. In front: the quay, its bollards, bikes, an elm and the canal.
function amsWindow(g, x, y, w, h, white, glassTint, brick) {
  if (brick) { g.fill(shade(brick, -0.2)); g.rect(x - 4, y - 10, w + 8, 9); g.fill(rgba(mix(brick, '#ddd', 0.5), 0.6)); for (let k = 0; k < 6; k++) g.rect(x - 4 + (w + 8) * k / 6, y - 10, 0.7, 9); }
  else ledge(g, x - 6, y - 10, w + 12, 7, white, 4);
  drop(g, x - 4, y - 4, w + 8, h + 8, 2);
  g.fill(white); g.rect(x - 4, y - 4, w + 8, h + 8);
  glass(g, x, y, w, h, glassTint, false, random() < 0.3 ? random(0.25, 0.4) : 0);
  const mr = y + h * 0.48;
  muntins(g, x, y, w, mr - y, white, 2, 3, 1.5);
  muntins(g, x, mr, w, y + h - mr, white, 2, 2, 1.5);
  g.fill(white); g.rect(x, mr - 1.6, w, 3.2);
  ledge(g, x - 6, y + h + 4, w + 12, 5, white, 4);
}
function amsterdamHouse(g, x, w, i) {
  const kind = random(['brick', 'brick', 'brick', 'dark', 'grey', 'white']);
  const white = P(4);
  const body = kind === 'brick' ? pickBody([P(1), shade(P(1), -0.18), mix(P(1), '#9a5a3a', 0.4)]) : kind === 'dark' ? P(2) : kind === 'grey' ? P(3) : mix(P(4), P(3), 0.15);
  const trim = kind === 'white' ? mix(P(3), P(4), 0.5) : white;
  const floors = floor(random(4, 6)), fh = random(82, 92), base = 30, top = GY - base - floors * fh;
  const lean = random(-0.55, 0.55);
  g.push(); g.translate(x + w / 2, GY); g.shearX(radians(lean)); g.translate(-(x + w / 2), -GY);
  // facade outline: wall plus gable
  const gt = random(['step', 'neck', 'bell', 'spout', 'cornice']);
  const gh = gt === 'cornice' ? 30 : random(96, 136), gw = w * 0.56, gx = x + (w - gw) / 2;
  const c = ctx(g), path = new Path2D();
  path.moveTo(x, GY); path.lineTo(x, top);
  if (gt === 'step') {
    const n = 4; let px = x;
    for (let s = 1; s <= n; s++) { const sw = w - (w - gw * 0.6) * s / n, nx = x + (w - sw) / 2, ny = top - gh * s / n; path.lineTo(px, ny); path.lineTo(nx, ny); px = nx; }
    for (let s = n; s >= 1; s--) { const sw = w - (w - gw * 0.6) * s / n, nx = x + (w + sw) / 2, ny = top - gh * s / n; path.lineTo(nx, ny); path.lineTo(nx, top - gh * (s - 1) / n); }
  } else if (gt === 'neck') {
    path.lineTo(gx, top); path.lineTo(gx, top - gh); path.lineTo(gx + gw, top - gh); path.lineTo(gx + gw, top);
  } else if (gt === 'bell') {
    path.bezierCurveTo(x, top - gh * 0.5, gx - 6, top - gh * 0.55, gx + 6, top - gh); path.lineTo(gx + gw - 6, top - gh);
    path.bezierCurveTo(x + w - gw * 0.22 + 6, top - gh * 0.55, x + w, top - gh * 0.5, x + w, top);
  } else if (gt === 'spout') path.lineTo(x + w / 2, top - gh * 0.95);
  else { path.lineTo(x, top - gh); path.lineTo(x + w, top - gh); }
  path.lineTo(x + w, top); path.lineTo(x + w, GY); path.closePath();
  c.fillStyle = hx(body); c.fill(path);
  c.save(); c.clip(path);
  if (kind === 'brick') fillTile(g, brickTile(body), x, top - gh - 10, w, GY - top + gh + 10, random(52), 0);
  plaster(g, x, top - gh - 10, w, GY - top + gh + 10, body, kind === 'brick' ? 0.5 : 1);
  c.restore();
  // sandstone trim on the gable
  const st = (px, py, pw, ph, d = 3) => ledge(g, px, py, pw, ph, trim, d);
  if (gt === 'step') { const n = 4; for (let s = 1; s <= n; s++) { const sw = w - (w - gw * 0.6) * s / n; st(x + (w - sw) / 2 - 3, top - gh * s / n - 4, 12, 5); st(x + (w + sw) / 2 - 9, top - gh * s / n - 4, 12, 5); } st(gx + gw * 0.2 - 4, top - gh - 4, gw * 0.6 + 8, 6); }
  if (gt === 'neck') {
    for (const sd of [-1, 1]) { const ex = sd < 0 ? gx : gx + gw; g.fill(SH2); g.arc(ex + LX * 3, top + 3, 52, 70, sd < 0 ? PI : PI * 1.5, sd < 0 ? PI * 1.5 : TWO_PI, PIE); g.fill(trim); g.arc(ex, top, 52, 70, sd < 0 ? PI : PI * 1.5, sd < 0 ? PI * 1.5 : TWO_PI, PIE); g.fill(body); g.arc(ex, top, 30, 42, sd < 0 ? PI : PI * 1.5, sd < 0 ? PI * 1.5 : TWO_PI, PIE); }
    g.fill(trim); g.triangle(gx - 6, top - gh, gx + gw + 6, top - gh, gx + gw / 2, top - gh - 28);
    g.fill(body); g.triangle(gx + 8, top - gh - 3, gx + gw - 8, top - gh - 3, gx + gw / 2, top - gh - 21);
    st(gx - 8, top - gh - 4, gw + 16, 6);
  }
  if (gt === 'bell') { g.noFill(); g.stroke(trim); g.strokeWeight(5); g.bezier(x + 2, top, x + 2, top - gh * 0.5, gx - 4, top - gh * 0.55, gx + 8, top - gh); g.bezier(gx + gw - 8, top - gh, x + w - gw * 0.22 + 4, top - gh * 0.55, x + w - 2, top - gh * 0.5, x + w - 2, top); g.noStroke(); st(gx, top - gh - 8, gw, 8); g.fill(trim); g.arc(x + w / 2, top - gh - 8, 26, 26, PI, TWO_PI); }
  if (gt === 'spout') { g.stroke(trim); g.strokeWeight(5); g.line(x - 2, top + 1, x + w / 2, top - gh * 0.95); g.line(x + w / 2, top - gh * 0.95, x + w + 2, top + 1); g.noStroke(); }
  if (gt === 'cornice') {
    st(x - 6, top - gh - 6, w + 12, 12, 7);
    for (let k = x; k < x + w - 4; k += 8) { g.fill(shade(trim, -0.12)); g.rect(k + 2, top - gh + 6, 4, 5); }
    g.fill(trim); g.beginShape(); g.vertex(x + w * 0.3, top - gh - 6); g.bezierVertex(x + w * 0.35, top - gh - 40, x + w * 0.65, top - gh - 40, x + w * 0.7, top - gh - 6); g.endShape(CLOSE);
    g.fill(shade(body, -0.1)); g.circle(x + w / 2, top - gh - 20, 14);
  }
  // hoist beam and hook, attic window
  const hy = gt === 'cornice' ? top - gh - 10 : top - gh * 0.62;
  if (gt !== 'cornice') {
    const aw = Math.min(26, gw * 0.4);
    amsWindow(g, x + w / 2 - aw / 2, top - gh * 0.42, aw, gh * 0.3, trim, P(0), kind === 'brick' ? body : null);
  }
  drop(g, x + w / 2 - 4, hy, 8, 20, 6); g.fill(P(2)); g.rect(x + w / 2 - 4, hy, 8, 20); g.fill(shade(P(2), 0.3)); g.rect(x + w / 2 - 4, hy, 8, 1.5);
  g.stroke(P(2)); g.strokeWeight(1.6); g.noFill(); g.line(x + w / 2, hy + 20, x + w / 2, hy + 30); g.arc(x + w / 2 + 3, hy + 32, 6, 6, 0, PI); g.noStroke();
  // floors, window sizes shrinking toward the top
  const bays = w > 148 ? 3 : 2, inner = w - 18, bw = inner / bays;
  for (let f = 0; f < floors; f++) {
    const fy = top + f * fh, scale = 0.82 + 0.18 * f / Math.max(1, floors - 1);
    for (let b = 0; b < bays; b++) {
      const ww = Math.min(bw * 0.68, 36), wx = x + 9 + bw * b + (bw - ww) / 2;
      if (f === floors - 1 && b === (LX > 0 ? bays - 1 : 0)) continue;
      const wh = fh * 0.7 * scale;
      amsWindow(g, wx, fy + fh - wh - fh * 0.12, ww, wh, trim, P(0), kind === 'brick' ? body : null);
    }
    if (f === 1 && random() < 0.35) { const gx2 = x + w / 2 - 15; drop(g, gx2, fy + 4, 30, 20, 3); g.fill(trim); g.rect(gx2, fy + 4, 30, 20); g.fill(C.sun); g.circle(gx2 + 15, fy + 16, 10); g.fill(P(0)); g.rect(gx2 + 3, fy + 18, 24, 3); }
  }
  // stoop: steps up to a raised door with a fanlight, iron rail
  const db = LX > 0 ? bays - 1 : 0, dw = Math.min(bw * 0.7, 36), dx = x + 9 + bw * db + (bw - dw) / 2, dh = fh * 0.86, dy = GY - base - dh + 6;
  ledge(g, x - 2, GY - base, w + 4, base, mix(P(3), '#ffffff', 0.15), 2);
  for (let b = 0; b < bays; b++) if (b !== db) { const bx = x + 9 + bw * b + bw * 0.25; g.fill(shade(P(2), 0.05)); g.rect(bx, GY - base + 8, bw * 0.5, 14); g.stroke(trim); g.strokeWeight(1.2); for (let k = 1; k < 4; k++) g.line(bx + bw * 0.5 * k / 4, GY - base + 8, bx + bw * 0.5 * k / 4, GY - base + 22); g.noStroke(); }
  ledge(g, dx - 7, dy - 10, dw + 14, 8, trim, 5);
  g.fill(trim); g.rect(dx - 5, dy - 2, dw + 10, dh + 2);
  glass(g, dx, dy, dw, dh * 0.26, P(0)); g.stroke(trim); g.strokeWeight(1.2); g.noFill();
  for (let k = 1; k < 6; k++) { const a = PI + k * PI / 6; g.line(dx + dw / 2, dy + dh * 0.26, dx + dw / 2 + cos(a) * dw * 0.45, dy + dh * 0.26 + sin(a) * dh * 0.22); } g.noStroke();
  const leaf = random([P(0), P(2), shade(P(0), -0.2)]);
  g.fill(leaf); g.rect(dx, dy + dh * 0.26 + 3, dw, dh * 0.74 - 3);
  g.fill(shade(leaf, 0.12)); g.rect(dx + 4, dy + dh * 0.3 + 3, dw - 8, dh * 0.3); g.rect(dx + 4, dy + dh * 0.66, dw - 8, dh * 0.28);
  g.fill(mix(C.sun, '#8a6a30', 0.4)); g.circle(dx + dw / 2, dy + dh * 0.62, 4);
  const sx0 = LX > 0 ? dx - 40 : dx + dw + 2;
  for (let s = 0; s < 4; s++) ledge(g, LX > 0 ? dx - 4 - s * 9 : dx + dw - 6 + s * 9 - 30, GY - base + 2 + s * (base - 2) / 4 - 6, 40, 7, mix(P(3), '#ffffff', 0.25), 2);
  g.stroke(P(2)); g.strokeWeight(1.8); g.line(sx0 + (LX > 0 ? 0 : 40), GY - 2, sx0 + (LX > 0 ? 34 : 6), GY - base - 18); g.noStroke();
  g.pop();
}

function amsterdamDistance(g, sx) {
  const far = mix(C.sky, P(3), 0.3), side = mix(C.sky, P(3), 0.48), near = mix(C.sky, P(3), 0.38);
  for (let k = 0; k < 12; k++) { const rx = random(-30, FW), rw = random(40, 80), ry = random(520, 620); g.fill(k % 2 ? far : near); g.rect(rx, ry, rw, GY - ry); g.triangle(rx, ry, rx + rw, ry, rx + rw / 2, ry - random(30, 50)); }
  // Westerkerk tower: brick shaft, stone stages, the crown on top
  const tx = LX > 0 ? random(0.6, 0.85) * FW : random(0.15, 0.4) * FW;
  const half = (y, w, h, col = far) => { g.fill(col); g.rect(tx - w / 2, y, w, h); g.fill(side); g.rect(LX > 0 ? tx : tx - w / 2, y, w / 2, h); };
  half(400, 72, GY - 400); g.fill(mix(C.sky, P(2), 0.4)); g.rect(tx - 6, 430, 12, 34, 6, 6, 0, 0);
  g.fill(mix(far, C.sky, 0.3)); g.rect(tx - 42, 392, 84, 10);
  half(320, 58, 72); g.fill(mix(C.sky, '#fff', 0.3)); g.circle(tx, 350, 26);
  g.fill(far); g.rect(tx - 34, 312, 68, 8);
  half(262, 44, 50); g.fill(mix(far, C.sky, 0.25)); g.rect(tx - 28, 256, 56, 7);
  half(216, 32, 40); g.rect(tx - 20, 210, 40, 6);
  g.fill(mix(P(0), C.sky, 0.45)); g.ellipse(tx, 196, 34, 30); g.rect(tx - 15, 196, 30, 12);
  g.fill(mix(C.sun, C.sky, 0.3)); g.rect(tx - 2, 150, 4, 34); g.circle(tx, 176, 10); g.triangle(tx, 140, tx - 5, 152, tx + 5, 152);
  gooyerMill(g);
}
function bike(g, x, y, col, flip, ink) {
  const r = 13, d = flip ? -1 : 1, rx = x, fx = x + 42 * d, m = ink || '#1F1E1C';
  g.noFill(); g.stroke(m); g.strokeWeight(2.2); g.circle(rx, y - r, r * 2); g.circle(fx, y - r, r * 2);
  if (!ink) { g.strokeWeight(0.5); for (let k = 0; k < 8; k++) { const a = k * PI / 8; g.line(rx - cos(a) * r, y - r - sin(a) * r, rx + cos(a) * r, y - r + sin(a) * r); g.line(fx - cos(a) * r, y - r - sin(a) * r, fx + cos(a) * r, y - r + sin(a) * r); } }
  const cr = x + 18 * d, seat = [x + 13 * d, y - 40], head = [x + 35 * d, y - 42];
  g.stroke(ink || col); g.strokeWeight(2.6);
  g.line(rx, y - r, cr, y - r); g.line(cr, y - r, seat[0], seat[1]); g.line(rx, y - r, seat[0], seat[1]);
  g.line(cr, y - r, head[0], head[1]); g.line(head[0], head[1], fx, y - r);
  g.stroke(m); g.strokeWeight(2); g.line(head[0], head[1], head[0] - 2 * d, head[1] - 8); g.line(head[0] - 2 * d, head[1] - 8, head[0] - 12 * d, head[1] - 6);
  g.strokeWeight(3.4); g.line(seat[0] - 6 * d, seat[1] - 2, seat[0] + 5 * d, seat[1] - 2);
  g.noStroke();
  if (!ink && random() < 0.5) { g.fill(shade(col, 0.2)); g.rect(fx - 12 + 4 * d, head[1] + 4, 20, 13); g.fill(rgba('#000', 0.15)); g.rect(fx - 12 + 4 * d, head[1] + 4, 20, 3); }
}
function amsterdamStreet(g, ws) {
  const qy = GY + 30, wy = qy + 10;
  // klinker street
  g.fill(mix(P(1), C.ground, 0.35)); g.rect(0, GY, FW, 30);
  g.fill(rgba(shade(P(1), 0.3), 0.35)); for (let yy = GY + 4; yy < qy; yy += 5) for (let xx = (yy % 10) * 0.6; xx < FW; xx += 11) g.rect(xx, yy, 9.5, 3.5);
  vgrad(g, 0, GY, FW, 14, [[0, 'rgba(40,24,40,0.22)'], [1, 'rgba(40,24,40,0)']]);
  const stone = mix(P(3), '#ffffff', 0.2); g.fill(stone); g.rect(0, qy, FW, 10); g.fill(shade(stone, 0.4)); g.rect(0, qy, FW, 1.5);
  // the elm, framing the shadow side
  const ex = LX > 0 ? FW - random(10, 60) : random(10, 60);
  g.push(); g.translate(LX * 40, -16); tree(g, ex, qy, 470, 200, P(0), P(2), SH2); g.pop();
  tree(g, ex, qy, 470, 200, mix(P(0), P(3), 0.2), shade(P(2), 0.1));
  // bollards and bikes
  for (let bx = 30; bx < FW; bx += 78) { if (Math.abs(bx - ex) < 30) continue; drop(g, bx - 4, qy - 26, 8, 26, 3); g.fill(shade(P(1), -0.25)); g.rect(bx - 4, qy - 26, 8, 26, 4, 4, 0, 0); g.stroke(white2()); g.strokeWeight(1); for (let k = 0; k < 3; k++) { const yy = qy - 20 + k * 6; g.line(bx - 2, yy, bx + 2, yy + 3); g.line(bx + 2, yy, bx - 2, yy + 3); } g.noStroke(); }
  const nb = floor(random(2, 4));
  for (let k = 0; k < nb; k++) { const bx = random(60, FW - 100), col = random([P(2), P(0), shade(P(1), -0.1), mix(P(3), '#fff', 0.2)]), fl = random() < 0.5; g.push(); g.translate(LX * 14, -4); bike(g, bx, qy, col, fl, SH2); g.pop(); bike(g, bx, qy, col, fl); }
  // canal: reflection, tint, ripples
  g.fill(P(0)); g.rect(0, wy, FW, FH - wy);
  reflect(g, wy, 0.55);
  vgrad(g, 0, wy, FW, FH - wy, [[0, rgba(P(0), 0.45)], [1, rgba(shade(P(0), -0.2), 0.75)]]);
  g.fill(rgba(shade(P(0), -0.35), 0.6)); g.rect(0, wy, FW, 3);
  for (let yy = wy + 8; yy < FH; yy += random(5, 9)) for (let xx = random(-40, 0); xx < FW; xx += random(26, 80)) { g.fill(random() < 0.6 ? rgba(mix(P(4), C.sky, 0.5), 0.28) : rgba(shade(P(0), -0.4), 0.4)); g.rect(xx, yy, random(8, 30), 1.4); }
}
function white2() { return P(4); }

// ---------- 03 Lisbon: Alfama ----------
// Azulejo-tiled and lime-washed fronts under telha roofs, stone (cantaria)
// window frames, French windows with their own iron balconies, geraniums and
// washing lines. In front: calçada waves, tram rails and the yellow tram.
function azulejoTile(kind) {
  return tile('azul' + kind + hx(P(0)), 20, 20, (c, r) => {
    const blue = rgba(P(0), 1), white = rgba(mix(P(1), '#ffffff', 0.3), 1);
    c.fillStyle = white; c.fillRect(0, 0, 20, 20);
    c.fillStyle = rgba(shade(P(1), -0.05), 1); c.fillRect(0, 0, 20, 0.5); c.fillRect(0, 0, 0.5, 20);
    c.fillStyle = blue;
    if (kind === 0) {           // quatrefoil and corner quarter-circles
      for (const [cx, cy] of [[0, 0], [20, 0], [0, 20], [20, 20]]) { c.beginPath(); c.arc(cx, cy, 5.5, 0, Math.PI * 2); c.fill(); }
      c.save(); c.translate(10, 10); for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(0, -4.6, 2.1, 4.1, 0, 0, Math.PI * 2); c.fill(); c.rotate(Math.PI / 2); } c.restore();
      c.fillStyle = white; c.beginPath(); c.arc(10, 10, 1.4, 0, Math.PI * 2); c.fill();
    } else if (kind === 1) {    // diagonal lattice with dots
      c.lineWidth = 1.6; c.strokeStyle = blue; c.beginPath(); c.moveTo(0, 10); c.lineTo(10, 0); c.lineTo(20, 10); c.lineTo(10, 20); c.closePath(); c.stroke();
      c.beginPath(); c.arc(10, 10, 2.6, 0, Math.PI * 2); c.fill();
      for (const [cx, cy] of [[0, 0], [20, 0], [0, 20], [20, 20]]) { c.beginPath(); c.arc(cx, cy, 2, 0, Math.PI * 2); c.fill(); }
    } else {                    // eight-point star
      c.save(); c.translate(10, 10);
      for (let k = 0; k < 2; k++) { c.fillRect(-4.5, -4.5, 9, 9); c.rotate(Math.PI / 4); }
      c.restore(); c.fillStyle = white; c.beginPath(); c.arc(10, 10, 2.4, 0, Math.PI * 2); c.fill();
      c.fillStyle = blue; for (const [cx, cy] of [[0, 10], [20, 10], [10, 0], [10, 20]]) { c.beginPath(); c.arc(cx, cy, 1.8, 0, Math.PI * 2); c.fill(); }
    }
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(1, 1, 7, 2);
  });
}
function washing(g, x0, x1, y) {
  g.stroke('rgba(40,30,30,0.6)'); g.strokeWeight(1); g.noFill();
  g.bezier(x0, y, x0 + (x1 - x0) * 0.3, y + 8, x0 + (x1 - x0) * 0.7, y + 8, x1, y); g.noStroke();
  for (let xx = x0 + 8; xx < x1 - 14;) {
    const k = (xx - x0) / (x1 - x0), yy = y + Math.sin(Math.PI * k) * 6, iw = random(10, 18), ih = random(14, 26);
    const col = random([P(0), P(1), P(3), P(4), mix(P(2), '#fff', 0.3), '#F6F3EE']);
    drop(g, xx, yy, iw, ih, 5, 1, SH2);
    g.fill(col); if (random() < 0.4) { g.rect(xx, yy, iw, ih * 0.4); g.rect(xx, yy, iw * 0.42, ih); g.rect(xx + iw * 0.58, yy, iw * 0.42, ih); } else g.rect(xx, yy, iw, ih, 1);
    g.fill(rgba(shade(col, -0.3), 0.35)); g.rect(xx + iw * 0.6, yy, iw * 0.4, ih * 0.9);
    g.fill('#E8E2D6'); g.rect(xx + 2, yy - 2, 2, 4); g.rect(xx + iw - 4, yy - 2, 2, 4);
    xx += iw + random(3, 9);
  }
}
function lisbonHouse(g, x, w, i) {
  const tiled = random() < 0.55, pat = floor(random(3));
  const stone = mix(P(1), '#ffffff', 0.15);
  const body = tiled ? P(1) : pickBody([P(2), mix(P(3), P(1), 0.5), mix(P(4), P(1), 0.45), mix(P(2), P(1), 0.5)]);
  const floors = floor(random(3, 5)), fh = random(106, 118), top = GY - floors * fh - 24;
  // telha roof behind the eave
  const rh = random(34, 56), roof = P(3);
  g.fill(shade(roof, -0.1)); g.quad(x - 6, top - 14, x + w + 6, top - 14, x + w - 20, top - 14 - rh, x + 20, top - 14 - rh);
  for (let yy = top - 14 - rh + 6; yy < top - 14; yy += 6) { const k = (top - 14 - yy) / rh * 26; for (let xx = x + 20 - k + 3; xx < x + w - 20 + k - 3; xx += 8) { g.fill(shade(roof, random(-0.12, 0.08))); g.arc(xx, yy + 6, 8, 10, PI, TWO_PI); } }
  if (random() < 0.5) { const cx = x + random(20, w - 50); g.fill(stone); g.rect(cx, top - 14 - rh - 12, 24, rh); g.fill(roof); g.rect(cx - 3, top - 14 - rh - 18, 30, 7, 3); }
  // the front
  g.fill(body); g.rect(x, top, w, GY - top);
  if (tiled) fillTile(g, azulejoTile(pat), x, top + 20, w, GY - top - 20, 0, 0);
  plaster(g, x, top, w, GY - top, body, tiled ? 0.6 : 1);
  // cantaria: corner pilasters, plinth, beira eave
  ledge(g, x, top, 9, GY - top, stone, 4); ledge(g, x + w - 9, top, 9, GY - top, stone, 4);
  ledge(g, x, GY - 26, w, 26, stone, 2);
  ledge(g, x - 4, top - 4, w + 8, 10, stone, 6);
  for (let row = 0; row < 3; row++) for (let xx = x - 6 + row * 4; xx < x + w + 4; xx += 9) { g.fill(shade(roof, -0.05 - row * 0.08)); g.arc(xx, top - 4 - row * 4, 9, 10, PI, TWO_PI); }
  const bays = w > 200 ? 3 : 2, bw = w / bays, ww = Math.min(bw * 0.44, 40);
  const frameCol = random([P(4), shade(P(4), -0.25), '#F4F1EA', shade(P(0), 0.1)]);
  for (let f = 0; f < floors; f++) {
    const fy = top + 22 + f * fh, last = f === floors - 1;
    for (let b = 0; b < bays; b++) {
      const cx = x + bw * b + bw / 2;
      if (last && b === 0) {                                // door
        const dh = fh * 0.82, dy = GY - 26 - dh + 6, dw = ww * 1.1;
        ledge(g, cx - dw / 2 - 9, dy - 9, dw + 18, dh + 9, stone, 4);
        g.fill(shade(frameCol, -0.1)); g.rect(cx - dw / 2, dy, dw, dh);
        for (let r = 0; r < 4; r++) { g.fill(shade(frameCol, 0.1)); g.rect(cx - dw / 2 + 5, dy + 6 + r * (dh - 12) / 4, dw / 2 - 8, (dh - 12) / 4 - 5); g.rect(cx + 3, dy + 6 + r * (dh - 12) / 4, dw / 2 - 8, (dh - 12) / 4 - 5); }
        glass(g, cx - dw / 2 + 4, dy + 4, dw - 8, dh * 0.16, P(4));
        g.fill('rgba(20,12,24,0.25)'); g.rect(LX > 0 ? cx - dw / 2 : cx + dw / 2 - 6, dy, 6, dh);
        continue;
      }
      const wy = fy + fh * 0.08, wh = last ? fh * 0.56 : fh * 0.74;
      ledge(g, cx - ww / 2 - 9, wy - 9, ww + 18, wh + 13, stone, 4);
      g.fill(frameCol); g.rect(cx - ww / 2, wy, ww, wh);
      glass(g, cx - ww / 2 + 3, wy + 3, ww / 2 - 4, wh - 6, P(4), false, random() < 0.4 ? 0.5 : 0);
      glass(g, cx + 1, wy + 3, ww / 2 - 4, wh - 6, P(4));
      muntins(g, cx - ww / 2 + 3, wy + 3, ww / 2 - 4, wh - 6, frameCol, 1, 4, 1.4);
      muntins(g, cx + 1, wy + 3, ww / 2 - 4, wh - 6, frameCol, 1, 4, 1.4);
      if (!last) {
        ledge(g, cx - ww / 2 - 14, wy + wh + 2, ww + 28, 6, stone, 7);
        g.push(); g.translate(LX * 6, 9); ironRail(g, cx - ww / 2 - 12, wy + wh * 0.66, ww + 24, wh * 0.34, 'rgba(46,28,52,0.18)', 0.8); g.pop();
        if (random() < 0.45) foliage(g, cx - ww / 2 - 10, wy + wh - 22, 22, 22, '#5E7A52', P(3), 10);
        ironRail(g, cx - ww / 2 - 12, wy + wh * 0.66, ww + 24, wh * 0.34, '#232323', 0.8);
      } else ledge(g, cx - ww / 2 - 11, wy + wh + 2, ww + 22, 6, stone, 4);
    }
    if (!last && f > 0 && random() < 0.4) washing(g, x + 14, x + w - 14, fy + fh * 0.84);
  }
}
function lisbonDistance(g, sx) {
  // the Alfama hill climbing to the castle walls
  const far = mix(C.sky, P(2), 0.25), roofc = mix(C.sky, P(3), 0.38), white = mix(C.sky, '#ffffff', 0.4);
  const hill = (xx) => 520 - Math.sin((xx / FW) * PI * 0.9 + (LX > 0 ? 0.6 : -0.3)) * 150;
  g.fill(far); g.beginShape(); g.vertex(0, GY); for (let xx = 0; xx <= FW; xx += 20) g.vertex(xx, hill(xx)); g.vertex(FW, GY); g.endShape(CLOSE);
  // castle walls along the crest
  const cx0 = LX > 0 ? FW * 0.55 : FW * 0.1, cw = FW * 0.35;
  g.fill(mix(C.sky, P(2), 0.42));
  for (let xx = cx0; xx < cx0 + cw; xx += 4) { const y = hill(xx) - 46; g.rect(xx, y, 4.5, 60); }
  for (let xx = cx0; xx < cx0 + cw; xx += 12) g.rect(xx, hill(xx) - 54, 7, 9);
  for (const tx of [cx0 + 10, cx0 + cw * 0.5, cx0 + cw - 20]) { const y = hill(tx) - 80; g.rect(tx - 14, y, 28, 80); for (let k = 0; k < 3; k++) g.rect(tx - 14 + k * 11, y - 8, 7, 9); }
  // houses stacked on the slope
  for (let k = 0; k < 70; k++) {
    const hx0 = random(-20, FW), base = hill(hx0) + random(30, 260), hw = random(22, 40), hh = random(20, 34);
    g.fill(random() < 0.6 ? white : mix(C.sky, P(2), 0.3)); g.rect(hx0, base - hh, hw, hh + 30);
    g.fill(roofc); g.quad(hx0 - 3, base - hh, hx0 + hw + 3, base - hh, hx0 + hw - 4, base - hh - 8, hx0 + 4, base - hh - 8);
    g.fill(mix(C.sky, P(0), 0.3)); g.rect(hx0 + hw * 0.3, base - hh + 7, 4, 6); g.rect(hx0 + hw * 0.65, base - hh + 7, 4, 6);
  }
  santaJusta(g);
}
function tram(g, x, y, ink) {
  const yel = ink || mix(P(2), '#F6C928', 0.55), cream = ink || '#F3EEDF', dark = ink || '#2B2A27', L = 300, H = 128;
  if (!ink) { g.stroke('#2B2A27'); g.strokeWeight(1.5); g.line(x + L * 0.55, y - H - 6, x + L * 0.2, 657); g.noStroke(); }
  g.fill(dark); g.rect(x + 6, y - 22, L - 12, 16, 3);
  g.fill(cream); g.rect(x, y - H, L, H * 0.42, 14, 14, 2, 2);
  g.fill(yel); g.rect(x, y - H * 0.6, L, H * 0.6 - 18, 2, 2, 8, 8);
  if (!ink) {
    g.fill(shade(yel, -0.2)); g.rect(x, y - H * 0.6, L, 3); g.rect(x, y - 24, L, 4);
    g.fill(shade(cream, -0.2)); g.rect(x + 10, y - H - 6, L - 20, 8, 4);
    const n = 7;
    for (let k = 0; k < n; k++) { const wx = x + 14 + k * (L - 28) / n; glass(g, wx + 2, y - H + 12, (L - 28) / n - 6, H * 0.36, P(4)); }
    g.fill(yel); g.rect(x + L * 0.42, y - H * 0.6, 34, H * 0.6 - 20); glass(g, x + L * 0.42 + 4, y - H * 0.6 + 6, 26, H * 0.4, P(4));
    g.fill(dark); g.rect(x + 18, y - H - 18, 34, 14, 2); g.fill(cream); g.textFont('Inter, sans-serif'); g.textSize(10); g.textAlign(CENTER, CENTER); g.text('28', x + 35, y - H - 11);
    g.fill(shade(yel, 0.3)); g.rect(x + 6, y - H * 0.52, L - 12, 2);
    g.fill(dark); for (const wx of [x + 50, x + L - 50]) { g.circle(wx, y - 6, 22); g.fill(shade(dark, 0.3)); g.circle(wx, y - 6, 8); g.fill(dark); }
  }
}
function lisbonStreet(g, ws) {
  const stone = mix(C.ground, '#ffffff', 0.25), basalt = '#2E2C2A';
  g.fill(stone); g.rect(0, GY, FW, FH - GY);
  vgrad(g, 0, GY, FW, 16, [[0, 'rgba(40,24,40,0.2)'], [1, 'rgba(40,24,40,0)']]);
  for (let yy = GY + 2; yy < FH; yy += 5) for (let xx = (yy % 10) * 0.5; xx < FW; xx += 6) { g.fill(rgba(shade(C.ground, -0.15), 0.35)); g.rect(xx, yy, 4.6, 0.8); }
  // calçada waves in black basalt
  for (let row = 0; row < 3; row++) {
    const y0 = GY + 22 + row * 40;
    for (let xx = -10; xx < FW + 10; xx += 4) {
      const y = y0 + Math.sin(xx * 0.025) * 9;
      for (let k = 0; k < 3; k++) { g.fill(shade(basalt, random(-0.05, 0.25))); g.rect(xx, y + k * 4, 3.4, 3.4, 0.8); }
    }
  }
  // rails, the overhead wire and the 28
  g.fill('#9A958C'); g.rect(0, FH - 34, FW, 3); g.rect(0, FH - 14, FW, 3);
  g.fill('rgba(255,255,255,0.5)'); g.rect(0, FH - 34, FW, 1); g.rect(0, FH - 14, FW, 1);
  g.stroke('#2B2A27'); g.strokeWeight(1.3); g.line(0, 662, FW, 652); g.noStroke();
  const tx = random(-60, FW - 260);
  g.push(); g.translate(LX * 18, -6); tram(g, tx, FH - 14, SH2); g.pop();
  tram(g, tx, FH - 14);
}

// ---------- 04 Paris: Boulevard Haussmann ----------
// Lutetian limestone in ashlar courses. Shops and entresol below, a balcony
// along the étage noble and the fifth floor, carved consoles, alternating
// pediments, persiennes, a zinc mansard with dormers and clay chimney pots.
// In front: a café terrace, a plane tree, a lamp; the Tower in the haze.
function ashlarTile(col) {
  return tile('ashlar' + hx(col), 64, 36, (c, r) => {
    c.fillStyle = rgba(col, 1); c.fillRect(0, 0, 64, 36);
    for (let row = 0; row < 2; row++) for (let k = -1; k < 3; k++) {
      const bx = k * 32 + row * 16, t = (r() - 0.5) * 0.06;
      c.fillStyle = rgba(shade(col, t), 1); c.fillRect(bx + 0.5, row * 18 + 0.5, 31, 17);
      c.fillStyle = rgba(shade(col, -0.22), 0.55); c.fillRect(bx, row * 18, 32, 0.9); c.fillRect(bx, row * 18, 0.7, 18);
      c.fillStyle = rgba(shade(col, 0.4), 0.4); c.fillRect(bx + 0.7, row * 18 + 0.9, 31, 0.6);
    }
  });
}
function parisWindow(g, cx, wy, ww, wh, stone, ped, persiennes, rail) {
  const x = cx - ww / 2, frame = '#F1ECE2';
  if (ped === 'tri') { drop(g, x - 12, wy - 30, ww + 24, 24, 5); g.fill(stone); g.triangle(x - 12, wy - 12, x + ww + 12, wy - 12, cx, wy - 34); g.fill(shade(stone, -0.12)); g.triangle(x - 2, wy - 15, x + ww + 2, wy - 15, cx, wy - 28); ledge(g, x - 14, wy - 14, ww + 28, 6, shade(stone, 0.1), 4); }
  else if (ped === 'seg') { drop(g, x - 12, wy - 26, ww + 24, 18, 5); g.fill(stone); g.arc(cx, wy - 12, ww + 24, 30, PI, TWO_PI, CHORD); g.fill(shade(stone, -0.1)); g.arc(cx, wy - 13, ww + 4, 18, PI, TWO_PI, CHORD); ledge(g, x - 14, wy - 14, ww + 28, 6, shade(stone, 0.1), 4); }
  else ledge(g, x - 9, wy - 12, ww + 18, 8, shade(stone, 0.12), 4);
  // moulded surround
  g.fill(shade(stone, 0.12)); g.rect(x - 7, wy - 4, ww + 14, wh + 4);
  g.fill(shade(stone, -0.1)); g.rect(x - 7, wy - 4, 1.2, wh + 4); g.rect(x + ww + 5.8, wy - 4, 1.2, wh + 4);
  if (persiennes) for (const sd of [-1, 1]) {           // folding iron shutters, folded back into the reveal
    const px = sd < 0 ? x - 6 : x + ww - 2, pw = 8;
    g.fill(P(1)); g.rect(px, wy, pw, wh); g.fill(shade(P(1), -0.3)); for (let yy = wy + 3; yy < wy + wh; yy += 3.5) g.rect(px, yy, pw, 1);
  }
  g.fill(frame); g.rect(x, wy, ww, wh);
  glass(g, x + 2.5, wy + 2.5, ww / 2 - 3.5, wh - 5, P(3), false, random() < 0.5 ? 0.55 : 0);
  glass(g, cx + 1, wy + 2.5, ww / 2 - 3.5, wh - 5, P(3), false, 0);
  muntins(g, x + 2.5, wy + 2.5, ww / 2 - 3.5, wh - 5, frame, 1, 4, 1.3);
  muntins(g, cx + 1, wy + 2.5, ww / 2 - 3.5, wh - 5, frame, 1, 4, 1.3);
  if (rail) { g.push(); g.translate(LX * 5, 8); ironRail(g, x - 2, wy + wh * 0.7, ww + 4, wh * 0.26, 'rgba(46,28,52,0.18)', 0.7); g.pop(); ironRail(g, x - 2, wy + wh * 0.7, ww + 4, wh * 0.26, P(2), 0.7); }
  ledge(g, x - 9, wy + wh, ww + 18, 5, shade(stone, 0.1), 4);
}
function parisBlock(g, x, w, i) {
  const stone = pickBody([P(0), mix(P(0), '#ffffff', 0.12), mix(P(0), P(3), 0.08)]), zinc = P(1), iron = P(2);
  const H = { shop: 118, ent: 62, noble: 104, third: 94, fourth: 90, fifth: 84 };
  let y = GY; const fy = {};
  for (const k of ['shop', 'ent', 'noble', 'third', 'fourth', 'fifth']) { y -= H[k]; fy[k] = y; }
  const top = y - 18;
  // mansard: zinc, standing seams, dormers, chimney stacks with clay pots
  const mh = 92;
  for (let k = 0; k < 2; k++) {
    const cx = x + (k ? random(w * 0.6, w - 60) : random(20, w * 0.3)), cw = random(40, 60), ch = random(120, 150);
    g.fill(shade(stone, -0.05)); g.rect(cx, top - ch, cw, ch);
    g.fill(rgba(shade(stone, -0.4), 0.25)); g.rect(LX > 0 ? cx + cw - 10 : cx, top - ch, 10, ch);
    ledge(g, cx - 4, top - ch - 6, cw + 8, 7, shade(stone, 0.1), 3);
    for (let p = 0; p < floor(cw / 11); p++) { const px = cx + 4 + p * 11; g.fill(mix(P(4), '#C9764A', 0.6)); g.rect(px, top - ch - 22, 7, 16, 2, 2, 0, 0); g.fill(rgba('#000', 0.18)); g.rect(px + 4, top - ch - 22, 3, 16); }
  }
  g.fill(shade(zinc, -0.08)); g.quad(x + 4, top, x + w - 4, top, x + w - 30, top - mh, x + 30, top - mh);
  g.fill(shade(zinc, 0.12)); g.quad(x + 30, top - mh, x + w - 30, top - mh, x + w - 60, top - mh - 22, x + 60, top - mh - 22);
  for (let k = x + 12; k < x + w - 12; k += 9) { const t = (k - x) / w; g.fill(rgba(shade(zinc, -0.35), 0.5)); g.quad(k, top, k + 1.2, top, k + 1.2 + (0.5 - t) * 52, top - mh, k + (0.5 - t) * 52, top - mh); }
  g.fill(rgba(shade(zinc, 0.45), 0.6)); g.rect(x + 30, top - mh - 1, w - 60, 2);
  const bays = Math.max(4, Math.round(w / 74)), bw = w / bays, ww = Math.min(bw * 0.44, 36);
  for (let b = 0; b < bays; b++) {
    const cx = x + bw * b + bw / 2; if (b === 0 || b === bays - 1) continue;
    const dy = top - 70, round = b % 2 === 0;
    drop(g, cx - 17, dy, 34, 56, 4);
    g.fill(stone); g.rect(cx - 17, dy, 34, 56, round ? 17 : 0, round ? 17 : 0, 0, 0);
    if (!round) { g.fill(stone); g.triangle(cx - 21, dy, cx + 21, dy, cx, dy - 16); }
    glass(g, cx - 10, dy + 8, 20, 40, P(3), round);
    muntins(g, cx - 10, dy + 8, 20, 40, '#F1ECE2', 2, 3, 1.2, round);
  }
  // the front, in ashlar
  g.fill(stone); g.rect(x, top, w, GY - top);
  fillTile(g, ashlarTile(stone), x, top, w, GY - top, random(64), (GY - top) % 36);
  plaster(g, x, top, w, GY - top, stone, 0.5);
  g.fill(rgba(shade(stone, -0.35), 0.45)); g.rect(x + w - 2, top, 2, GY - top);
  // cornice
  for (let k = x + 4; k < x + w - 8; k += 12) { drop(g, k, top + 10, 6, 9, 3); g.fill(shade(stone, 0.12)); g.rect(k, top + 10, 6, 9); }
  ledge(g, x - 6, top - 2, w + 12, 13, shade(stone, 0.15), 10);
  // floors
  const peds = ['tri', 'seg'];
  for (const [k, ped, pers, rail] of [['noble', 1, 1, 0], ['third', 0, 1, 1], ['fourth', 0, 0, 1], ['fifth', 0, 1, 0]]) {
    for (let b = 0; b < bays; b++) {
      const cx = x + bw * b + bw / 2, wh = H[k] * (k === 'noble' ? 0.72 : 0.68), wy = fy[k] + H[k] - wh - (k === 'noble' ? 14 : 12);
      parisWindow(g, cx, wy, ww, wh, stone, ped ? peds[b % 2] : 'flat', pers && random() < 0.6, rail);
    }
    if (k === 'noble' || k === 'fifth') {                   // continuous balcony on consoles
      const by = fy[k] + H[k] - 10;
      ledge(g, x - 4, by, w + 8, 8, shade(stone, 0.1), 8);
      for (let b = 0; b <= bays; b++) { const cx = x + bw * b - 5; if (cx < x || cx > x + w - 10) continue; drop(g, cx, by + 8, 10, 18, 4); g.fill(shade(stone, 0.05)); g.quad(cx, by + 8, cx + 10, by + 8, cx + 7, by + 26, cx + 3, by + 26); }
      const ry = by - H[k] * 0.3;
      g.push(); g.translate(LX * 8, 12); ironRail(g, x + 2, ry, w - 4, H[k] * 0.3, 'rgba(46,28,52,0.18)', 0.9); g.pop();
      ironRail(g, x + 2, ry, w - 4, H[k] * 0.3, iron, 0.9);
    }
  }
  // entresol: short windows over the shopfronts
  for (let b = 0; b < bays; b++) { const cx = x + bw * b + bw / 2; g.fill('#F1ECE2'); g.rect(cx - ww / 2, fy.ent + 14, ww, H.ent - 26); glass(g, cx - ww / 2 + 2.5, fy.ent + 16.5, ww - 5, H.ent - 31, P(3)); muntins(g, cx - ww / 2 + 2.5, fy.ent + 16.5, ww - 5, H.ent - 31, '#F1ECE2', 2, 2, 1.2); }
  ledge(g, x, fy.ent - 4, w, 8, shade(stone, 0.12), 5);
  ledge(g, x, fy.shop - 6, w, 10, shade(stone, 0.12), 6);
  // rusticated ground floor and shopfronts
  for (let yy = fy.shop + 18; yy < GY - 4; yy += 18) { g.fill(rgba(shade(stone, -0.4), 0.55)); g.rect(x, yy, w, 2.4); g.fill(rgba(shade(stone, 0.4), 0.6)); g.rect(x, yy + 2.4, w, 1); }
  const cafe = random() < 0.6;
  for (let b = 0; b < bays; b += 2) {
    const sx = x + bw * b + 10, sw = Math.min(bw * 2 - 20, x + w - sx - 10), sy = fy.shop + 26, sh = GY - sy;
    const front = cafe && b === 0 ? P(4) : random([shade(P(3), -0.3), P(2), mix(P(3), P(1), 0.5)]);
    g.fill(front); g.rect(sx - 6, sy - 8, sw + 12, sh + 8);
    glass(g, sx, sy + 18, sw, sh - 40, P(3));
    g.fill(front); g.rect(sx + sw / 2 - 1.5, sy + 18, 3, sh - 40);
    g.fill(shade(front, -0.25)); g.rect(sx, GY - 22, sw, 22);
    g.fill(mix(C.sun, '#ffffff', 0.2)); g.rect(sx + sw * 0.2, sy + 2, sw * 0.6, 2); g.rect(sx + sw * 0.3, sy + 7, sw * 0.4, 1.6);
    // awning
    const aw = cafe && b === 0 ? P(4) : random([P(4), shade(P(3), -0.1), P(2)]);
    const ay = sy + 14;
    g.fill(SH2); g.quad(sx - 8, ay, sx + sw + 8, ay, sx + sw + 18 + LX * 8, ay + 44, sx - 18 + LX * 8, ay + 44);
    for (let k = 0; k < 10; k++) { const a0 = k / 10, a1 = (k + 1) / 10; g.fill(k % 2 ? aw : mix(aw, '#F3EEE4', 0.75)); g.quad(lerp(sx - 8, sx + sw + 8, a0), ay, lerp(sx - 8, sx + sw + 8, a1), ay, lerp(sx - 18, sx + sw + 18, a1), ay + 34, lerp(sx - 18, sx + sw + 18, a0), ay + 34); }
    vgrad(g, sx - 18, ay, sw + 36, 34, [[0, 'rgba(0,0,0,0.12)'], [0.7, 'rgba(255,255,255,0.05)'], [1, 'rgba(0,0,0,0)']]);
    for (let k = 0; k < 10; k++) { g.fill(k % 2 ? aw : mix(aw, '#F3EEE4', 0.75)); g.arc(lerp(sx - 18, sx + sw + 18, (k + 0.5) / 10), ay + 34, (sw + 36) / 10, 12, 0, PI); }
  }
}
function parisDistance(g, sx) {
  const far = mix(C.sky, P(1), 0.3), side = mix(C.sky, P(1), 0.45);
  // the Tower, lattice and all, in the haze
  const tx = LX > 0 ? random(0.62, 0.82) * FW : random(0.18, 0.38) * FW;
  const leg = (s) => { g.beginShape(); g.vertex(tx + s * 230, GY); g.bezierVertex(tx + s * 120, 720, tx + s * 46, 440, tx + s * 22, 215); g.vertex(tx + s * 7, 70); g.vertex(tx, 60); g.vertex(tx, GY); g.endShape(CLOSE); };
  g.fill(far); leg(-1); g.fill(side); leg(1); g.fill(far); leg(-LX);
  const c = ctx(g); c.save(); c.beginPath(); c.moveTo(tx - 230, GY); c.bezierCurveTo(tx - 120, 720, tx - 46, 440, tx - 22, 215); c.lineTo(tx - 7, 70); c.lineTo(tx + 7, 70); c.lineTo(tx + 22, 215); c.bezierCurveTo(tx + 46, 440, tx + 120, 720, tx + 230, GY); c.closePath(); c.clip();
  g.stroke(mix(C.sky, P(1), 0.12)); g.strokeWeight(0.9);
  for (let d = -600; d < 600; d += 7) { g.line(tx + d, GY, tx + d + 300, GY - 900); g.line(tx + d, GY, tx + d - 300, GY - 900); }
  g.noStroke(); c.restore();
  g.fill(side); g.rect(tx - 96, 560, 192, 14); g.rect(tx - 34, 212, 68, 10); g.rect(tx - 10, 66, 20, 8); g.rect(tx - 2, 20, 4, 48);
  g.fill(far); g.rect(tx - 96, 574, 192, 3); g.rect(tx - 34, 222, 68, 3);
  // zinc rooftops and chimneys
  for (let k = 0; k < 10; k++) { const rx = random(-30, FW), rw = random(120, 220), ry = random(330, 420); g.fill(mix(C.sky, P(1), 0.22)); g.quad(rx, ry + 40, rx + rw, ry + 40, rx + rw - 20, ry, rx + 20, ry); g.rect(rx, ry + 40, rw, GY - ry); g.rect(rx + random(20, rw - 30), ry - 20, 16, 22); }
  sacreCoeur(g);
}
function bistroSet(g, x, y, ink) {
  const m = ink || P(2), top = ink || '#EDE7DA', cane = ink || mix(P(4), '#C69B5E', 0.75);
  g.fill(m); g.rect(x - 1.5, y - 38, 3, 36); g.triangle(x - 10, y, x + 10, y, x, y - 8);
  g.fill(top); g.ellipse(x, y - 40, 34, 7); if (!ink) { g.fill(shade(top, -0.2)); g.rect(x - 17, y - 40, 34, 2); }
  for (const s of [-1, 1]) {
    const cx = x + s * 26;
    g.stroke(ink || shade(cane, -0.2)); g.strokeWeight(2); g.noFill();
    g.line(cx - 8, y, cx - 7, y - 22); g.line(cx + 8, y, cx + 7, y - 22);
    g.line(cx + s * 8, y - 22, cx + s * 10, y - 46);
    g.noStroke(); g.fill(cane); g.rect(cx - 10, y - 25, 20, 4, 2);
    g.fill(ink || mix(P(4), '#ffffff', 0.4)); g.rect(cx + s * 7 - 2, y - 46, 5, 22, 2);
    if (!ink) { g.fill(P(4)); for (let k = 0; k < 5; k++) g.rect(cx + s * 7 - 2, y - 44 + k * 4.4, 5, 2); }
  }
}
function parisStreet(g, ws) {
  const pave = mix(C.ground, '#ffffff', 0.12);
  g.fill(pave); g.rect(0, GY, FW, 64);
  g.fill(rgba(shade(C.ground, -0.15), 0.4)); for (let xx = 0; xx < FW; xx += 34) g.rect(xx, GY, 1, 64);
  vgrad(g, 0, GY, FW, 16, [[0, 'rgba(40,24,40,0.2)'], [1, 'rgba(40,24,40,0)']]);
  const granite = mix(C.ground, '#ffffff', 0.35); g.fill(granite); g.rect(0, GY + 62, FW, 8); g.fill(shade(granite, 0.5)); g.rect(0, GY + 62, FW, 1.4);
  g.fill(shade(P(3), -0.1)); g.rect(0, GY + 70, FW, FH - GY - 70);
  g.fill(rgba(shade(P(3), 0.25), 0.4)); for (let yy = GY + 76; yy < FH; yy += 6) for (let xx = (yy % 12) * 0.8; xx < FW; xx += 9) g.rect(xx + random(-2, 2), yy, 6, 1.2);
  // café terrace in front of the first shop
  const tx = random(80, 260);
  for (let k = 0; k < 3; k++) { const bx = tx + k * 92; g.push(); g.translate(LX * 12, -5); bistroSet(g, bx, GY + 52, SH2); g.pop(); bistroSet(g, bx, GY + 52); }
  // a plane tree and a lamp
  const ex = LX > 0 ? FW - random(20, 70) : random(20, 70);
  g.push(); g.translate(LX * 40, -16); tree(g, ex, GY + 60, 460, 190, P(3), P(2), SH2); g.pop();
  tree(g, ex, GY + 60, 460, 190, mix(P(3), '#7E9A6A', 0.55), mix(P(0), P(3), 0.5));
  const lx = tx + 330;
  const lamp = (ink) => { const m = ink || P(2); g.fill(m); g.rect(lx - 7, GY + 40, 14, 22); g.rect(lx - 3, GY - 170, 6, 212); g.rect(lx - 14, GY - 176, 28, 4); g.fill(ink || mix(C.sun, '#ffffff', 0.4)); g.quad(lx - 12, GY - 210, lx + 12, GY - 210, lx + 8, GY - 176, lx - 8, GY - 176); g.fill(m); g.triangle(lx - 16, GY - 210, lx + 16, GY - 210, lx, GY - 228); g.rect(lx - 1, GY - 236, 2, 8); };
  g.push(); g.translate(LX * 28, -10); lamp(SH2); g.pop(); lamp();
}

// ---------- 05 Havana: Habana Vieja ----------
// Arcaded ground floors on Tuscan columns, tall louvered doors under stained
// glass mediopuntos, iron balconies, sun-faded paint that has peeled back to
// older colours and brick. Bougainvillea over the rails. In front: a 1950s car
// and a royal palm; the Capitolio's dome in the haze.
function peel(g, x, y, w, h, under, n) {
  for (let k = 0; k < n; k++) {
    const px = x + random(w), py = y + random(h), r = random(10, 34);
    g.beginShape(); const pts = floor(random(6, 10));
    for (let p = 0; p < pts; p++) { const a = p / pts * TWO_PI, rr = r * random(0.55, 1.1); g.vertex(px + cos(a) * rr, py + sin(a) * rr * 0.7); }
    g.fill(rgba(shade(under, -0.25), 0.5)); g.endShape(CLOSE);
    g.push(); g.translate(-0.8, -0.8); g.fill(under); g.beginShape(); for (let p = 0; p < pts; p++) { const a = p / pts * TWO_PI, rr = r * 0.82; g.vertex(px + cos(a) * rr, py + sin(a) * rr * 0.62); } g.endShape(CLOSE); g.pop();
  }
}
function bougainvillea(g, x, y, w, drop0) {
  for (let k = 0; k < 46; k++) {
    const bx = x + random(w), by = y + Math.pow(random(), 1.6) * drop0 * (0.5 + 0.5 * Math.sin(Math.PI * (bx - x) / w));
    g.fill(random() < 0.35 ? mix(P(0), '#3C6E3A', 0.7) : random() < 0.5 ? P(3) : shade(P(3), -0.15));
    g.circle(bx, by, random(4, 9));
    if (random() < 0.3) { g.fill(rgba(mix(P(3), '#fff', 0.5), 0.8)); g.circle(bx - 1, by - 1, 2.5); }
  }
}
function havanaDoor(g, cx, wy, ww, wh, white, wood) {
  const x = cx - ww / 2, fanH = ww / 2;
  ledge(g, x - 9, wy - 9, ww + 18, wh + 9, white, 4);
  g.fill(white); g.arc(cx, wy + fanH, ww + 18, ww + 18, PI, TWO_PI);
  g.fill(shade(wood, -0.35)); g.rect(x, wy, ww, wh, ww / 2, ww / 2, 0, 0);
  const fan = [P(2), P(0), P(3), P(1), P(2), P(0)];
  for (let s = 0; s < 6; s++) { g.fill(fan[s]); g.arc(cx, wy + fanH, ww - 6, ww - 6, PI + s * PI / 6, PI + (s + 1) * PI / 6, PIE); }
  g.stroke(white); g.strokeWeight(1.4); for (let s = 0; s <= 6; s++) { const a = PI + s * PI / 6; g.line(cx, wy + fanH, cx + cos(a) * (ww / 2 - 3), wy + fanH + sin(a) * (ww / 2 - 3)); }
  g.noFill(); g.arc(cx, wy + fanH, ww * 0.35, ww * 0.35, PI, TWO_PI); g.noStroke();
  g.fill(white); g.rect(x, wy + fanH - 1, ww, 4);
  // louvered leaves, one standing ajar
  const ly = wy + fanH + 3, lh = wh - fanH - 3;
  for (const s of [0, 1]) {
    const lx = x + s * ww / 2, lw = ww / 2;
    g.fill(wood); g.rect(lx + 1, ly, lw - 2, lh);
    for (let yy = ly + 4; yy < ly + lh - 4; yy += 4.2) { g.fill(shade(wood, -0.28)); g.rect(lx + 4, yy, lw - 8, 1.5); g.fill(shade(wood, 0.22)); g.rect(lx + 4, yy + 1.5, lw - 8, 0.8); }
    g.fill(shade(wood, -0.05)); g.rect(lx + 4, ly + lh * 0.48, lw - 8, 4);
  }
  g.fill('rgba(20,12,24,0.28)'); g.rect(LX > 0 ? x : x + ww - 5, ly, 5, lh);
}
function havanaHouse(g, x, w, i) {
  const body = pickBody([P(0), P(1), P(2), P(3), mix(P(0), P(4), 0.4)]), white = P(4);
  const under = random([P(4), mix(P(2), P(4), 0.4), P(0), mix(P(1), P(4), 0.3)]);
  const floors = random() < 0.6 ? 2 : 3, fh = random(132, 148), arc = 168, top = GY - arc - floors * fh - 14;
  // parapet: balustrade or crest, then cornice
  const par = 34;
  g.fill(body); g.rect(x, top - par, w, GY - top + par);
  plaster(g, x, top - par, w, GY - top + par, body, 1.3);
  peel(g, x + 10, top, w - 20, GY - top - arc - 20, under, floor(random(3, 7)));
  if (random() < 0.6) { const bx = x + random(20, w - 60), by = top + random(30, floors * fh - 60); g.fill(rgba(mix(P(1), '#8a4a34', 0.5), 0.9)); for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) g.rect(bx + k * 11 + (r % 2) * 5, by + r * 6, 9.5, 4.6); }
  const bal = random() < 0.5;
  if (bal) { for (let k = x + 12; k < x + w - 14; k += 14) { drop(g, k, top - par + 6, 8, par - 10, 2); g.fill(white); g.rect(k + 1, top - par + 6, 6, par - 10); g.ellipse(k + 4, top - par / 2 + 2, 10, 14); } }
  else { g.fill(body); g.rect(x + w * 0.3, top - par - 26, w * 0.4, 26, 12, 12, 0, 0); g.fill(white); g.circle(x + w / 2, top - par - 10, 14); g.fill(body); g.circle(x + w / 2, top - par - 10, 8); }
  ledge(g, x - 3, top - par - 4, w + 6, 8, white, 4);
  ledge(g, x - 5, top - 10, w + 10, 14, white, 9);
  for (let k = x + 2; k < x + w - 4; k += 10) { drop(g, k, top + 4, 5, 7, 2); g.fill(white); g.rect(k, top + 4, 5, 7); }
  // upper floors: tall doors, iron balconies, bougainvillea
  const bays = w > 220 ? 3 : 2, bw = w / bays, ww = Math.min(bw * 0.5, 52);
  for (let f = 0; f < floors; f++) {
    const fy = top + 16 + f * fh, wy = fy + fh * 0.18, wh = fh * 0.74;
    if (f > 0) ledge(g, x, fy - 6, w, 7, white, 4);
    for (let b = 0; b < bays; b++) havanaDoor(g, x + bw * b + bw / 2, wy, ww, wh, white, random([P(0), shade(P(0), -0.25), mix(P(0), '#2E6E8E', 0.5), P(2)]));
    const ry = wy + wh * 0.62, rh = wh * 0.38;
    ledge(g, x + 6, ry + rh, w - 12, 7, white, 8);
    for (const bx of [x + 14, x + w / 2 - 5, x + w - 24]) { drop(g, bx, ry + rh + 7, 10, 16, 4); g.fill(shade(white, -0.05)); g.quad(bx, ry + rh + 7, bx + 10, ry + rh + 7, bx + 7, ry + rh + 23, bx + 3, ry + rh + 23); }
    g.push(); g.translate(LX * 8, 12); ironRail(g, x + 12, ry, w - 24, rh, 'rgba(46,28,52,0.18)', 0.9); g.pop();
    ironRail(g, x + 12, ry, w - 24, rh, '#262626', 0.9);
    if (random() < 0.4) bougainvillea(g, x + random(10, w * 0.4), ry - 6, w * 0.45, 70);
  }
  // portal: columns and arches; deep shade behind; doors at the back
  const py = GY - arc;
  ledge(g, x, py - 10, w, 12, white, 7);
  const n = Math.max(2, Math.round(w / 92)), aw = w / n;
  for (let k = 0; k < n; k++) {
    const ax = x + k * aw, inner = aw - 22, cx = ax + aw / 2;
    g.fill(shade(body, -0.55)); g.rect(ax + 11, py + 18, inner, arc - 18, inner / 2, inner / 2, 0, 0);
    vgrad(g, ax + 11, py + 18, inner, arc - 18, [[0, 'rgba(10,6,12,0.35)'], [1, 'rgba(10,6,12,0)']]);
    g.fill(shade(body, -0.3)); g.rect(cx - inner * 0.22, GY - arc * 0.62, inner * 0.44, arc * 0.62, inner * 0.22, inner * 0.22, 0, 0);
    g.noFill(); g.stroke(white); g.strokeWeight(5); g.arc(cx, py + 18 + inner / 2, inner + 4, inner + 4, PI, TWO_PI); g.noStroke();
  }
  for (let k = 0; k <= n; k++) {                         // Tuscan columns
    const cx = x + k * aw; const c0 = Math.max(x, Math.min(x + w - 18, cx - 9));
    drop(g, c0, py, 18, arc, 4);
    g.fill(white); g.rect(c0, py, 18, arc);
    g.fill(shade(white, -0.12)); g.rect(LX > 0 ? c0 + 12 : c0, py, 6, arc);
    ledge(g, c0 - 4, py, 26, 8, white, 3); ledge(g, c0 - 4, GY - 10, 26, 10, white, 2);
  }
}
function havanaDistance(g, sx) {
  const far = mix(C.sky, P(4), 0.25), side = mix(C.sky, P(0), 0.25);
  const cx = LX > 0 ? random(0.62, 0.82) * FW : random(0.18, 0.38) * FW;
  g.fill(far); g.rect(cx - 220, 470, 440, GY - 470);
  for (let k = -5; k <= 5; k++) { g.fill(side); g.rect(cx + k * 38 - 4, 480, 8, 80); }
  g.fill(far); g.rect(cx - 90, 400, 180, 80); g.triangle(cx - 110, 400, cx + 110, 400, cx, 360);
  g.fill(far); g.rect(cx - 64, 270, 128, 100);
  for (let k = -3; k <= 3; k++) { g.fill(side); g.rect(cx + k * 17 - 3, 285, 6, 70); }
  g.fill(far); g.arc(cx, 272, 128, 170, PI, TWO_PI);
  g.fill(side); g.arc(cx, 272, 128, 170, LX > 0 ? PI * 1.5 : PI, LX > 0 ? TWO_PI : PI * 1.5);
  g.stroke(mix(C.sky, P(4), 0.1)); g.strokeWeight(1.2); for (let k = -3; k <= 3; k++) { g.noFill(); g.arc(cx, 272, k * 36, 170, PI, TWO_PI); } g.noStroke();
  g.fill(far); g.rect(cx - 14, 168, 28, 26); g.arc(cx, 170, 28, 28, PI, TWO_PI); g.rect(cx - 2, 140, 4, 22);
  for (let k = 0; k < 8; k++) { const rx = random(-40, FW), rw = random(120, 200), ry = random(560, 640); g.fill(mix(C.sky, P(4), 0.18)); g.rect(rx, ry, rw, GY - ry); }
  morroLighthouse(g);
}
function royalPalm(g, x, base, h, ink) {
  const ty = base - h, trunk = ink || mix('#BDB8AE', C.ground, 0.4);
  g.fill(trunk); g.beginShape(); g.vertex(x - 11, base); g.bezierVertex(x - 15, base - h * 0.4, x - 6, base - h * 0.7, x - 8, ty + 50); g.vertex(x + 8, ty + 50); g.bezierVertex(x + 6, base - h * 0.7, x + 15, base - h * 0.4, x + 11, base); g.endShape(CLOSE);
  if (!ink) { for (let yy = base - 10; yy > ty + 60; yy -= 12) { g.fill(rgba(shade(trunk, -0.25), 0.4)); g.rect(x - 12, yy, 24, 1.2); } g.fill(rgba('#ffffff', 0.18)); g.rect(x - LX * 6 - 1.5, ty + 60, 3, h - 70); }
  g.fill(ink || mix(P(0), '#6E9A5A', 0.6)); g.rect(x - 8, ty, 16, 56, 6);
  for (let f = 0; f < 13; f++) {
    const a = -PI - 0.5 + (PI + 1) * f / 12 + random(-0.08, 0.08), L = random(90, 130);
    const ex = x + cos(a) * L, ey = ty + sin(a) * L * 0.55 + L * 0.35;
    const lit = cos(a) * -LX > 0.2;
    g.stroke(ink || (lit ? mix('#6E9A5A', '#d8e0a0', 0.25) : shade('#4E7A46', -0.1))); g.strokeWeight(2); g.noFill();
    g.bezier(x, ty, x + cos(a) * L * 0.4, ty + sin(a) * L * 0.6, ex - cos(a) * 10, ey - 30, ex, ey);
    g.strokeWeight(1.3);
    for (let t = 0.2; t < 1; t += 0.07) {
      const px = bezierPoint(x, x + cos(a) * L * 0.4, ex - cos(a) * 10, ex, t), py = bezierPoint(ty, ty + sin(a) * L * 0.6, ey - 30, ey, t), ll = 22 * (1 - t * 0.5);
      g.line(px, py, px + cos(a + 0.9) * ll * 0.5, py + ll * 0.8); g.line(px, py, px + cos(a - 0.9) * ll * 0.5, py + ll * 0.8);
    }
    g.noStroke();
  }
}
function classicCar(g, x, y, ink) {
  const c1 = ink || random([P(0), P(3), P(1), mix(P(2), P(1), 0.3)]), c2 = ink || P(4), chrome = ink || '#E6E3DC', dark = ink || '#232220';
  const L = 270;
  g.fill(c1); g.beginShape(); g.vertex(x + 6, y - 22); g.bezierVertex(x, y - 40, x + 4, y - 54, x + 24, y - 56); g.vertex(x + 78, y - 58); g.bezierVertex(x + 96, y - 92, x + 112, y - 98, x + 150, y - 98); g.bezierVertex(x + 190, y - 98, x + 200, y - 80, x + 208, y - 60); g.vertex(x + 250, y - 60); g.bezierVertex(x + 266, y - 60, x + L, y - 46, x + L - 4, y - 22); g.endShape(CLOSE);
  if (!ink) {
    g.fill(c2); g.beginShape(); g.vertex(x + 86, y - 66); g.bezierVertex(x + 100, y - 94, x + 114, y - 98, x + 150, y - 98); g.bezierVertex(x + 188, y - 98, x + 198, y - 84, x + 204, y - 66); g.endShape(CLOSE);
    glass(g, x + 102, y - 90, 44, 24, P(0)); glass(g, x + 152, y - 90, 40, 24, P(0));
    g.fill(c2); g.rect(x + 146, y - 92, 6, 28);
    g.fill(chrome); g.rect(x + 20, y - 46, 232, 3, 2); g.rect(x - 2, y - 26, 30, 8, 4); g.rect(x + L - 28, y - 26, 32, 8, 4);
    g.fill(rgba('#ffffff', 0.25)); g.rect(x + 30, y - 55, 200, 3, 2);
    g.fill(mix(C.sun, '#fff', 0.5)); g.circle(x + 8, y - 40, 9); g.fill(P(3)); g.rect(x + L - 8, y - 46, 6, 10, 2);
    g.fill(rgba('#000', 0.12)); g.rect(x + 8, y - 30, L - 16, 8);
  }
  for (const wx of [x + 58, x + L - 60]) { g.fill(dark); g.circle(wx, y - 16, 34); if (!ink) { g.fill('#F2EFE8'); g.circle(wx, y - 16, 22); g.fill(chrome); g.circle(wx, y - 16, 14); g.fill(shade(chrome, -0.3)); g.circle(wx, y - 16, 5); } }
}
function havanaStreet(g, ws) {
  const pave = mix(C.ground, '#ffffff', 0.1);
  g.fill(pave); g.rect(0, GY, FW, 50);
  g.fill(rgba(shade(C.ground, -0.15), 0.5)); for (let xx = 0; xx < FW; xx += 46) g.rect(xx, GY, 1.2, 50);
  vgrad(g, 0, GY, FW, 16, [[0, 'rgba(40,24,40,0.2)'], [1, 'rgba(40,24,40,0)']]);
  g.fill(mix(C.ground, '#ffffff', 0.35)); g.rect(0, GY + 48, FW, 8); g.fill(rgba('#ffffff', 0.5)); g.rect(0, GY + 48, FW, 1.4);
  g.fill(mix(shade(C.ground, -0.35), P(0), 0.08)); g.rect(0, GY + 56, FW, FH - GY - 56);
  g.fill(rgba(shade(C.ground, 0.2), 0.35)); for (let yy = GY + 62; yy < FH; yy += 7) for (let xx = (yy % 14) * 0.7; xx < FW; xx += 12) g.rect(xx + random(-2, 2), yy, 7, 1.2);
  const px = LX > 0 ? FW - random(30, 80) : random(30, 80);
  g.push(); g.translate(LX * 46, -18); royalPalm(g, px, GY + 44, 560, SH2); g.pop();
  royalPalm(g, px, GY + 44, 560);
  const cx = random(60, FW - 360);
  g.push(); g.translate(LX * 14, -4); classicCar(g, cx, FH - 8, SH2); g.pop();
  classicCar(g, cx, FH - 8);
}

// ---------- 06 Jaipur: the Pink City ----------
// Lime-washed terracotta fronts drawn over in white line ornament, cusped
// arches, jharokhas with curved bangaldar roofs, jali screens, crenellations
// and chhatris. Bazaar shutters and cloth below, marigold torans. In front:
// an auto-rickshaw; kites over the Nahargarh ridge.
function cusped(g, cx, y, w, h) {                       // cusped (multifoil) arch opening as a shape
  g.beginShape(); g.vertex(cx - w / 2, y + h); g.vertex(cx - w / 2, y + w * 0.45);
  const n = 5;
  for (let k = 0; k <= n; k++) { const a = PI + k * PI / n, r = w / 2, px = cx + cos(a) * r, py = y + w * 0.45 + sin(a) * r * 0.95; g.vertex(px, py); if (k < n) { const am = PI + (k + 0.5) * PI / n; g.vertex(cx + cos(am) * r * 0.82, y + w * 0.45 + sin(am) * r * 0.78); } }
  g.vertex(cx + w / 2, y + h); g.endShape(CLOSE);
}
function jali(g, x, y, w, h, col) {
  g.stroke(col); g.strokeWeight(0.9); g.noFill();
  for (let yy = y + 4; yy < y + h; yy += 7) for (let xx = x + 4 + ((yy - y) % 14 ? 3.5 : 0); xx < x + w - 2; xx += 7) g.circle(xx, yy, 5.4);
  g.noStroke();
}
function jaipurArch(g, cx, wy, ww, wh, white, body) {
  g.fill(white); cusped(g, cx, wy - 5, ww + 10, wh + 5);
  g.fill(shade(body, 0.12)); cusped(g, cx, wy - 2, ww + 4, wh + 2);
  const c = ctx(g); c.save(); g.fill(shade(P(4), -0.45)); cusped(g, cx, wy, ww, wh);
  c.beginPath(); c.rect(cx - ww / 2, wy, ww, wh); c.clip();
  vgrad(g, cx - ww / 2, wy, ww, wh, [[0, 'rgba(20,10,10,0.25)'], [1, 'rgba(20,10,10,0)']]);
  c.restore();
  if (random() < 0.6) { g.fill(mix(P(2), P(4), random())); g.rect(cx - ww / 2 + 3, wy + wh * 0.45, ww - 6, wh * 0.55); jali(g, cx - ww / 2 + 3, wy + wh * 0.45, ww - 6, wh * 0.55, rgba(shade(P(2), -0.4), 0.6)); }
  else jali(g, cx - ww / 2 + 2, wy + ww * 0.45, ww - 4, wh - ww * 0.45, rgba(white, 0.7));
  ledge(g, cx - ww / 2 - 8, wy + wh, ww + 16, 5, white, 4);
}
function jharokha(g, cx, wy, ww, wh, white, body) {
  const bw = ww + 34, x = cx - bw / 2, base = wy + wh + 10;
  drop(g, x, wy - 10, bw, wh + 22, 8);
  g.fill(shade(body, 0.08)); g.rect(x, wy - 4, bw, wh + 14);
  // three cusped openings on slender columns
  const n = 3, ow = (bw - 16) / n;
  for (let k = 0; k < n; k++) { const ocx = x + 8 + ow * (k + 0.5); g.fill(white); cusped(g, ocx, wy + 4, ow - 2, wh - 6); g.fill(shade(P(4), -0.4)); cusped(g, ocx, wy + 7, ow - 8, wh - 12); jali(g, ocx - (ow - 8) / 2, wy + wh * 0.45, ow - 8, wh * 0.48, rgba(white, 0.65)); }
  for (let k = 0; k <= n; k++) { g.fill(white); g.rect(x + 6 + ow * k, wy + 2, 3, wh); }
  // bangaldar roof
  drop(g, x - 10, wy - 32, bw + 20, 26, 6);
  g.fill(white); g.beginShape(); g.vertex(x - 12, wy - 4); g.bezierVertex(x - 6, wy - 26, x + bw * 0.2, wy - 34, cx, wy - 36); g.bezierVertex(x + bw * 0.8, wy - 34, x + bw + 6, wy - 26, x + bw + 12, wy - 4); g.endShape(CLOSE);
  g.fill(shade(body, -0.05)); g.beginShape(); g.vertex(x - 4, wy - 7); g.bezierVertex(x + 2, wy - 22, x + bw * 0.2, wy - 28, cx, wy - 30); g.bezierVertex(x + bw * 0.8, wy - 28, x + bw - 2, wy - 22, x + bw + 4, wy - 7); g.endShape(CLOSE);
  g.fill(P(2)); g.circle(cx, wy - 40, 7); g.rect(cx - 1, wy - 50, 2, 8);
  // base and lotus brackets
  ledge(g, x - 6, base - 4, bw + 12, 9, white, 6);
  for (let k = 0; k < 4; k++) { const bx = x + 6 + k * (bw - 12) / 3; drop(g, bx - 6, base + 5, 12, 22, 4); g.fill(shade(body, 0.1)); g.beginShape(); g.vertex(bx - 7, base + 5); g.vertex(bx + 7, base + 5); g.bezierVertex(bx + 6, base + 16, bx + 2, base + 22, bx, base + 28); g.bezierVertex(bx - 2, base + 22, bx - 6, base + 16, bx - 7, base + 5); g.endShape(CLOSE); g.fill(white); g.circle(bx, base + 12, 4); }
}
function ornament(g, x, y, w, h, white) {             // white line drawing over the pink
  g.noFill(); g.stroke(white); g.strokeWeight(1.4); g.rect(x, y, w, h);
  g.strokeWeight(0.9); g.rect(x + 4, y + 4, w - 8, h - 8);
  for (let k = x + 10; k < x + w - 6; k += 14) { g.circle(k, y + 2, 3.2); g.circle(k, y + h - 2, 3.2); }
  g.noStroke();
}
function rosette(g, cx, cy, r, white) {
  g.noFill(); g.stroke(white); g.strokeWeight(1);
  for (let k = 0; k < 8; k++) { const a = k * PI / 4; g.ellipse(cx + cos(a) * r * 0.5, cy + sin(a) * r * 0.5, r * 0.55, r * 0.55); }
  g.circle(cx, cy, r * 0.4); g.noStroke();
}
function jaipurHouse(g, x, w, i) {
  const body = pickBody([P(0), P(0), shade(P(0), 0.08), mix(P(0), P(4), 0.35)]), white = P(1);
  const floors = random() < 0.5 ? 2 : 3, fh = random(124, 138), shop = 150, top = GY - shop - floors * fh;
  // crenellated parapet with chhatris
  g.fill(body); g.rect(x, top - 26, w, GY - top + 26);
  plaster(g, x, top - 26, w, GY - top + 26, body, 1.1);
  for (let k = x + 4; k < x + w - 14; k += 22) { g.fill(body); g.rect(k, top - 44, 15, 20, 8, 8, 0, 0); g.fill(white); g.rect(k, top - 26, 15, 2); }
  ledge(g, x - 3, top - 26, w + 6, 6, white, 4);
  for (const cx of random() < 0.7 ? [x + 26, x + w - 26] : [x + w / 2]) {
    drop(g, cx - 18, top - 98, 36, 70, 5);
    g.fill(body); g.rect(cx - 18, top - 70, 36, 44);
    for (const s of [-1, 1]) { g.fill(white); g.rect(cx + s * 14 - 2, top - 70, 4, 44); }
    g.fill(shade(P(4), -0.3)); cusped(g, cx, top - 66, 20, 38);
    g.fill(white); g.arc(cx, top - 70, 44, 52, PI, TWO_PI); ledge(g, cx - 24, top - 72, 48, 5, white, 3);
    g.fill(P(2)); g.circle(cx, top - 98, 7); g.rect(cx - 1, top - 110, 2, 10);
  }
  // cornice band of rosettes
  ledge(g, x, top - 4, w, 10, white, 7);
  for (let k = x + 16; k < x + w - 8; k += 30) rosette(g, k, top + 18, 16, white);
  ledge(g, x, top + 34, w, 4, white, 3);
  const bays = w > 260 ? 3 : 2, bw = w / bays, ww = Math.min(bw * 0.36, 40);
  for (let f = 0; f < floors; f++) {
    const fy = top + 40 + f * fh;
    if (f > 0) ledge(g, x, fy - 6, w, 6, white, 4);
    for (let b = 0; b < bays; b++) {
      const cx = x + bw * b + bw / 2, wy = fy + fh * 0.16, wh = fh * 0.62;
      ornament(g, cx - bw / 2 + 8, fy + 6, bw - 16, fh - 18, white);
      if (random() < 0.4 && f < floors - 1 || (f === 0 && b === 1 && bays === 3)) jharokha(g, cx, wy, ww, wh, white, body);
      else { jaipurArch(g, cx, wy, ww, wh, white, body); rosette(g, cx - ww, wy - 4, 12, white); rosette(g, cx + ww, wy - 4, 12, white); }
    }
  }
  // bazaar: shutters, cloth, awnings, marigold toran
  ledge(g, x, GY - shop - 8, w, 10, white, 8);
  const n = Math.max(2, Math.round(w / 100)), sw = w / n;
  for (let k = 0; k < n; k++) {
    const sx = x + k * sw + 8, swi = sw - 16, sy = GY - shop + 28;
    g.fill(white); cusped(g, sx + swi / 2, sy - 18, swi + 8, shop - 10);
    g.fill(shade(body, -0.5)); g.rect(sx, sy + 8, swi, GY - sy - 8);
    vgrad(g, sx, sy + 8, swi, GY - sy - 8, [[0, 'rgba(10,5,5,0.4)'], [1, 'rgba(10,5,5,0)']]);
    const open = random() < 0.65;
    if (open) {
      for (let c = 0; c < 4; c++) { const col = random([P(2), P(4), P(1), mix(P(2), P(0), 0.5), '#2F6F6A']); g.fill(col); const cxp = sx + 6 + c * (swi - 12) / 4; g.rect(cxp, sy + 12, (swi - 12) / 4 - 3, random(40, 80), 0, 0, 6, 6); g.fill(rgba(shade(col, -0.3), 0.4)); g.rect(cxp + 4, sy + 12, 2, 60); }
      g.fill(shade(P(3), -0.1)); g.rect(sx + 4, GY - 26, swi - 8, 22);
      for (let c = 0; c < 5; c++) { g.fill(random([P(2), P(4), mix(P(2), '#fff', 0.4)])); g.circle(sx + 12 + c * (swi - 24) / 4, GY - 30, 12); }
    } else {
      g.fill(random([mix(P(3), '#7aa08a', 0.6), P(3), mix(P(2), P(3), 0.5)])); g.rect(sx, sy + 8, swi, GY - sy - 8);
      for (let yy = sy + 12; yy < GY; yy += 6) { g.fill(rgba('#000', 0.14)); g.rect(sx, yy, swi, 1.5); }
    }
    // cloth awning
    const aw = random([P(2), P(4), mix(P(2), P(0), 0.4)]);
    g.fill(SH2); g.quad(sx - 6, sy + 2, sx + swi + 6, sy + 2, sx + swi + 12 + LX * 6, sy + 34, sx - 12 + LX * 6, sy + 34);
    g.fill(aw); g.quad(sx - 6, sy - 6, sx + swi + 6, sy - 6, sx + swi + 12, sy + 22, sx - 12, sy + 22);
    g.fill(rgba(mix(aw, '#fff', 0.5), 0.5)); g.rect(sx - 10, sy + 16, swi + 20, 3);
    for (let c = 0; c < 7; c++) g.triangle(sx - 12 + c * (swi + 24) / 7, sy + 22, sx - 12 + (c + 1) * (swi + 24) / 7, sy + 22, sx - 12 + (c + 0.5) * (swi + 24) / 7, sy + 30);
    // toran
    g.noFill(); g.stroke(rgba('#5A3A20', 0.5)); g.strokeWeight(0.8); g.bezier(sx, sy - 12, sx + swi * 0.3, sy - 2, sx + swi * 0.7, sy - 2, sx + swi, sy - 12); g.noStroke();
    for (let t = 0; t <= 1; t += 0.08) { const px = bezierPoint(sx, sx + swi * 0.3, sx + swi * 0.7, sx + swi, t), py = bezierPoint(sy - 12, sy - 2, sy - 2, sy - 12, t); g.fill(t * 12 % 2 < 1 ? P(2) : mix(P(2), '#E0601E', 0.5)); g.circle(px, py, 5.5); }
  }
}
function jaipurDistance(g, sx) {
  const far = mix(C.sky, P(4), 0.28), near = mix(C.sky, P(4), 0.38), wall = mix(C.sky, P(3), 0.42);
  const ridge = (xx) => 470 + Math.sin(xx * 0.006 + 1.2) * 40 + Math.sin(xx * 0.017) * 14;
  g.fill(far); g.beginShape(); g.vertex(0, GY); for (let xx = 0; xx <= FW; xx += 10) g.vertex(xx, ridge(xx)); g.vertex(FW, GY); g.endShape(CLOSE);
  // Nahargarh's walls running along the ridge
  g.fill(wall);
  for (let xx = 0; xx < FW; xx += 3) g.rect(xx, ridge(xx) - 14, 3.4, 16);
  for (let xx = 0; xx < FW; xx += 10) g.rect(xx, ridge(xx) - 19, 6, 6);
  for (let k = 0; k < 5; k++) { const bx = random(FW), by = ridge(bx); g.rect(bx - 12, by - 34, 24, 34); g.arc(bx, by - 34, 24, 20, PI, TWO_PI); }
  for (let k = 0; k < 14; k++) { const rx = random(-30, FW), rw = random(60, 140), ry = random(560, 640); g.fill(near); g.rect(rx, ry, rw, GY - ry); for (let c = rx; c < rx + rw - 8; c += 14) g.rect(c, ry - 8, 8, 8, 4, 4, 0, 0); }
  kites(g);
  samratYantra(g);
}
function kites(g) {
  for (let k = 0; k < 5; k++) {
    const kx = random(60, FW - 60), ky = random(60, 320), s = random(12, 22), col = random([P(2), P(4), P(0), P(1), '#2F6F6A']);
    g.push(); g.translate(kx, ky); g.rotate(random(-0.4, 0.4));
    g.fill(col); g.quad(0, -s, s * 0.8, 0, 0, s * 1.1, -s * 0.8, 0);
    g.fill(rgba(shade(col, -0.25), 0.6)); g.triangle(0, -s, 0, s * 1.1, s * 0.8, 0);
    g.stroke(rgba('#3a2a20', 0.45)); g.strokeWeight(0.7); g.noFill(); g.bezier(0, s * 1.1, 10, s * 3, -20, s * 5, 30 * (LX), 600); g.noStroke();
    g.fill(col); g.triangle(0, s * 1.1, -4, s * 1.6, 4, s * 1.6);
    g.pop();
  }
}
function rickshaw(g, x, y, ink) {
  const yel = ink || P(2), grn = ink || '#2F5E3E', dark = ink || '#1F1D1B';
  g.fill(grn); g.beginShape(); g.vertex(x, y - 18); g.vertex(x, y - 64); g.bezierVertex(x + 4, y - 92, x + 30, y - 96, x + 60, y - 96); g.vertex(x + 150, y - 96); g.vertex(x + 160, y - 60); g.vertex(x + 160, y - 18); g.endShape(CLOSE);
  g.fill(yel); g.rect(x + 2, y - 54, 158, 36, 0, 0, 6, 6);
  if (!ink) {
    g.fill(rgba('#000', 0.12)); g.rect(x + 2, y - 54, 158, 4);
    glass(g, x + 10, y - 88, 44, 30, P(4));
    g.fill(shade(P(4), -0.5)); g.rect(x + 66, y - 90, 80, 38);
    g.fill(rgba(P(4), 0.8)); g.rect(x + 74, y - 70, 64, 16, 4);
    g.fill(dark); g.rect(x + 60, y - 92, 4, 74);
    g.fill(shade(yel, 0.3)); g.circle(x + 6, y - 44, 9);
    g.fill(mix(C.sun, '#fff', 0.5)); g.circle(x + 6, y - 44, 5);
  }
  for (const wx of [x + 22, x + 130]) { g.fill(dark); g.circle(wx, y - 12, 26); if (!ink) { g.fill('#8A8780'); g.circle(wx, y - 12, 10); } }
}
function jaipurStreet(g, ws) {
  g.fill(mix(C.ground, '#ffffff', 0.12)); g.rect(0, GY, FW, 46);
  vgrad(g, 0, GY, FW, 16, [[0, 'rgba(40,24,40,0.2)'], [1, 'rgba(40,24,40,0)']]);
  g.fill(rgba(shade(C.ground, -0.15), 0.5)); for (let xx = 0; xx < FW; xx += 40) g.rect(xx, GY, 1.2, 46);
  g.fill(mix(C.ground, '#ffffff', 0.35)); g.rect(0, GY + 44, FW, 7); g.fill(rgba('#fff', 0.5)); g.rect(0, GY + 44, FW, 1.3);
  g.fill(shade(C.ground, -0.12)); g.rect(0, GY + 51, FW, FH - GY - 51);
  g.fill(rgba(shade(C.ground, 0.25), 0.4)); for (let yy = GY + 56; yy < FH; yy += 7) for (let xx = (yy % 14) * 0.7; xx < FW; xx += 13) g.rect(xx + random(-2, 2), yy, 7, 1.2);
  const rx = random(40, FW - 220);
  g.push(); g.translate(LX * 14, -4); rickshaw(g, rx, FH - 10, SH2); g.pop(); rickshaw(g, rx, FH - 10);
  // pigeons on the walk
  for (let k = 0; k < 6; k++) { const px = random(FW), py = GY + random(16, 40); g.fill('#8F8C92'); g.ellipse(px, py, 12, 7); g.circle(px + 5 * (k % 2 ? 1 : -1), py - 4, 5); g.fill('#5E5A62'); g.ellipse(px - 2, py, 6, 4); }
}

// ========================== 5. paper grain ==========================
// Fine paper grain from a seeded hash, so a seed always prints the same sheet.
// ---------- second landmarks: the local ones, on the far side from the first ----------
// They use no random(), so every seed still draws exactly the same street.
// on the sun's side of the street, clear of the sun's disc and of the first landmark
function farSide() {
  const d = LX > 0 ? SUNX : FW - SUNX;                  // sun's distance from its own edge
  const off = d > 330 ? d * 0.38 : d + 210;
  return LX > 0 ? off : FW - off;
}
function ravenelBridge(g) { g.push(); g.translate(0, -190); _ravenelBridge(g); g.pop(); g.fill(0, 0); }
function _ravenelBridge(g) {                 // Ravenel Bridge: two diamond towers, cable fans
  const x = farSide(), ink = mix(C.sky, P(2), 0.3), deck = 600;
  g.stroke(mix(C.sky, P(2), 0.2)); g.strokeWeight(0.8);
  for (const tx of [x - 80, x + 80]) for (let k = 1; k <= 8; k++) { g.line(tx, 330 + k * 12, tx - k * 22, deck); g.line(tx, 330 + k * 12, tx + k * 22, deck); }
  g.noStroke(); g.fill(ink);
  for (const tx of [x - 80, x + 80]) { g.quad(tx - 2, 300, tx + 2, 300, tx + 14, GY, tx - 14, GY); g.fill(C.sky); g.triangle(tx - 6, 640, tx + 6, 640, tx, 470); g.fill(ink); }
  g.rect(x - 260, deck, 520, 7);
}
function gooyerMill(g) { g.push(); g.translate(0, -40); _gooyerMill(g); g.pop(); g.fill(0, 0); }
function _gooyerMill(g) {                    // De Gooyer, the tall windmill on the Funenkade
  const x = farSide(), ink = mix(C.sky, P(2), 0.32), side = mix(C.sky, P(2), 0.45);
  g.fill(ink); g.quad(x - 34, GY, x + 34, GY, x + 20, 400, x - 20, 400);
  g.fill(side); g.quad(x, GY, LX > 0 ? x + 34 : x - 34, GY, LX > 0 ? x + 20 : x - 20, 400, x, 400);
  g.fill(ink); g.arc(x, 402, 46, 40, PI, TWO_PI); g.rect(x - 40, 560, 80, 6);
  g.push(); g.translate(x, 392); g.rotate(0.35);
  for (let k = 0; k < 4; k++) { g.rotate(HALF_PI); g.fill(ink); g.rect(-2, 0, 4, 150); g.fill(rgba(ink.toString('#rrggbb'), 0.55)); g.rect(4, 30, 22, 118); }
  g.pop(); g.fill(ink); g.circle(x, 392, 10);
}
function santaJusta(g) { g.push(); g.translate(0, -110); _santaJusta(g); g.pop(); g.fill(0, 0); }
function _santaJusta(g) {                    // Elevador de Santa Justa: iron neo-Gothic lift
  const x = farSide(), ink = mix(C.sky, P(0), 0.3), lit = mix(C.sky, P(0), 0.16);
  g.fill(ink); g.rect(x - 26, 300, 52, GY - 300);
  g.fill(lit); for (let y = 312; y < GY - 20; y += 34) for (const ox of [-18, 4]) g.rect(x + ox, y, 14, 26, 7, 7, 0, 0);
  g.fill(ink); g.rect(x - 32, 290, 64, 12); for (let k = 0; k < 5; k++) g.triangle(x - 32 + k * 16, 290, x - 24 + k * 16, 290, x - 28 + k * 16, 276);
  g.rect(x - 14, 252, 28, 38); g.triangle(x - 14, 252, x + 14, 252, x, 236);
  g.rect(LX > 0 ? x + 26 : x - 110, 300, 84, 8);                       // the walkway to the Carmo
}
function sacreCoeur(g) { g.push(); g.translate(0, -190); _sacreCoeur(g); g.pop(); g.fill(0, 0); }
function _sacreCoeur(g) {                    // Sacré-Cœur on the Butte Montmartre
  const x = farSide(), hill = mix(C.sky, P(1), 0.18), ink = mix(C.sky, '#ffffff', 0.35), sh = mix(C.sky, P(1), 0.28);
  g.fill(hill); g.ellipse(x, 560, 520, 200);
  g.fill(ink); g.rect(x - 70, 380, 140, 100); g.rect(x - 26, 320, 52, 60); g.arc(x, 322, 52, 64, PI, TWO_PI);
  g.rect(x - 3, 266, 6, 26); for (const o of [-48, 48]) { g.rect(x + o - 13, 356, 26, 30); g.arc(x + o, 358, 26, 32, PI, TWO_PI); g.rect(x + o - 1.5, 330, 3, 14); }
  g.rect(x + (LX > 0 ? -96 : 70), 330, 26, 150); g.arc(x + (LX > 0 ? -83 : 83), 332, 26, 30, PI, TWO_PI);
  g.fill(sh); for (let k = -2; k <= 2; k++) g.rect(x + k * 24 - 6, 420, 12, 34, 6, 6, 0, 0);
}
function morroLighthouse(g) { g.push(); g.translate(0, -180); _morroLighthouse(g); g.pop(); g.fill(0, 0); }
function _morroLighthouse(g) {               // El Morro: the fortress and its lighthouse
  const x = farSide(), ink = mix(C.sky, P(4), 0.3), side = mix(C.sky, P(0), 0.3);
  g.fill(ink); g.quad(x - 150, GY, x + 150, GY, x + 120, 560, x - 120, 560);
  for (let k = -120; k < 120; k += 20) g.rect(x + k, 548, 12, 14);
  g.quad(x - 18, 560, x + 18, 560, x + 12, 330, x - 12, 330);
  g.fill(side); g.quad(x, 560, LX > 0 ? x + 18 : x - 18, 560, LX > 0 ? x + 12 : x - 12, 330, x, 330);
  g.fill(ink); g.rect(x - 18, 322, 36, 8); g.fill(mix(C.sun, C.sky, 0.2)); g.rect(x - 9, 300, 18, 22);
  g.fill(ink); g.arc(x, 300, 22, 20, PI, TWO_PI);
}
function samratYantra(g) { g.push(); g.translate(0, -170); _samratYantra(g); g.pop(); g.fill(0, 0); }
function _samratYantra(g) {                  // Jantar Mantar's Samrat Yantra, the giant sundial
  const x = farSide(), ink = mix(C.sky, P(3), 0.42), side = mix(C.sky, P(4), 0.4);
  g.fill(ink); g.triangle(x - 110, 600, x + 40, 600, x + 40, 330);
  g.fill(side); g.rect(x + 40, 330, 10, 270);
  g.stroke(mix(C.sky, P(1), 0.4)); g.strokeWeight(2); for (let k = 1; k < 9; k++) g.line(x - 110 + k * 16.6, 600 - k * 30, x - 110 + k * 16.6 + 4, 600 - k * 30); g.noStroke();
  g.fill(ink); g.arc(x - 30, 600, 220, 120, 0, PI); g.arc(x + 110, 600, 160, 90, 0, PI);
  g.rect(x - 150, 600, 320, GY - 600);
}

// ---------- the stamperia finish: aged paper, plate mark, vintage seal ----------
function agedPaper(g, c) {
  const v = c.createRadialGradient(PW / 2, PH / 2, PH * 0.3, PW / 2, PH / 2, PH * 0.75);
  v.addColorStop(0, 'rgba(120,90,40,0)'); v.addColorStop(1, 'rgba(120,90,40,0.10)');
  c.fillStyle = v; c.fillRect(0, 0, PW, PH);
}
function plateMark(g, c) {                  // double rule around the street, like an etching plate
  c.save(); c.strokeStyle = INK; c.lineWidth = 0.9;
  c.strokeRect(FIELD.x - 6, FIELD.y - 6, FIELD.w + 12, FIELD.h + 12);
  c.lineWidth = 0.4; c.strokeRect(FIELD.x - 9.5, FIELD.y - 9.5, FIELD.w + 19, FIELD.h + 19);
  c.restore();
}
function vintageSeal(g, c, x, y) {          // the seed as a wine-label vintage: ANNATA 1670
  c.save(); c.translate(x, y); c.rotate(-0.08);
  c.strokeStyle = '#7A2631'; c.fillStyle = '#7A2631'; c.globalAlpha *= 0.85;
  c.lineWidth = 1.4; c.beginPath(); c.arc(0, 0, 46, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 0.6; c.beginPath(); c.arc(0, 0, 41, 0, Math.PI * 2); c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = '500 7.4px ' + SANS; ringText(c, 'DYLAN RIEGERT  ·  STAMPERIA FAÇADES  ·  ', 34.5);
  c.font = 'italic 400 25px ' + SERIF; c.fillText(String(SEED), 0, 4);
  c.font = '600 6.2px ' + SANS; c.fillText('A N N A T A', 0, -13);
  c.restore();
}
function chopMark(g, c) {                  // blind-embossed monogram, lower right, like a printer's chop
  const x = PW - M - 22, y = 1588;
  c.save(); c.font = 'italic 400 30px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 1.2; c.strokeRect(x - 21, y - 21, 42, 42);
  c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillText('DR', x - 0.8, y - 0.8);
  c.strokeStyle = 'rgba(90,70,40,0.22)'; c.lineWidth = 1; c.strokeRect(x - 20, y - 20, 42, 42);
  c.fillStyle = 'rgba(90,70,40,0.2)'; c.fillText('DR', x + 0.6, y + 0.6);
  c.restore();
}
function ringText(c, str, r) {
  const chars = [...str], ws = chars.map((ch) => c.measureText(ch).width), total = ws.reduce((a, b) => a + b, 0);
  const k = (Math.PI * 2) / total; let a = 0;                // letters spaced by their own widths
  chars.forEach((ch, i) => { c.save(); c.rotate(a + ws[i] * k / 2); c.fillText(ch, 0, -r); c.restore(); a += ws[i] * k; });
}

function grain(g) {
  g.loadPixels();
  const px = g.pixels, n = px.length;
  let s = (SEED * 2654435761) >>> 0;
  for (let k = 0, p = 0; k < n; k += 4, p++) {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    const fine = ((s & 1023) / 1023 - 0.5) * 11;
    const j = fine;
    px[k] += j; px[k + 1] += j; px[k + 2] += j * 0.92;
  }
  g.updatePixels();
}
