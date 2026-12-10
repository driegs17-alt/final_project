/*
  FAÇADES — a generative street, one city at a time
  p5.js 1.11
  ------------------------------------------------------------
  One system, six cities. Each city is a "grammar": how wide its
  houses are, how many floors, what the roofs and windows look
  like, and a five-colour palette taken from the place itself.
  random() rolls each house from that grammar, so every seed is a
  new street that still belongs to the same city.

  Keys: 1–6 = city · click / N = new street · S = save PNG · P = print PNG
*/

let CITY = 'charleston';
let SEED = 1670;
const FW = 1000, FH = 1050, GY = 930;   // field size; GY = street line
let DISPLAY = 0.62;
let C;                                   // current city

// ---------- palettes (named after the landscape they come from) ----------
const CITIES = {
  charleston: {
    no: '01', name: 'Charleston', coords: '32.7765° N, 79.9311° W',
    note: 'Rainbow Row, East Bay Street. Georgian single houses, louvered shutters, wrought iron.',
    sky: '#F1E6D2', sun: '#E8A48F', ground: '#CDBFA5',
    palette: [['Rainbow Row coral', '#E9AFA3'], ['Battery butter', '#F2D58E'], ['Harbor haze', '#A9C7D8'], ['Spanish moss', '#B9CDB0'], ['Charleston green', '#22352D']],
  },
  amsterdam: {
    no: '02', name: 'Amsterdam', coords: '52.3676° N, 4.9041° E',
    note: 'Herengracht. Canal houses with step, neck and bell gables, hoist beams, white sash.',
    sky: '#DCDDD6', sun: '#E9D9B5', ground: '#3E5A4E',
    palette: [['Canal green', '#3E5A4E'], ['Brick umber', '#6B3F2E'], ['Gable black', '#24211F'], ['Herring grey', '#9AA19B'], ['Sash white', '#F2EEE4']],
  },
  lisbon: {
    no: '03', name: 'Lisbon', coords: '38.7223° N, 9.1393° W',
    note: 'Alfama. Azulejo-tiled fronts, ochre plaster, French windows with iron balconies.',
    sky: '#F4E2C2', sun: '#E2A93B', ground: '#E9E1D2',
    palette: [['Azulejo blue', '#2D5AA5'], ['Tile white', '#F2EEE5'], ['Alfama ochre', '#E2A93B'], ['Telha terracotta', '#C25E3A'], ['Tagus teal', '#7DB0B2']],
  },
  paris: {
    no: '04', name: 'Paris', coords: '48.8566° N, 2.3522° E',
    note: 'Boulevard Haussmann. Lutetian limestone, continuous iron balconies, zinc mansards.',
    sky: '#DDE1E3', sun: '#F1D7B8', ground: '#BDB6AA',
    palette: [['Lutetian limestone', '#E4D7BF'], ['Zinc roof', '#8E9BA5'], ['Balcony iron', '#232527'], ['Seine slate', '#5E6E74'], ['Café awning', '#9E2F2B']],
  },
  havana: {
    no: '05', name: 'Havana', coords: '23.1136° N, 82.3666° W',
    note: 'Habana Vieja. Colonial arcades, tall louvered doors, sun-faded colour.',
    sky: '#BFE1E3', sun: '#F7D46B', ground: '#E8D9BD',
    palette: [['Malecón turquoise', '#3FA7A0'], ['Faded coral', '#EC8467'], ['Tobacco gold', '#EFC04C'], ['Bougainvillea', '#E58FA2'], ['Colonial white', '#F4EDE0']],
  },
  jaipur: {
    no: '06', name: 'Jaipur', coords: '26.9124° N, 75.7873° E',
    note: 'The Pink City. Lime-washed terracotta, white line ornament, jharokha balconies.',
    sky: '#F4DCC0', sun: '#F2A33A', ground: '#E3B78D',
    palette: [['Pink City terracotta', '#D9826C'], ['Lime-wash white', '#F7EFE4'], ['Marigold', '#F2A33A'], ['Sandstone', '#E7B27F'], ['Hawa Mahal rose', '#B95A4C']],
  },
};
const ORDER = Object.keys(CITIES);

function setup() {
  if (window.SEED_OVERRIDE) SEED = window.SEED_OVERRIDE;
  if (window.CITY_OVERRIDE) CITY = window.CITY_OVERRIDE;
  if (window.PRINT_MODE) { noCanvas(); const g = renderAt(window.PRINT_SCALE || 3); window.OUT_PNG = g.elt.toDataURL('image/png'); window.DONE = true; return; }
  pixelDensity(2); createCanvas(FW * DISPLAY, FH * DISPLAY); noLoop();
}
function draw() { const g = renderAt(DISPLAY * 2); image(g, 0, 0, width, height); g.remove(); }

function renderAt(S) {
  C = CITIES[CITY];
  const g = createGraphics(FW * S, FH * S); g.pixelDensity(1);
  randomSeed(SEED); noiseSeed(SEED);
  g.push(); g.scale(S); g.noStroke();
  g.background(C.sky);
  street(g);
  g.pop();
  grain(g);
  return g;
}

// ---------- colour helpers ----------
const P = (i) => C.palette[i][1];
function shade(hex, k) {            // k<0 darker, k>0 lighter
  const c = color(hex); const t = k < 0 ? 0 : 255; const a = abs(k);
  return color(lerp(red(c), t, a), lerp(green(c), t, a), lerp(blue(c), t, a));
}

// ---------- the street ----------
function street(g) {
  // the sun: the one shared motif of the series
  g.fill(C.sun); g.circle(random(0.18, 0.82) * FW, random(150, 260), random(150, 210));
  const gen = { charleston: charlestonHouse, amsterdam: amsterdamHouse, lisbon: lisbonHouse, paris: parisBlock, havana: havanaHouse, jaipur: jaipurHouse }[CITY];
  const widths = { charleston: [170, 240], amsterdam: [120, 165], lisbon: [170, 230], paris: [330, 420], havana: [190, 260], jaipur: [220, 300] }[CITY];
  // lay out houses edge to edge, then scale the row to fit exactly
  const ws = []; let tot = 0;
  while (tot < FW) { const w = random(...widths); ws.push(w); tot += w; }
  const k = FW / tot;
  let x = 0;
  for (let i = 0; i < ws.length; i++) { const w = ws[i] * k; gen(g, x, w, i); x += w; }
  ground(g);
}

function ground(g) {
  if (CITY === 'amsterdam') {                       // canal: water + quay + reflections
    g.fill(P(0)); g.rect(0, GY + 22, FW, FH - GY);
    g.fill(shade(P(4), -0.15)); g.rect(0, GY, FW, 22);
    g.stroke(shade(P(0), 0.18)); g.strokeWeight(1.6);
    for (let y = GY + 34; y < FH; y += 9) for (let x = random(-40, 0); x < FW; x += random(30, 70)) g.line(x, y, x + random(10, 34), y);
    g.noStroke();
  } else if (CITY === 'lisbon') {                   // calçada portuguesa: wave pavement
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

// ---------- shared parts ----------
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

// ---------- 01 Charleston: single houses, shutters, iron, parapets ----------
function charlestonHouse(g, x, w, i) {
  const body = random(C.palette.slice(0, 4))[1], green = P(4), trim = '#F6F1E6';
  const floors = floor(random(3, 5)), fh = random(108, 122), top = GY - floors * fh - 30;
  g.fill(body); g.rect(x, top, w, GY - top);
  g.fill(shade(body, -0.08)); g.rect(x, top, 3, GY - top);          // party-wall seam
  // parapet: flat, stepped or curved
  const pt = random(['flat', 'curved', 'stepped']);
  g.fill(body);
  if (pt === 'curved') g.arc(x + w / 2, top, w * 0.55, 70, PI, TWO_PI);
  if (pt === 'stepped') g.rect(x + w * 0.25, top - 22, w * 0.5, 22);
  cornice(g, x, top + 6, w, trim, 12);
  const bays = w > 205 ? 3 : 2, bw = w / bays, ww = bw * 0.42;
  for (let f = 0; f < floors; f++) {
    const fy = top + 30 + f * fh;
    for (let b = 0; b < bays; b++) {
      const cx = x + bw * b + bw / 2;
      if (f === floors - 1 && b === (bays === 3 ? 1 : 0)) { doorArch(g, cx, ww * 1.15, fh * 0.82, trim, green); continue; }
      const wy = fy + fh * 0.2, wh = fh * 0.64;
      g.fill(trim); g.rect(cx - ww / 2 - 6, wy - 9, ww + 12, 6);         // lintel
      shutters(g, cx - ww / 2, wy, ww, wh, green);
      sash(g, cx - ww / 2, wy, ww, wh, trim, shade(green, 0.1), 2, 4);
      g.fill(trim); g.rect(cx - ww / 2 - 5, wy + wh + 3, ww + 10, 4);    // sill
    }
    if (f === 1 && random() < 0.6) railing(g, x + 10, fy + fh * 0.62, w - 20, fh * 0.2, '#1E1E1C', 'scroll');
  }
}

// ---------- 02 Amsterdam: narrow canal houses with gables ----------
function amsterdamHouse(g, x, w, i) {
  const body = random([P(1), P(1), P(2), shade(P(1), -0.2), P(3)]), white = P(4);
  const floors = floor(random(4, 6)), fh = random(86, 98);
  const top = GY - floors * fh - 12;
  g.fill(body); g.rect(x, top, w, GY - top);
  g.fill(shade(body, -0.15)); g.rect(x + w - 2, top, 2, GY - top);
  // gable
  const gt = random(['step', 'neck', 'bell', 'spout']);
  const gw = w * 0.62, gx = x + (w - gw) / 2, gh = random(90, 130);
  g.fill(body);
  if (gt === 'step') { const n = 4; for (let s = 0; s < n; s++) { const sw = w - (w - gw * 0.55) * (s + 1) / n; g.rect(x + (w - sw) / 2, top - gh * (s + 1) / n, sw, gh / n + 1); g.fill(white); g.rect(x + (w - sw) / 2 - 2, top - gh * (s + 1) / n, sw + 4, 3); g.fill(body); } }
  else if (gt === 'neck') { g.rect(gx, top - gh, gw, gh); g.triangle(gx, top - gh, gx + gw, top - gh, gx + gw / 2, top - gh - 26); g.fill(white); g.arc(gx, top, 46, 64, PI, PI * 1.5); g.arc(gx + gw, top, 46, 64, PI * 1.5, TWO_PI); }
  else if (gt === 'bell') { g.beginShape(); g.vertex(x + 4, top); g.bezierVertex(x + 4, top - gh * 0.5, gx, top - gh * 0.6, gx + 8, top - gh); g.vertex(gx + gw - 8, top - gh); g.bezierVertex(x + w - gw * 0.2, top - gh * 0.6, x + w - 4, top - gh * 0.5, x + w - 4, top); g.endShape(CLOSE); g.fill(white); g.rect(gx + 4, top - gh - 6, gw - 8, 6); }
  else { g.triangle(x, top, x + w, top, x + w / 2, top - gh * 0.9); g.fill(white); g.rect(x + w / 2 - 14, top - gh * 0.9 + 18, 28, 4); }
  // hoist beam
  g.fill(P(2)); g.rect(x + w / 2 - 3, top - gh * 0.55, 6, 28); g.rect(x + w / 2 - 2, top - gh * 0.55 + 24, 4, 16);
  // attic window in the gable
  sash(g, x + w / 2 - 12, top - gh * 0.38, 24, 32, white, shade(P(0), -0.3), 2, 2);
  const bays = w > 150 ? 3 : 2, bw = (w - 16) / bays;
  for (let f = 0; f < floors; f++) {
    const fy = top + 12 + f * fh;
    for (let b = 0; b < bays; b++) {
      const wx = x + 8 + bw * b + bw * 0.12, ww = bw * 0.76;
      if (f === floors - 1 && b === 0) { g.fill(white); g.rect(wx - 3, fy + fh * 0.12 - 3, ww + 6, fh * 0.88 + 3); g.fill(P(0)); g.rect(wx, fy + fh * 0.12, ww, fh * 0.88); continue; }
      sash(g, wx, fy + fh * 0.14, ww, fh * 0.7, white, shade(P(0), -0.35), 2, 4);
    }
  }
}

// ---------- 03 Lisbon: azulejo fronts, iron balconies, tile eaves ----------
function lisbonHouse(g, x, w, i) {
  const tiled = random() < 0.55;
  const body = tiled ? P(1) : random([P(2), P(3), shade(P(4), 0.2), '#E9B9A6']);
  const floors = floor(random(3, 5)), fh = random(104, 118), top = GY - floors * fh - 24;
  g.fill(body); g.rect(x, top, w, GY - top);
  if (tiled) {                                       // azulejo pattern: quatrefoil on a 22-unit grid
    const s = 20; clipR(g, x, top, w, GY - top);
    for (let yy = top + 24; yy < GY; yy += s) for (let xx = x; xx < x + w; xx += s) {
      g.fill(P(0));
      g.circle(xx, yy, 11);                                         // quarter circles meet at the corners
      g.push(); g.translate(xx + s / 2, yy + s / 2);
      for (let r = 0; r < 4; r++) { g.ellipse(0, -5, 4.2, 8); g.rotate(HALF_PI); }   // four-petal flower
      g.fill(P(1)); g.circle(0, 0, 3); g.pop();
      g.stroke(shade(P(0), 0.55)); g.strokeWeight(0.5); g.noFill(); g.rect(xx, yy, s, s); g.noStroke();
    }
    unclip(g);
  }
  // corner pilasters + terracotta eave
  g.fill(P(1)); g.rect(x, top, 7, GY - top); g.rect(x + w - 7, top, 7, GY - top);
  g.fill(P(3)); g.rect(x - 4, top - 14, w + 8, 16); g.fill(shade(P(3), -0.2)); for (let k = x - 4; k < x + w + 4; k += 10) g.rect(k, top - 14, 5, 16, 3);
  const bays = w > 200 ? 3 : 2, bw = w / bays, ww = bw * 0.46;
  for (let f = 0; f < floors; f++) {
    const fy = top + 24 + f * fh;
    for (let b = 0; b < bays; b++) {
      const cx = x + bw * b + bw / 2;
      if (f === floors - 1 && b === 0) { g.fill(P(1)); g.rect(cx - ww / 2 - 7, GY - fh * 0.85 - 7, ww + 14, fh * 0.85 + 7); g.fill(P(4)); g.rect(cx - ww / 2, GY - fh * 0.85, ww, fh * 0.85); continue; }
      const wy = fy + fh * 0.12, wh = fh * 0.76;
      g.fill(P(1)); g.rect(cx - ww / 2 - 7, wy - 7, ww + 14, wh + 7);          // stone surround
      sash(g, cx - ww / 2, wy, ww, wh, '#F6F3EC', shade(P(4), -0.35), 2, 3);
      if (f > 0 && f < floors - 1) { g.fill(shade(P(1), -0.2)); g.rect(cx - ww / 2 - 10, wy + wh - 2, ww + 20, 5); railing(g, cx - ww / 2 - 8, wy + wh * 0.62, ww + 16, wh * 0.36, '#262626'); }
    }
  }
}

// ---------- 04 Paris: Haussmann block ----------
function parisBlock(g, x, w, i) {
  const stone = P(0), zinc = P(1), iron = P(2);
  const fh = 92, floors = 5, base = GY - fh * 1.15, top = base - floors * fh;
  g.fill(stone); g.rect(x, top, w, GY - top);
  g.fill(shade(stone, -0.08)); for (let yy = top + 20; yy < GY; yy += 18) g.rect(x, yy, w, 1.2);   // ashlar courses
  g.fill(shade(stone, -0.1)); g.rect(x + w - 3, top, 3, GY - top);
  // mansard + dormers + chimneys
  const mh = 90;
  g.fill(zinc); g.quad(x, top, x + w, top, x + w - 26, top - mh, x + 26, top - mh);
  g.fill(shade(zinc, -0.2)); g.rect(x + 26, top - mh - 6, w - 52, 6);
  for (let k = 0; k < 3; k++) { const cx = x + 40 + random(w - 80); g.fill(shade(stone, -0.15)); g.rect(cx, top - mh - 36, 22, 36); g.fill('#B0503B'); for (let p = 0; p < 3; p++) g.rect(cx + 2 + p * 7, top - mh - 44, 4, 8); }
  cornice(g, x, top - 2, w, shade(stone, 0.2), 12);
  const bays = floor(w / 72), bw = w / bays, ww = bw * 0.48;
  for (let b = 0; b < bays; b++) {                                      // dormers
    const cx = x + bw * b + bw / 2; if (cx < x + 40 || cx > x + w - 40) continue;
    g.fill(stone); g.rect(cx - 15, top - 62, 30, 46, 15, 15, 0, 0); g.fill(shade(zinc, -0.4)); g.rect(cx - 9, top - 54, 18, 36, 9, 9, 0, 0);
  }
  for (let f = 0; f < floors; f++) {
    const fy = top + 10 + f * fh;
    for (let b = 0; b < bays; b++) {
      const cx = x + bw * b + bw / 2, wy = fy + fh * 0.14, wh = fh * (f === 0 ? 0.78 : 0.68);
      g.fill(shade(stone, 0.18)); g.rect(cx - ww / 2 - 6, wy - 10, ww + 12, 7);             // pediment-lite
      sash(g, cx - ww / 2, wy, ww, wh, '#EFE9DD', shade(P(3), -0.25), 2, 3);
    }
    if (f === 0 || f === 3) { g.fill(shade(stone, -0.12)); g.rect(x, fy + fh * 0.84, w, 6); railing(g, x + 4, fy + fh * 0.58, w - 8, fh * 0.26, iron, 'scroll'); }
  }
  // ground floor: shopfronts with awnings
  for (let b = 0; b < bays; b += 2) {
    const sx = x + bw * b + 8, sw = min(bw * 2 - 16, x + w - sx - 8);
    g.fill(shade(P(3), -0.3)); g.rect(sx, base + 22, sw, GY - base - 22);
    g.fill(P(4)); g.quad(sx - 6, base + 20, sx + sw + 6, base + 20, sx + sw + 16, base + 52, sx - 16, base + 52);
    g.fill(shade(P(4), 0.25)); for (let k = sx - 10; k < sx + sw + 10; k += 16) g.quad(k, base + 52, k + 8, base + 52, k + 8, base + 58, k, base + 58);
  }
}

// ---------- 05 Havana: arcades, louvered doors, faded colour ----------
function havanaHouse(g, x, w, i) {
  const body = random(C.palette.slice(0, 4))[1], white = P(4);
  const floors = floor(random(2, 4)), fh = random(130, 150), arc = 150, top = GY - arc - floors * fh - 20;
  g.fill(body); g.rect(x, top, w, GY - top);
  // sun-faded patches
  clipR(g, x, top, w, GY - top - arc);
  for (let k = 0; k < 7; k++) { g.fill(shade(body, random(0.06, 0.16))); g.ellipse(x + random(w), top + random(GY - top - arc), random(50, 110), random(24, 60)); }
  unclip(g);
  g.fill(white); g.rect(x - 4, top, w + 8, 12); g.rect(x - 4, top + 12, w + 8, 4);
  g.fill(body); g.rect(x + w * 0.3, top - 26, w * 0.4, 26, 10, 10, 0, 0);
  // arcade
  const n = max(2, round(w / 90)), aw = w / n;
  for (let k = 0; k < n; k++) {
    const ax = x + k * aw + 10, aww = aw - 20;
    g.fill(shade(body, -0.45)); g.rect(ax, GY - arc + 22, aww, arc - 22, aww / 2, aww / 2, 0, 0);
    g.fill(shade(body, -0.25)); g.rect(ax + aww * 0.3, GY - arc * 0.55, aww * 0.4, arc * 0.55, aww * 0.2, aww * 0.2, 0, 0);   // doorway in shade
  }
  g.fill(white); g.rect(x, GY - arc - 6, w, 6);
  const bays = w > 220 ? 3 : 2, bw = w / bays, ww = bw * 0.5;
  for (let f = 0; f < floors; f++) {
    const fy = top + 20 + f * fh;
    for (let b = 0; b < bays; b++) {
      const cx = x + bw * b + bw / 2, wy = fy + fh * 0.16, wh = fh * 0.74;
      g.fill(white); g.rect(cx - ww / 2 - 7, wy - 7, ww + 14, wh + 7, ww / 2 + 7, ww / 2 + 7, 0, 0);
      g.fill(random([P(0), shade(P(0), -0.2), '#2E6E8E'])); g.rect(cx - ww / 2, wy, ww, wh, ww / 2, ww / 2, 0, 0);
      // vitral (stained glass fan) + louvers
      const fan = [P(1), P(2), P(3), white];
      for (let s = 0; s < 4; s++) { g.fill(fan[s]); g.arc(cx, wy + ww / 2, ww - 8, ww - 8, PI + s * PI / 4, PI + (s + 1) * PI / 4, PIE); }
      g.stroke(shade(P(0), 0.3)); g.strokeWeight(1);
      for (let yy = wy + ww / 2 + 6; yy < wy + wh; yy += 5) g.line(cx - ww / 2 + 3, yy, cx + ww / 2 - 3, yy);
      g.line(cx, wy + ww / 2, cx, wy + wh); g.noStroke();
      railing(g, cx - ww / 2 - 8, wy + wh * 0.66, ww + 16, wh * 0.34, '#2A2A2A');
    }
  }
}

// ---------- 06 Jaipur: pink facades, white line ornament, jharokhas ----------
function jaipurHouse(g, x, w, i) {
  const body = random([P(0), P(0), P(4), shade(P(0), 0.08)]), white = P(1);
  const floors = floor(random(3, 5)), fh = random(108, 122), top = GY - floors * fh - 30;
  g.fill(body); g.rect(x, top, w, GY - top);
  // crenellated parapet + chhatri
  g.fill(body); for (let k = x; k < x + w; k += 22) g.rect(k + 3, top - 16, 14, 16, 7, 7, 0, 0);
  if (random() < 0.6) { const cx = x + w / 2; g.fill(body); g.rect(cx - 30, top - 46, 60, 30); g.fill(white); g.arc(cx, top - 46, 70, 54, PI, TWO_PI); g.fill(P(2)); g.circle(cx, top - 76, 8); }
  g.stroke(white); g.strokeWeight(1.6); g.noFill(); g.rect(x + 8, top + 6, w - 16, GY - top - 14);   // white line border
  g.noStroke();
  const bays = w > 260 ? 3 : 2, bw = w / bays, ww = bw * 0.48;
  for (let f = 0; f < floors; f++) {
    const fy = top + 28 + f * fh;
    for (let b = 0; b < bays; b++) {
      const cx = x + bw * b + bw / 2;
      if (f === floors - 1 && b === 0) { g.fill(P(4)); g.rect(cx - ww * 0.6, GY - fh * 0.85, ww * 1.2, fh * 0.85, ww * 0.6, ww * 0.6, 0, 0); g.fill(P(2)); g.rect(cx - ww * 0.6, GY - 10, ww * 1.2, 10); continue; }
      const jh = random() < 0.45 && f < floors - 1;           // projecting jharokha
      const wy = fy + fh * 0.14, wh = fh * 0.72;
      if (jh) {
        g.fill(shade(body, 0.12)); g.rect(cx - ww / 2 - 12, wy - 6, ww + 24, wh + 18);
        g.fill(white); g.arc(cx, wy - 6, ww + 30, 40, PI, TWO_PI); g.fill(P(2)); g.circle(cx, wy - 26, 6);
        g.fill(shade(body, -0.05)); g.rect(cx - ww / 2 - 16, wy + wh + 6, ww + 32, 8);
        for (let k = 0; k < 4; k++) { g.fill(white); g.triangle(cx - ww / 2 - 10 + k * (ww + 20) / 3, wy + wh + 14, cx - ww / 2 - 4 + k * (ww + 20) / 3, wy + wh + 14, cx - ww / 2 - 7 + k * (ww + 20) / 3, wy + wh + 26); }
      }
      // cusped arch opening with jali lattice
      g.fill(white); g.rect(cx - ww / 2 - 4, wy - 4, ww + 8, wh + 4, ww / 2 + 4, ww / 2 + 4, 0, 0);
      g.fill(shade(P(4), -0.25)); g.rect(cx - ww / 2, wy, ww, wh, ww / 2, ww / 2, 0, 0);
      clipR(g, cx - ww / 2, wy, ww, wh, [ww / 2, ww / 2, 0, 0]);
      g.stroke(shade(P(3), 0.1)); g.strokeWeight(0.9);
      for (let d = -wh; d < ww + wh; d += 6) { g.line(cx - ww / 2 + d, wy, cx - ww / 2 + d - wh, wy + wh); g.line(cx - ww / 2 + d - wh, wy, cx - ww / 2 + d, wy + wh); }
      g.noStroke(); unclip(g);
      g.fill(white); g.rect(cx - ww / 2 - 6, wy + wh, ww + 12, 4);
    }
  }
}

// ---------- print texture ----------
function grain(g) {
  g.loadPixels();
  const px = g.pixels, n = px.length;
  for (let k = 0; k < n; k += 4) {
    const j = (Math.random() - 0.5) * 12;
    px[k] += j; px[k + 1] += j; px[k + 2] += j;
  }
  g.updatePixels();
}

function mousePressed() { SEED = floor(random(10000)); redraw(); }
function keyPressed() {
  const i = parseInt(key); if (i >= 1 && i <= 6) { CITY = ORDER[i - 1]; redraw(); }
  if (key === 'n' || key === 'N') mousePressed();
  if (key === 's' || key === 'S') saveCanvas('facades-' + CITY + '-' + SEED, 'png');
  if (key === 'p' || key === 'P') save(renderAt(3), 'facades-' + CITY + '-' + SEED + '-print.png');
}
