/*
  OPEN WINDOWS — generative facade
  Final sketch (04) · p5.js 1.11
  ------------------------------------------------------------
  A building is assembled from a small "window grammar":
  sash, arch, gothic, oculus, twin lancet, casement, palladian.
  Each floor rolls its own window type, so the facade reads like
  a real building with bands and rhythm. Behind every lit pane the
  sketch generates an interior: blinds, curtains, a plant, a lamp,
  a cat, someone reading.

  The lit windows are not random: they are a 5×7 pixel font.
  The building spells O P / E N — a tower light display.

  Printed in three "riso inks" + paper: night navy, sunflower, vermilion.

  Keys:  click / N = new building   P = save print-res PNG (300 dpi)
         S = save screen PNG

  Credits / references
  - Pixel-type idea: building light displays; letter grids after
    Generative Design (Gross, Bohnacker, Laub, Lazzeroni), P_3_x type chapter.
  - Grain / riso texture technique from my own sketch "Undercurrent" (3-5).
  - p5.js (LGPL 2.1), Processing Foundation · random(), noise() reference.
  - Typeface in poster layout: Instrument Serif (OFL 1.1), Inter (OFL 1.1).
*/

// ---------- paper & inks ----------
const PAPER = '#F3ECDD', NAVY = '#1F2A55', NAVY_D = '#151D3D', NAVY_L = '#3D4C88', SUN = '#F4B42F', RED = '#E5502F';

// ---------- geometry (units: 100 = 1 inch on the poster) ----------
const FW = 1000, FH = 1300;
const COLS = 13;
const ROOF = 92, CORNICE = 36, GROUND = 150;
const FLOORS = 17;
const BAY = FW / COLS;
const FLOOR_H = (FH - ROOF - CORNICE - GROUND) / FLOORS;

// 5×7 pixel font — the building's light display
const GLYPHS = {
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  N: ['#...#', '##..#', '##..#', '#.#.#', '#..##', '#..##', '#...#'],
};
const LAYOUT = [['O', 'P', 1], ['E', 'N', 9]]; // [left letter, right letter, first floor]

// Which step of the process to run:
//  'specimen' = 01 window grammar · 'pixels' = 02 light display font
//  'v1' = 03 first facade · 'final' = 04 final
let VARIANT = 'final';
let SEED = 1907;
let DISPLAY_SCALE = 0.62;   // on-screen size
let lit;                     // lit[floor][col]

function setup() {
  if (window.SEED_OVERRIDE) SEED = window.SEED_OVERRIDE;
  if (window.VARIANT_OVERRIDE) VARIANT = window.VARIANT_OVERRIDE;
  if (window.PRINT_MODE) { noCanvas(); renderPrint(); return; }
  pixelDensity(2);
  const [w, h] = dims();
  createCanvas(w * DISPLAY_SCALE, h * DISPLAY_SCALE);
  noLoop();
}

function draw() {
  const g = createGraphics(width, height);
  g.pixelDensity(2);
  paint(g, DISPLAY_SCALE);
  image(g, 0, 0);
  g.remove();
}

function renderPrint(scale = 3) {             // 3 px per unit = 300 dpi
  const [w, h] = dims();
  const g = createGraphics(w * scale, h * scale);
  g.pixelDensity(1);
  paint(g, scale);
  window.FACADE_PNG = g.elt.toDataURL('image/png');
  window.DONE = true;
  return g;
}

function dims() { return VARIANT === 'specimen' ? [1100, 640] : [FW, FH]; }
function paint(g, S) {
  if (VARIANT === 'specimen') specimen(g, S);
  else if (VARIANT === 'pixels') pixelsTest(g, S);
  else facade(g, S);
}

// ---------- 01 · specimen sheet of the window grammar ----------
const GRAMMAR = ['sash', 'arch', 'gothic', 'oculus', 'lancet', 'casement', 'palladian'];
function specimen(g, S) {
  randomSeed(SEED);
  g.push(); g.scale(S); g.background(PAPER);
  g.noStroke(); g.fill(NAVY); g.rect(40, 70, 1020, 530);
  g.fill(NAVY); g.textFont('Helvetica'); g.textSize(13); g.textStyle(BOLD);
  g.text('OPEN WINDOWS — window grammar, 7 types × unlit / lit', 40, 50);
  for (let i = 0; i < GRAMMAR.length; i++) {
    const x = 60 + i * 142;
    drawWindow(g, GRAMMAR[i], x, 100, 136, 150, false, 0, i);
    drawWindow(g, GRAMMAR[i], x, 270, 136, 150, true, 0, i);
    drawWindow(g, GRAMMAR[i], x, 420, 136, 150, true, 0, i);
    g.noStroke(); g.fill(PAPER); g.textSize(11); g.textStyle(NORMAL); g.textAlign(CENTER);
    g.text(GRAMMAR[i], x + 68, 588);
    g.textAlign(LEFT);
  }
  g.pop();
  grain(g, S);
}

// ---------- 02 · the 5×7 light-display font on a bare grid ----------
function pixelsTest(g, S) {
  buildLit();
  g.push(); g.scale(S); g.background(PAPER);
  g.noStroke(); g.fill(NAVY); g.rect(0, ROOF, FW, FH - ROOF);
  for (let f = 0; f < FLOORS; f++) for (let c = 0; c < COLS; c++) {
    const y = ROOF + CORNICE + f * FLOOR_H;
    g.fill(lit[f][c] ? SUN : NAVY_L);
    g.rect(c * BAY + BAY * 0.22, y + FLOOR_H * 0.14, BAY * 0.56, FLOOR_H * 0.72);
  }
  g.pop();
  grain(g, S);
}

// ---------- the light display ----------
function buildLit() {
  lit = Array.from({ length: FLOORS }, () => Array(COLS).fill(false));
  for (const [a, b, f0] of LAYOUT) {
    [[a, 1], [b, 7]].forEach(([ch, c0]) => {
      GLYPHS[ch].forEach((row, r) => {
        for (let c = 0; c < 5; c++) if (row[c] === '#') lit[f0 + r][c0 + c] = true;
      });
    });
  }
}

// ---------- window grammar ----------
const TYPES = ['sash', 'arch', 'gothic', 'oculus', 'lancet', 'sash', 'arch', 'gothic'];

function planFloors() {
  // bands of 1–3 floors share a type, like a real building
  const plan = [];
  plan[0] = 'oculus';                          // attic
  let f = 1;
  while (f < FLOORS) {
    const t = random(TYPES);
    const n = floor(random(1, 4));
    for (let k = 0; k < n && f < FLOORS; k++) plan[f++] = t;
  }
  if (VARIANT === 'v1') {                       // first try: any type on any floor
    for (let k = 1; k < FLOORS; k++) plan[k] = random(GRAMMAR);
    return plan;
  }
  plan[8] = random(['casement', 'palladian']);  // the quiet floor between the lines
  plan[16] = random(['casement', 'palladian']); // the floor above the doors
  return plan;
}

// ---------- the drawing ----------
function facade(g, S) {
  randomSeed(SEED); noiseSeed(SEED);
  buildLit();
  const plan = planFloors();
  g.push(); g.scale(S);
  g.background(PAPER);

  // moon rising behind the roof
  g.noStroke(); g.fill(RED);
  const mx = random([0.16, 0.8]) * FW;
  g.circle(mx, ROOF + 6, 118);

  roofline(g);

  // body
  g.fill(NAVY); g.rect(0, ROOF, FW, FH - ROOF);
  cornice(g);

  for (let f = 0; f < FLOORS; f++) {
    const y = ROOF + CORNICE + f * FLOOR_H;
    if (f === 1 || f === 8 || f === 9 || f === 16) stringCourse(g, y);
    for (let c = 0; c < COLS; c++) {
      const x = c * BAY;
      drawWindow(g, plan[f], x, y, BAY, FLOOR_H, lit[f][c], f, c);
    }
  }
  groundFloor(g, FH - GROUND);
  g.pop();
  grain(g, S);
}

function roofline(g) {
  g.noStroke(); g.fill(NAVY);
  // water tower
  const wx = random(FW * 0.3, FW * 0.62);
  g.rect(wx, ROOF - 50, 46, 38, 3);
  g.triangle(wx - 4, ROOF - 50, wx + 50, ROOF - 50, wx + 23, ROOF - 70);
  g.stroke(NAVY); g.strokeWeight(2.2);
  g.line(wx + 6, ROOF - 12, wx + 2, ROOF); g.line(wx + 40, ROOF - 12, wx + 44, ROOF);
  g.line(wx + 23, ROOF - 12, wx + 23, ROOF);
  g.noStroke();
  // chimneys + antenna
  for (let i = 0; i < 3; i++) {
    const cx = random(20, FW - 40), h = random(14, 30);
    if (abs(cx - wx) < 70) continue;
    g.rect(cx, ROOF - h, random(14, 24), h);
  }
  const ax = random(FW * 0.05, FW * 0.25);
  g.stroke(NAVY); g.strokeWeight(1.6); g.line(ax, ROOF, ax, ROOF - 64);
  g.line(ax - 10, ROOF - 50, ax + 10, ROOF - 50); g.line(ax - 6, ROOF - 58, ax + 6, ROOF - 58);
  g.noStroke(); g.fill(RED); g.circle(ax, ROOF - 66, 5);
}

function cornice(g) {
  g.noStroke(); g.fill(NAVY_D);
  g.rect(0, ROOF + CORNICE - 9, FW, 9);
  g.fill(PAPER);
  for (let x = 6; x < FW; x += 14) g.rect(x, ROOF + 10, 6, 9);   // dentils
  g.rect(0, ROOF + 3, FW, 1.6);
  g.rect(0, ROOF + CORNICE - 11, FW, 1.2);
}

function stringCourse(g, y) {
  g.noStroke(); g.fill(PAPER); g.rect(0, y - 1.6, FW, 1.3);
  g.fill(NAVY_D); g.rect(0, y - 0.3, FW, 2.4);
}

// a window inside a bay; lit windows get an interior
function drawWindow(g, type, x, y, bw, bh, on, f, c) {
  const glass = on ? SUN : NAVY_D;
  const V1 = VARIANT === 'v1';                  // v1: paper frames everywhere (too loud)
  const line = on ? NAVY : (V1 ? PAPER : NAVY_L);
  const lw = on ? 1.5 : 1.1;
  const cx = x + bw / 2;
  const top = y + bh * 0.13, bot = y + bh * 0.86;
  const h = bot - top;

  g.push();
  g.noStroke();

  // sill
  g.fill(on || V1 ? PAPER : NAVY_L);
  const ww = (type === 'palladian' || type === 'casement' ? bw * 0.8 : bw * 0.56) * (V1 ? 0.82 : 1);
  g.rect(cx - ww / 2 - 4, bot + 2, ww + 8, 2.2);

  // glass shape as a clip path
  const shape = () => windowShape(g, type, cx, top, bot, ww);
  g.fill(glass); shape();

  if (on) interior(g, type, cx, top, bot, ww, f, c);
  else reflection(g, cx, top, bot, ww);

  // muntins / tracery
  g.noFill(); g.stroke(line); g.strokeWeight(lw);
  muntins(g, type, cx, top, bot, ww);
  // frame
  g.stroke(on ? NAVY : (V1 ? PAPER : NAVY_L)); g.strokeWeight(on ? 2.2 : 1.4); g.noFill(); shape();
  g.pop();
}

function windowShape(g, type, cx, top, bot, w) {
  const l = cx - w / 2, r = cx + w / 2, h = bot - top;
  g.beginShape();
  if (type === 'sash' || type === 'casement') {
    g.vertex(l, top); g.vertex(r, top); g.vertex(r, bot); g.vertex(l, bot);
  } else if (type === 'arch' || type === 'lancet') {
    const rad = w / 2;
    g.vertex(l, bot); g.vertex(l, top + rad);
    for (let a = PI; a <= TWO_PI + 0.001; a += PI / 24) g.vertex(cx + cos(a) * rad, top + rad + sin(a) * rad);
    g.vertex(r, bot);
  } else if (type === 'gothic') {             // equilateral pointed arch
    const sp = top + w * 0.866;
    g.vertex(l, bot); g.vertex(l, sp);
    for (let a = PI; a <= PI * 4 / 3 + 0.001; a += PI / 48) g.vertex(r + cos(a) * w, sp + sin(a) * w);
    for (let a = PI * 5 / 3; a <= TWO_PI + 0.001; a += PI / 48) g.vertex(l + cos(a) * w, sp + sin(a) * w);
    g.vertex(r, bot);
  } else if (type === 'oculus') {
    const rad = min(w, h) / 2, cy = (top + bot) / 2;
    for (let a = 0; a < TWO_PI; a += PI / 30) g.vertex(cx + cos(a) * rad, cy + sin(a) * rad);
  } else if (type === 'palladian') {
    const cw = w * 0.42, sl = cx - cw / 2, sr = cx + cw / 2, rad = cw / 2, st = top + h * 0.38;
    g.vertex(l, bot); g.vertex(l, st); g.vertex(sl, st); g.vertex(sl, top + rad);
    for (let a = PI; a <= TWO_PI + 0.001; a += PI / 24) g.vertex(cx + cos(a) * rad, top + rad + sin(a) * rad);
    g.vertex(sr, st); g.vertex(r, st); g.vertex(r, bot);
  }
  g.endShape(CLOSE);
}

function muntins(g, type, cx, top, bot, w) {
  const l = cx - w / 2, r = cx + w / 2, h = bot - top;
  if (type === 'sash') {
    const my = top + h * 0.5;
    g.line(l, my, r, my); g.line(cx, top, cx, bot);
    g.line(l, top + h * 0.25, r, top + h * 0.25); g.line(l, top + h * 0.75, r, top + h * 0.75);
  } else if (type === 'casement') {
    g.line(l, top + h * 0.3, r, top + h * 0.3);
    for (let k = 1; k < 4; k++) g.line(l + w * k / 4, top, l + w * k / 4, bot);
  } else if (type === 'arch') {
    const rad = w / 2, sy = top + rad;
    g.line(l, sy, r, sy); g.line(cx, top, cx, bot);
    for (let k = 1; k < 4; k++) { const a = PI + k * PI / 4; g.line(cx, sy, cx + cos(a) * rad, sy + sin(a) * rad); }
    g.line(l, sy + (bot - sy) / 2, r, sy + (bot - sy) / 2);
  } else if (type === 'lancet') {
    g.line(cx, top + w * 0.15, cx, bot);                           // twin lights
    g.circle(cx, top + w * 0.28, w * 0.2);
    g.line(l, top + w / 2 + (bot - top - w / 2) * 0.55, r, top + w / 2 + (bot - top - w / 2) * 0.55);
  } else if (type === 'gothic') {
    const sp = top + w * 0.866;
    g.line(cx, sp, cx, bot);
    g.line(cx, sp, l + w * 0.2, top + w * 0.45); g.line(cx, sp, r - w * 0.2, top + w * 0.45);   // Y tracery
    g.line(l, sp + (bot - sp) * 0.5, r, sp + (bot - sp) * 0.5);
  } else if (type === 'oculus') {
    const rad = min(w, h) / 2, cy = (top + bot) / 2;
    g.circle(cx, cy, rad * 0.7);
    for (let k = 0; k < 8; k++) { const a = k * PI / 4; g.line(cx + cos(a) * rad * 0.35, cy + sin(a) * rad * 0.35, cx + cos(a) * rad, cy + sin(a) * rad); }
  } else if (type === 'palladian') {
    const cw = w * 0.42, sl = cx - cw / 2, sr = cx + cw / 2, st = top + h * 0.38;
    g.line(sl, st, sl, bot); g.line(sr, st, sr, bot);
    g.line(l, st + (bot - st) * 0.5, sl, st + (bot - st) * 0.5);
    g.line(sr, st + (bot - st) * 0.5, r, st + (bot - st) * 0.5);
    g.line(cx, top + cw / 2, cx, bot);
    g.line(sl, top + cw / 2, sr, top + cw / 2);
  }
}

function reflection(g, cx, top, bot, w) {
  // two faint diagonal glints, drawn as paper hairlines
  if (random() < 0.55) return;
  g.stroke(NAVY_L); g.strokeWeight(0.8);
  const l = cx - w / 2, o = random(0.1, 0.5) * w;
  g.drawingContext.save();
  g.line(l + o, bot - 2, l + o + (bot - top) * 0.35, bot - (bot - top) * 0.55);
  g.line(l + o + 5, bot - 2, l + o + 5 + (bot - top) * 0.22, bot - (bot - top) * 0.35);
  g.drawingContext.restore();
  g.noStroke();
}

function interior(g, type, cx, top, bot, w, f, c) {
  const l = cx - w / 2, r = cx + w / 2, h = bot - top;
  g.drawingContext.save();
  // clip to glass
  g.drawingContext.beginPath();
  g.noStroke(); g.fill(SUN);
  windowShape(g, type, cx, top, bot, w);
  g.drawingContext.clip();
  const pick = random();
  g.noStroke();
  if (pick < 0.2) {                       // blinds half down
    g.fill(RED);
    const d = random(0.25, 0.6) * h;
    g.rect(l, top - 20, w, d + 20);
    g.stroke(SUN); g.strokeWeight(0.7);
    for (let yy = top + 2; yy < top + d; yy += 3.2) g.line(l, yy, r, yy);
    g.noStroke(); g.fill(NAVY); g.rect(cx - 0.4, top + d, 0.8, h * 0.12);
  } else if (pick < 0.38) {               // curtains
    g.fill(RED);
    const k = random(0.18, 0.32) * w;
    g.beginShape(); g.vertex(l, top - 30); g.vertex(l + k, top - 30); g.bezierVertex(l + k * 0.6, top + h * 0.4, l + k * 1.1, top + h * 0.7, l + k * 0.7, bot); g.vertex(l, bot); g.endShape(CLOSE);
    g.beginShape(); g.vertex(r, top - 30); g.vertex(r - k, top - 30); g.bezierVertex(r - k * 0.6, top + h * 0.4, r - k * 1.1, top + h * 0.7, r - k * 0.7, bot); g.vertex(r, bot); g.endShape(CLOSE);
  } else if (pick < 0.52) {               // plant on the sill
    g.fill(NAVY);
    for (let i = 0; i < 7; i++) g.ellipse(cx + random(-w * 0.18, w * 0.18), bot - h * random(0.2, 0.42), w * 0.16, h * 0.18);
    g.fill(RED); g.rect(cx - w * 0.12, bot - h * 0.16, w * 0.24, h * 0.16, 0, 0, 2, 2);
  } else if (pick < 0.64) {               // pendant lamp
    g.stroke(NAVY); g.strokeWeight(0.8); g.line(cx, top - 10, cx, top + h * 0.3);
    g.noStroke(); g.fill(RED); g.arc(cx, top + h * 0.38, w * 0.38, h * 0.26, PI, TWO_PI, CHORD);
  } else if (pick < 0.74) {               // someone reading
    g.fill(NAVY);
    const px = cx + random(-w * 0.15, w * 0.15);
    g.circle(px, bot - h * 0.44, w * 0.2);
    g.rect(px - w * 0.18, bot - h * 0.32, w * 0.36, h * 0.4, w * 0.12, w * 0.12, 0, 0);
    g.fill(RED); g.rect(px - w * 0.1, bot - h * 0.27, w * 0.2, h * 0.08);
  } else if (pick < 0.8) {                // a cat on the sill
    g.fill(NAVY);
    const px = cx + random(-w * 0.2, w * 0.2), s = w * 0.11;
    g.ellipse(px, bot - s * 1.0, s * 1.8, s * 2.0);
    g.circle(px, bot - s * 2.3, s * 1.2);
    g.triangle(px - s * 0.55, bot - s * 2.6, px - s * 0.2, bot - s * 2.8, px - s * 0.5, bot - s * 3.2);
    g.triangle(px + s * 0.55, bot - s * 2.6, px + s * 0.2, bot - s * 2.8, px + s * 0.5, bot - s * 3.2);
    g.noFill(); g.stroke(NAVY); g.strokeWeight(s * 0.3);
    g.bezier(px + s * 0.8, bot - 1, px + s * 2, bot - 1, px + s * 1.8, bot - s * 1.5, px + s * 1.3, bot - s * 2);
  } else if (pick < 0.9) {                // bookshelf glimpse
    g.fill(NAVY);
    const sx = random() < 0.5 ? l : r - w * 0.4;
    for (let s = 0; s < 3; s++) {
      const yy = top + h * (0.3 + s * 0.22);
      g.rect(sx, yy, w * 0.4, 1);
      for (let b = 0; b < 6; b++) { g.fill(b % 3 ? NAVY : RED); g.rect(sx + 1 + b * w * 0.06, yy - h * 0.12, w * 0.045, h * 0.12); }
      g.fill(NAVY);
    }
  }
  // else: just light
  g.drawingContext.restore();
}

function groundFloor(g, y) {
  g.noStroke();
  g.fill(NAVY_D); g.rect(0, y, FW, 8);
  g.fill(PAPER); g.rect(0, y + 8, FW, 1.2);
  // rusticated base
  g.fill(NAVY_D);
  for (let yy = y + 30; yy < FH; yy += 22) g.rect(0, yy, FW, 1.2);
  // three grand doors, wide open — people walking in
  const doors = [2, 6, 10];
  for (const c of doors) {
    const cx = c * BAY + BAY / 2, w = BAY * 1.1, top = y + 30, bot = FH;
    const rad = w / 2;
    // archivolt
    g.noFill(); g.stroke(NAVY_L); g.strokeWeight(5);
    g.arc(cx, top + rad, w + 18, w + 18, PI, TWO_PI);
    g.line(cx - rad - 9, top + rad, cx - rad - 9, bot); g.line(cx + rad + 9, top + rad, cx + rad + 9, bot);
    // opening
    g.noStroke(); g.fill(NAVY_D); g.rect(cx - rad - 6, top + rad, w + 12, bot - top - rad);
    g.fill(SUN);
    g.beginShape(); g.vertex(cx - rad, bot); g.vertex(cx - rad, top + rad);
    for (let a = PI; a <= TWO_PI + 0.001; a += PI / 24) g.vertex(cx + cos(a) * rad, top + rad + sin(a) * rad);
    g.vertex(cx + rad, bot); g.endShape(CLOSE);
    // fanlight
    g.noFill(); g.stroke(NAVY); g.strokeWeight(1.6);
    g.line(cx - rad, top + rad, cx + rad, top + rad);
    for (let k = 1; k < 6; k++) { const a = PI + k * PI / 6; g.line(cx, top + rad, cx + cos(a) * rad, top + rad + sin(a) * rad); }
    // warm floor
    g.noStroke(); g.fill(RED); g.rect(cx - rad, bot - 16, w, 16);
    // visitors (seeded: 0–3 per door)
    const n = floor(random(0, 4));
    for (let k = 0; k < n; k++) {
      const px = cx + random(-rad * 0.6, rad * 0.6), s = random(0.85, 1.1);
      g.fill(NAVY);
      g.circle(px, bot - 58 * s, 11 * s);
      g.rect(px - 7 * s, bot - 51 * s, 14 * s, 26 * s, 6 * s, 6 * s, 1, 1);
      g.rect(px - 6 * s, bot - 27 * s, 5 * s, 22 * s); g.rect(px + 1 * s, bot - 27 * s, 5 * s, 22 * s);
    }
    // keystone
    g.fill(PAPER); g.quad(cx - 7, top - 12, cx + 7, top - 12, cx + 5, top + 6, cx - 5, top + 6);
  }
}

// ---------- riso texture ----------
function grain(g, S) {
  g.loadPixels();
  const d = g.pixelDensity();
  const n = g.width * d * g.height * d;
  const px = g.pixels;
  const paper = [243, 236, 221];
  for (let i = 0; i < n; i++) {
    const k = i * 4;
    const r = Math.random();
    if (r < 0.012) {                      // ink dropout: paper shows through
      px[k] = paper[0]; px[k + 1] = paper[1]; px[k + 2] = paper[2];
    } else if (r < 0.018) {               // stray ink speck
      px[k] = 31; px[k + 1] = 42; px[k + 2] = 85;
    } else {                              // fine tonal grain
      const j = (Math.random() - 0.5) * 14;
      px[k] += j; px[k + 1] += j; px[k + 2] += j;
    }
  }
  g.updatePixels();
}

// ---------- interaction ----------
function mousePressed() { SEED = floor(random(10000)); redraw(); }
function keyPressed() {
  if (key === 'n' || key === 'N') mousePressed();
  if (key === 's' || key === 'S') saveCanvas('open-windows-' + SEED, 'png');
  if (key === 'p' || key === 'P') { const g = renderPrint(3); save(g, 'open-windows-' + SEED + '-300dpi.png'); }
}
