"""Build the FAÇADES site: plain HTML files that work on GitHub Pages and
straight from the folder (double-click index.html), with no server or build step
for the reader.

    python3 tools/build.py

Reads data/site.json (shop settings, prices, Shopify variant ids, the six prints)
and writes index.html, sketch/, process/, presentation/, shop/ and 404.html.
Edit the data or the templates below, then run it again.
"""
import html
import json
import os

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = json.load(open(os.path.join(ROOT_DIR, "data", "site.json"), encoding="utf-8"))
SHOP = DATA["shop"]
PRINTS = DATA["prints"]
E = html.escape

COURSE = "ARGD 4190 · Final project"
AUTHOR = "Dylan Riegert"
TERM = "Fall 2026"
SITE_DESC = ("FAÇADES: a generative brand identity in p5.js. One sketch draws a street for six cities, "
             "Charleston, Amsterdam, Lisbon, Paris, Havana and Jaipur, as a series of 11 × 17 posters.")


def write(rel, text):
    path = os.path.join(ROOT_DIR, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)
    print("✓", rel)


def price(p):
    return p["variants"][0]["price"]


def dots(p):
    return "".join(f'<i style="--c: {c["hex"]};"></i>' for c in p["palette"])


# ---------------------------------------------------------------- layout

NAV = [("project", "Deliverables", "index.html#project"),
       ("sketch", "Sketch", "sketch/index.html"),
       ("process", "Process", "process/index.html"),
       ("presentation", "Presentation", "presentation/index.html"),
       ("shop", "Shop", "shop/index.html")]


def page(r, *, title, body, nav="", desc=SITE_DESC, image="assets/img/posters/charleston.jpg",
         scripts=(), sketch=False, cart=True, head_extra=""):
    """r = path back to the site root from this page ('' or '../')."""
    full_title = f"{title} — FAÇADES" if title else "FAÇADES — Six cities and the colours they are built from"
    links = "".join(
        f'<li><a href="{r}{href}"{" aria-current=page" if key == nav else ""}>{label}</a></li>'
        for key, label, href in NAV)
    cart_btn = ('<li><button class="cart-toggle" type="button" data-cart-open aria-controls="cart" aria-expanded="false">'
                'Cart <span class="cart-count" data-cart-count>0</span></button></li>') if SHOP["status"] != "closed" else ""
    shop_js = {"status": SHOP["status"], "domain": SHOP["shopify_domain"], "token": SHOP["storefront_token"],
               "apiVersion": SHOP["api_version"], "currency": SHOP["currency"], "email": SHOP["contact_email"],
               "instagram": SHOP["instagram"]}
    sketch_tags = (f'<script src="{r}assets/vendor/p5.min.js" defer></script>\n'
                   f'<script src="{r}sketch/sketch.js" defer></script>\n') if sketch else ""
    extra = "".join(f'<script src="{r}{s}" defer></script>\n' for s in scripts)
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(full_title)}</title>
<meta name="description" content="{E(desc)}">
<meta name="author" content="{AUTHOR}">
<meta property="og:title" content="{E(full_title)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="{SHOP['pages']}{image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F4F0E5">
<link rel="icon" href="{r}assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{r}assets/css/site.css">
<script>document.documentElement.classList.add("js"); window.ROOT = "{r}"; window.SHOP = {json.dumps(shop_js)};</script>
{head_extra}</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<div class="course-strip"><div class="wrap"><span><strong>{COURSE}</strong><span class="cs-long"> · Generative brand identity in p5.js · {AUTHOR} · {TERM}</span></span><a href="{r}index.html#project">View the deliverables →</a></div></div>
<header class="site-header" data-header>
  <div class="site-nav">
    <a class="wordmark" href="{r}index.html" aria-label="FAÇADES, home"><svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="12" width="7" height="15" fill="#E9AFA3"/><rect x="12.5" y="8" width="7" height="19" fill="#A9C7D8"/><rect x="20" y="13" width="7" height="14" fill="#F2D58E"/><circle cx="24" cy="7" r="3" fill="#E8A48F"/><rect x="4" y="27" width="24" height="1.6" fill="currentColor"/></svg><strong>FAÇADES</strong><span>Six cities, one system</span></a>
    <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Primary"><ul class="nav-links">{links}{cart_btn}</ul></nav>
  </div>
</header>
<main id="main">
{body}
</main>
{footer(r)}
{cart_drawer(r) if cart and SHOP["status"] != "closed" else ""}
{sketch_tags}<script src="{r}assets/js/site.js" defer></script>
{'<script src="' + r + 'assets/js/cart.js" defer></script>' if cart and SHOP["status"] != "closed" else ""}
{extra}</body>
</html>
"""


def footer(r):
    contact = (f'<li><a href="mailto:{E(SHOP["contact_email"])}">Email</a></li>' if SHOP["contact_email"] else "")
    return f"""<footer class="site-footer">
  <div class="footer-grid">
    <div><h2>Six cities and the colours they are built from.</h2></div>
    <div><h3>The project</h3><ul class="clean" style="list-style:none;padding:0">
      <li><a href="{r}sketch/index.html">Live p5.js sketch</a></li>
      <li><a href="{r}poster/FACADES_01_Charleston_11x17.pdf">Poster, 11 × 17 PDF</a></li>
      <li><a href="{r}presentation/index.html">Presentation</a></li>
      <li><a href="{r}process/index.html">Process</a></li>
      <li><a href="{r}index.html#credits">Credits &amp; sources</a></li></ul></div>
    <div><h3>Shop</h3><ul style="list-style:none;padding:0">
      <li><a href="{r}shop/index.html">All six prints</a></li>
      <li><a href="{r}shop/info.html">Shipping &amp; returns</a></li>
      <li><a href="{r}shop/info.html#printing">Paper &amp; printing</a></li></ul></div>
    <div><h3>{AUTHOR}</h3><ul style="list-style:none;padding:0">
      <li><a href="{SHOP['portfolio']}" rel="noopener">Portfolio</a></li>
      <li><a href="https://www.instagram.com/{SHOP['instagram']}/" rel="noopener">Instagram</a></li>
      {contact}<li><a href="{SHOP['repo']}" rel="noopener">Code on GitHub</a></li></ul></div>
  </div>
  <div class="footer-meta"><p>© 2026 {AUTHOR} · {COURSE} · University of Georgia</p><p>Drawn with <a href="https://p5js.org">p5.js</a>. Set in Instrument Serif and Inter.</p></div>
</footer>"""


def cart_drawer(r):
    return f"""<div class="cart-scrim" data-cart-close hidden></div>
<aside class="cart" id="cart" aria-label="Your cart" aria-hidden="true" tabindex="-1">
  <header class="cart-head"><h2>Your cart</h2><button class="cart-close" type="button" data-cart-close aria-label="Close cart">Close</button></header>
  <div class="cart-body">
    <ul class="cart-lines" data-cart-lines></ul>
    <div class="cart-empty" data-cart-empty><p>Nothing here yet.</p><a class="text-link" href="{r}shop/index.html">Browse the prints →</a></div>
  </div>
  <footer class="cart-foot" data-cart-foot>
    <p class="cart-subtotal"><span>Subtotal</span><strong data-cart-subtotal>$0</strong></p>
    <p class="cart-note">Shipping and tax are calculated at checkout.</p>
    <button class="button button--full" type="button" data-cart-checkout>Check out</button>
    <p class="cart-status" data-cart-status role="status" aria-live="polite"></p>
  </footer>
</aside>"""


def print_card(p, r):
    price_txt = "Soon" if SHOP["status"] == "closed" else f"${price(p)}"
    return f"""<a class="print-card reveal" href="{r}shop/{p['city']}.html" style="--sky: {p['sky']};">
  <div class="print-card-media"><span class="print-no">No. {p['number']}</span>
    <img src="{r}assets/img/posters/{p['city']}-thumb.jpg" width="550" height="850" loading="lazy" alt="FAÇADES No. {p['number']}, {p['name']} poster"></div>
  <div class="print-card-text"><h3>{p['name']}</h3><span class="price">{price_txt}</span>
    <p>No. {p['number']} · {p['coords']}</p><span class="dots" aria-hidden="true">{dots(p)}</span></div>
</a>"""


def credits_block(r):
    return f"""<section class="section wrap" id="credits" aria-labelledby="credits-title">
  <div class="credits">
    <div class="reveal">
      <span class="index-no">06 · Credits</span>
      <h2 class="h-lg" id="credits-title">Credits, sources &amp; licenses</h2>
      <p class="lede" style="margin-top:20px">Everything this project is built on is open source, and every image in it was made by the sketch. No stock photos or mockup templates.</p>
    </div>
    <div class="reveal">
      <ul class="credit-list">
        <li><span><a href="https://p5js.org">p5.js</a> 1.11.3</span><span>Processing Foundation · LGPL 2.1. Draws every poster, print file and video. A copy is in <code>assets/vendor/</code>.</span></li>
        <li><span><a href="http://www.generative-gestaltung.de/">Generative Design</a></span><span>Benedikt Gross, Hartmut Bohnacker, Julia Laub, Claudius Lazzeroni. The reference for rule-based composition and parameterised grids.</span></li>
        <li><span><a href="https://github.com/Instrument/instrument-serif">Instrument Serif</a></span><span>Instrument · SIL Open Font License 1.1. City names and headings.</span></li>
        <li><span><a href="https://rsms.me/inter/">Inter</a></span><span>Rasmus Andersson · SIL Open Font License 1.1. Labels and body text.</span></li>
        <li><span>Architecture</span><span>Rainbow Row (Charleston), the Herengracht (Amsterdam), Alfama (Lisbon), the Haussmann boulevards (Paris), Habana Vieja (Havana), Hawa Mahal and the Pink City (Jaipur). Drawn from general knowledge of the styles, not traced from photos.</span></li>
        <li><span>Coordinates &amp; seed years</span><span>Public city-centre coordinates; founding and rebuilding years from each city’s history (Charleston 1670, Amsterdam 1275, Lisbon 1755, Paris 1853, Havana 1519, Jaipur 1727).</span></li>
      </ul>
      <p class="ai-note"><strong>On AI assistance.</strong> The sketch code, city grammars and mockup scenes were developed with help from an AI coding assistant (Claude), directed, reviewed and edited by me. The concept, the art direction, the choices about every city and every revision are mine.</p>
    </div>
  </div>
</section>"""


# ---------------------------------------------------------------- landing page

def landing():
    r = ""
    char = PRINTS[0]
    tabs = "".join(f'<button type="button" data-city-button="{p["city"]}" aria-pressed="{str(i == 0).lower()}">{p["name"]}</button>'
                   for i, p in enumerate(PRINTS))
    cards = "".join(print_card(p, r) for p in PRINTS)
    fan = "".join(f'<a href="shop/{p["city"]}.html" aria-label="{p["name"]} print"><img src="assets/img/posters/{p["city"]}-thumb.jpg" width="550" height="850" loading="lazy" alt=""></a>' for p in PRINTS)
    body = f"""
<section class="hero wrap" aria-labelledby="hero-title">
  <div class="hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">{COURSE} · Generative brand identity</p>
      <h1 class="display" id="hero-title">Façades</h1>
      <p class="hero-sub">Six cities and the colours they are built from.</p>
      <p class="lede">One p5.js system draws a street for Charleston, Amsterdam, Lisbon, Paris, Havana and Jaipur. The layout never changes. Each city brings its own architecture and five colours taken from the place, and every street is generated from a seed: a year in the city’s history.</p>
      <div class="button-row">
        <a class="button" href="sketch/index.html">Open the live sketch</a>
        <a class="button button--ghost" href="#project">See the deliverables</a>
      </div>
      <dl class="hero-facts">
        <div><dt>Designer</dt><dd>{AUTHOR}</dd></div>
        <div><dt>Course</dt><dd>ARGD 4190, {TERM}</dd></div>
        <div><dt>Tools</dt><dd>p5.js, Instrument Serif, Inter</dd></div>
      </dl>
    </div>
    <div>
      <div class="stage" data-sky style="--sky: {char['sky']};">
        <div class="stage-poster">
          <img src="assets/img/posters/charleston.jpg" width="1100" height="1700" alt="FAÇADES No. 01, Charleston: a generated street of Rainbow Row houses with the city’s five-colour palette.">
          <div class="sketch-host" id="facades" data-city="charleston" data-animate="load" data-duration="3400" data-cycle data-click aria-label="Live poster: click for a new street"></div>
        </div>
      </div>
      <div class="stage-caption"><span>Drawn live by <code>sketch.js</code>. <button type="button" data-new-street>Click for a new street ↻</button></span><span class="muted" data-readout-no>No. 01 / 06</span></div>
      <div class="city-tabs" style="margin-top:14px" role="group" aria-label="Choose a city">{tabs}</div>
    </div>
  </div>
</section>

<section class="section wrap" id="project" aria-labelledby="project-title" style="padding-top:0">
  <div class="section-head reveal">
    <div><p class="eyebrow">The final project</p><h2 class="h-xl" id="project-title">Everything for the brief, in one place</h2></div>
    <p class="lede">A p5.js generative brand identity, an 11 × 17 print poster, and a presentation of the idea, the process and the mockups. Every file below opens straight from this site or the repository.</p>
  </div>
  <div class="deliverables">
    <a class="deliverable reveal" href="sketch/index.html">
      <div class="deliverable-media" style="--tint:#DCDDD6"><img src="assets/img/posters/amsterdam-detail.jpg" alt="" loading="lazy"></div>
      <div class="deliverable-body"><p class="eyebrow"><span>01 · Code</span><span>p5.js</span></p><h3>The live sketch</h3>
        <p>One sketch, six cities. Switch city, roll a new street, watch it build, and export a 300 dpi print file.</p>
        <span class="deliverable-links"><span class="text-link">Open the sketch →</span></span></div>
    </a>
    <a class="deliverable reveal" href="poster/FACADES_01_Charleston_11x17.pdf">
      <div class="deliverable-media deliverable-media--poster" style="--tint:{char['sky']}"><img src="assets/img/posters/charleston-thumb.jpg" alt="" loading="lazy"></div>
      <div class="deliverable-body"><p class="eyebrow"><span>02 · Print</span><span>11 × 17 in</span></p><h3>The poster</h3>
        <p>No. 01, Charleston, the printed hero. Trim-size PDF, plus a 13 × 19 sheet with bleed and crop marks.</p>
        <span class="deliverable-links"><span class="text-link">11 × 17 PDF →</span></span></div>
    </a>
    <a class="deliverable reveal" href="presentation/index.html">
      <div class="deliverable-media" style="--tint:#22352D"><img src="presentation/slides/slide-01.jpg" alt="" loading="lazy"></div>
      <div class="deliverable-body"><p class="eyebrow"><span>03 · Deck</span><span>15 slides</span></p><h3>The presentation</h3>
        <p>Idea, iteration and process with sketch links, the final system, the poster, mockups and credits.</p>
        <span class="deliverable-links"><span class="text-link">View the deck →</span></span></div>
    </a>
    <a class="deliverable reveal" href="process/index.html">
      <div class="deliverable-media"><img src="mockups/charleston-before-after.jpg" alt="" loading="lazy"></div>
      <div class="deliverable-body"><p class="eyebrow"><span>04 · Process</span><span>7 steps</span></p><h3>How it got here</h3>
        <p>Two directions left behind, six city grammars, the first pass, and the redraw that took the art to print quality.</p>
        <span class="deliverable-links"><span class="text-link">Read the process →</span></span></div>
    </a>
    <a class="deliverable reveal" href="#mockups">
      <div class="deliverable-media"><img src="mockups/mockup-wall.jpg" alt="" loading="lazy"></div>
      <div class="deliverable-body"><p class="eyebrow"><span>05 · Mockups</span><span>4 formats</span></p><h3>The identity in use</h3>
        <p>The series on a wall, a canvas tote, a postcard set and animated posters for social.</p>
        <span class="deliverable-links"><span class="text-link">See the mockups →</span></span></div>
    </a>
    <a class="deliverable reveal" href="#credits">
      <div class="deliverable-media" style="--tint:#F2EEE4"><img src="assets/img/posters/lisbon-detail.jpg" alt="" loading="lazy"></div>
      <div class="deliverable-body"><p class="eyebrow"><span>06 · Sources</span><span>Open source</span></p><h3>Credits &amp; licenses</h3>
        <p>p5.js, the typefaces, the references behind each city, and how AI assistance was used.</p>
        <span class="deliverable-links"><span class="text-link">Read the credits →</span></span></div>
    </a>
  </div>
</section>

<section class="section wrap" aria-labelledby="idea-title" style="padding-top:0">
  <div class="idea">
    <div class="reveal">
      <span class="index-no">01 · The idea</span>
      <h2 class="big-quote" id="idea-title">Every city has a face. You can tell where you are from <em>a single street.</em></h2>
    </div>
    <div class="prose reveal">
      <p>Charleston’s shutters, Amsterdam’s gables, Lisbon’s tiles. FAÇADES is a poster series and identity built on that idea. One p5.js system draws a street for each city. The layout, the type and the structure never change. What changes is the city’s <strong>grammar</strong>, how its houses are built, and its <strong>palette</strong>, five colours taken from the place and named after it.</p>
      <ul class="principles">
        <li><b>01</b><span>One system and one layout, so six posters read as one identity.</span></li>
        <li><b>02</b><span>Each city gets its own architecture and colour, so every poster has its own personality.</span></li>
        <li><b>03</b><span>Every street is generated. The seed is a year from the city’s history, so the poster’s street only exists in that city.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section wrap" aria-labelledby="system-title" style="padding-top:0">
  <div class="anatomy">
    <div class="anatomy-poster reveal">
      <img src="assets/img/posters/charleston.jpg" width="1100" height="1700" loading="lazy" alt="The Charleston poster, with its five parts numbered.">
      <span class="pin" style="left:0;top:3.6%">1</span>
      <span class="pin" style="left:0;top:10%">2</span>
      <span class="pin" style="left:0;top:48%">3</span>
      <span class="pin" style="left:0;top:82.5%">4</span>
      <span class="pin" style="left:0;top:96.4%">5</span>
    </div>
    <div class="reveal">
      <span class="index-no">02 · The identity system</span>
      <h2 class="h-lg" id="system-title">One format, five parts</h2>
      <ol class="anatomy-list" style="margin-top:28px">
        <li><div><strong>Header</strong><p>Series name, number out of six and GPS coordinates. Data as the city’s address.</p></div></li>
        <li><div><strong>City name</strong><p>Instrument Serif Italic, as large as the name allows. The one expressive type moment.</p></div></li>
        <li><div><strong>The street</strong><p>Generated from the city’s grammar, with one light source, real materials, a landmark in the haze and street life in front.</p></div></li>
        <li><div><strong>Palette strip</strong><p>Five swatches named after the landscape, Rainbow Row coral to Hawa Mahal rose, with hex values. The key to the image.</p></div></li>
        <li><div><strong>Colophon</strong><p>The seed and why. Charleston is seed 1670, the year it was founded.</p></div></li>
      </ol>
      <div class="specimen">
        <div><b style="font:italic 400 2.6rem/1 var(--serif)">Aa</b><span>Instrument Serif Italic</span></div>
        <div><b style="font:500 2.2rem/1.15 var(--sans)">Aa</b><span>Inter</span></div>
        <div><b style="height:2.6rem;margin-bottom:8px;background:var(--paper);border:1px solid var(--line)"></b><span>Paper #F4F0E5</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section wrap" id="series" aria-labelledby="series-title" style="padding-top:0">
  <div class="section-head reveal">
    <div><span class="index-no">03 · The series</span><h2 class="h-xl" id="series-title">Six cities</h2></div>
    <p class="lede">Each one is a print in the shop and a city in the sketch. Click through for the full poster, the palette and the seed.</p>
  </div>
  <div class="print-grid">{cards}</div>
</section>

<section class="section wrap" aria-labelledby="process-title" style="padding-top:0">
  <div class="section-head reveal">
    <div><span class="index-no">04 · Process</span><h2 class="h-xl" id="process-title">From flat to finished</h2></div>
    <div><p class="lede">The first version worked as a system but looked cheap: flat shapes, no light, no life. The redraw added one light source and cast shadows, plaster and glass, a landmark in the haze and life on the street. Drag to compare.</p>
      <p style="margin-top:18px"><a class="text-link" href="process/index.html">The whole process →</a></p></div>
  </div>
  <div class="compare reveal" data-compare style="max-width:860px;margin-inline:auto">
    <img src="process/charleston-v1-flat.jpg" width="1200" height="1260" alt="Version 1 of the Charleston street: flat pastel houses with no shading.">
    <div class="compare-after"><img src="process/charleston-v2-final.jpg" width="1200" height="1260" alt="The final Charleston street: light and shadow, St. Michael’s steeple, a palmetto and gas lamps."></div>
    <span class="compare-label compare-label--before">Version 1</span><span class="compare-label compare-label--after">Final</span>
    <span class="compare-handle" aria-hidden="true">⇆</span>
    <input type="range" min="0" max="100" value="50" aria-label="Compare version 1 and the final street">
  </div>
</section>

<section class="section wrap" id="mockups" aria-labelledby="mockups-title" style="padding-top:0">
  <div class="section-head reveal">
    <div><span class="index-no">05 · Mockups</span><h2 class="h-xl" id="mockups-title">The identity in use</h2></div>
    <p class="lede">Built from the real print files: the series framed on a wall, a canvas tote, a postcard set, and posters that build themselves for social.</p>
  </div>
  <div class="mockups">
    <figure class="is-wide reveal"><img src="mockups/mockup-wall.jpg" width="1920" height="1080" loading="lazy" alt="The six FAÇADES posters framed in a row on a gallery wall."><figcaption>Mockup 01 · The series, six cities on one wall.</figcaption></figure>
    <figure class="reveal"><img src="mockups/mockup-tote.jpg" width="1920" height="1080" loading="lazy" alt="A natural canvas tote printed with the Charleston street."><figcaption>Mockup 02 · Canvas tote, one city per bag.</figcaption></figure>
    <figure class="reveal"><img src="mockups/mockup-cards.jpg" width="1920" height="1080" loading="lazy" alt="A set of six FAÇADES postcards with a dark green sleeve."><figcaption>Mockup 03 · Postcard set with sleeve.</figcaption></figure>
    <figure class="is-third reveal"><video src="mockups/videos/FACADES_series_reel_4x5.mp4" poster="assets/img/posters/paris.jpg" muted loop playsinline autoplay preload="metadata" aria-label="Reel: each poster building itself, city after city."></video><figcaption>Motion · Series reel, 4:5 for Instagram.</figcaption></figure>
    <figure class="is-third reveal"><video src="mockups/videos/FACADES_03_lisbon_4x5.mp4" poster="assets/img/posters/lisbon.jpg" muted loop playsinline autoplay preload="metadata" aria-label="The Lisbon poster building itself."></video><figcaption>Motion · No. 03 Lisbon builds itself.</figcaption></figure>
    <figure class="is-third reveal"><video src="mockups/videos/FACADES_05_havana_4x5.mp4" poster="assets/img/posters/havana.jpg" muted loop playsinline autoplay preload="metadata" aria-label="The Havana poster building itself."></video><figcaption>Motion · No. 05 Havana builds itself.</figcaption></figure>
  </div>
</section>

<section class="wrap" aria-labelledby="band-title">
  <div class="band reveal">
    <div>
      <p class="eyebrow">The shop</p>
      <h2 class="display" id="band-title">Take a street home.</h2>
      <p>Every poster in the series is available as an archival matte print, 11 × 17 in, printed to order. ${price(char)} each.</p>
      <ul class="band-perks"><li>Archival matte paper</li><li>Fits a standard frame</li><li>Printed to order</li></ul>
      <div class="button-row" style="margin-top:28px"><a class="button" href="shop/index.html">Shop the prints</a><a class="button button--ghost" href="shop/info.html">Shipping &amp; returns</a></div>
    </div>
    <div class="fan">{fan}</div>
  </div>
</section>

{credits_block(r)}
"""
    write("index.html", page(r, title="", body=body, nav="", sketch=True))


# ---------------------------------------------------------------- sketch page

def sketch_page():
    r = "../"
    cities = "".join(
        f'<button type="button" data-city-button="{p["city"]}" aria-pressed="{str(i == 0).lower()}"><i style="--c:{p["palette"][0]["hex"]}"></i>{p["name"]}<kbd>{i + 1}</kbd></button>'
        for i, p in enumerate(PRINTS))
    body = f"""
<div class="wrap" style="padding-top:clamp(20px,3vw,40px)">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">FAÇADES</a><span aria-hidden="true">/</span><span aria-current="page">Live sketch</span></nav>
  <div class="lab">
    <div class="lab-stage" data-sky style="--sky:{PRINTS[0]['sky']}">
      <div class="sketch-host" id="facades" data-url data-keys data-click data-animate="load" data-duration="3400" aria-label="The FAÇADES sketch. Click for a new street."></div>
    </div>
    <aside class="lab-panel" aria-label="Sketch controls">
      <div>
        <p class="eyebrow">01 · p5.js sketch</p>
        <h1 data-readout-name>Charleston</h1>
      </div>
      <dl class="lab-readout">
        <div><dt>Poster</dt><dd data-readout-no>No. 01 / 06</dd></div>
        <div><dt>Seed</dt><dd data-readout-seed>1670</dd></div>
        <div><dt>Location</dt><dd data-readout-coords style="font-size:.8rem">32.7765° N, 79.9311° W</dd></div>
        <div><dt>View</dt><dd data-readout-view>Full poster</dd></div>
      </dl>
      <div class="lab-group"><p>City</p><div class="lab-cities" role="group" aria-label="Choose a city">{cities}</div></div>
      <div class="lab-group"><p>Street</p>
        <div class="button-row"><button class="button button--small" type="button" data-new-street>New street ↻</button><button class="button button--small button--ghost" type="button" data-own-seed>The poster’s seed</button><button class="button button--small button--ghost" type="button" data-build>Build again</button></div>
        <form class="seed-form" data-seed-form><label class="visually-hidden" for="seed">Seed</label><input id="seed" type="number" min="0" max="99999" inputmode="numeric" placeholder="Seed, e.g. 1670"><button class="button button--small button--ghost" type="submit">Draw</button></form>
      </div>
      <div class="lab-group"><p>Output</p>
        <div class="button-row"><button class="button button--small" type="button" data-print>Download 300 dpi print</button><button class="button button--small button--ghost" type="button" data-view-toggle>Poster / street only</button></div>
        <p class="muted" style="font-size:.82rem">The print is the whole poster at 3300 × 5100 px, 11 × 17 in at 300 dpi: the same file that went to the printer.</p>
      </div>
      <div class="lab-group"><p>Keys</p>
        <div class="keys"><kbd>1</kbd><span>to <kbd>6</kbd> switch city</span><kbd>N</kbd><span>new street (or click the poster)</span><kbd>R</kbd><span>back to the poster’s own seed</span><kbd>B</kbd><span>watch it build</span><kbd>V</kbd><span>poster or street only</span><kbd>P</kbd><span>save the 300 dpi print</span><kbd>S</kbd><span>save what’s on screen</span></div>
      </div>
      <div class="lab-links">
        <a class="text-link" href="sketch.js">Read sketch.js →</a>
        <a class="text-link" href="{SHOP['repo']}/blob/main/sketch/sketch.js" rel="noopener">sketch.js on GitHub →</a>
        <a class="text-link" href="explorations/v1-flat/index.html">Version 1, the flat first pass →</a>
        <a class="text-link" href="explorations/open-windows/index.html">Exploration: Open Windows →</a>
      </div>
    </aside>
  </div>
</div>
"""
    write("sketch/index.html", page(r, title="Live sketch", body=body, nav="sketch", sketch=True,
                                   desc="The FAÇADES p5.js sketch: one system, six cities. Switch city, roll a new street and export a 300 dpi print."))


# ---------------------------------------------------------------- process page

GRAMMARS = [
    ("Charleston", "3–4 floors, 2–3 bays, pastel stucco", "Flat, stepped or curved parapet, dentil cornice", "6-over-6 sash, louvered shutters, fanlight doors, iron balconies", "Brick walk, granite curb, palmetto, gas lamps"),
    ("Amsterdam", "Narrow, 4–5 floors, brick", "Step, neck, bell or spout gable, hoist beam", "Wide white sash grids", "Canal with reflections, bikes on the quay"),
    ("Lisbon", "3–4 floors, azulejo tile or ochre plaster", "Terracotta eaves", "Tall French windows, stone surrounds, iron balconies", "Calçada wave pavement, the 28 tram"),
    ("Paris", "Haussmann blocks, 5 floors + mansard", "Zinc mansard, dormers, chimney pots", "Regular bays, continuous balconies on floors 2 and 5", "Shopfronts, awnings, café terrace"),
    ("Havana", "2–3 floors over an arcade", "Parapet with white cornice", "Arched louvered doors, stained-glass fans", "Portales, a ’50s car"),
    ("Jaipur", "3–4 floors, terracotta pink", "Crenellations, chhatri domes", "Cusped arches, jali lattice, jharokhas", "Sandstone, bazaar awnings, a rickshaw"),
]


def process_page():
    r = "../"
    rows = "".join(f"<tr><td>{a}</td><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>" for a, b, c, d, e in GRAMMARS)
    body = f"""
<header class="page-head wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">FAÇADES</a><span aria-hidden="true">/</span><span aria-current="page">Process</span></nav>
  <p class="eyebrow">04 · Iteration &amp; process</p>
  <h1 class="display">Process</h1>
  <p class="lede">How a brief for a generative identity became six city posters: two directions I left behind, a set of rules for each city, a first pass that worked but looked cheap, and the redraw that made it print-ready. Every sketch mentioned here runs on this site.</p>
</header>

<div class="wrap timeline">
  <section class="step">
    <div class="step-head"><span class="index-no">01</span><h2>The brief</h2><p>ARGD 4190 final</p></div>
    <div class="step-body prose">
      <p>Design a brand identity generated with p5.js, print it as an 11 × 17 poster, and present the idea, the process with links to the sketches, and mockups. Credit every open-source source.</p>
      <p>My own bar on top of that: simple, and finished to a professional standard, something I would actually hang on a wall or sell.</p>
    </div>
  </section>

  <section class="step">
    <div class="step-head"><span class="index-no">02</span><h2>Two directions I left behind</h2><p>Explorations</p></div>
    <div class="step-body">
      <div class="two-up">
        <div class="prose">
          <p><strong>Still.</strong> A flow field where the title is the only calm area. Strong, but too close to my earlier sketch <em>Undercurrent</em>, which already used a flow field.</p>
          <p><strong>Open Windows.</strong> One generated building whose lit windows spell OPEN. It got me to architecture, and to a window grammar in code, but the cartoon night scene felt corny.</p>
          <p><strong>What carried over:</strong> generating architecture from rules, flat colour, a fixed layout, and the seed as an edition number.</p>
          <p><a class="text-link" href="../sketch/explorations/open-windows/index.html">Run the Open Windows sketch →</a></p>
        </div>
        <figure><img src="open-windows-poster.jpg" width="1100" height="1700" loading="lazy" class="poster-shadow" alt="The Open Windows exploration poster: a generated building at night whose lit windows spell OPEN." style="max-width:360px"><figcaption>Exploration: Open Windows.</figcaption></figure>
      </div>
    </div>
  </section>

  <section class="step">
    <div class="step-head"><span class="index-no">03</span><h2>Six grammars</h2><p>One rule set per city</p></div>
    <div class="step-body">
      <p class="prose">Each city became a set of rules: how wide its houses are, how many floors, what the roofs, windows and street look like. Houses are laid edge to edge at random widths from the city’s range, then the row is scaled to fit the frame exactly. Every colour comes from the city’s five-swatch palette.</p>
      <div class="table-scroll"><table class="grammar"><thead><tr><th>City</th><th>Houses</th><th>Roof</th><th>Windows</th><th>Street</th></tr></thead><tbody>{rows}</tbody></table></div>
    </div>
  </section>

  <section class="step">
    <div class="step-head"><span class="index-no">04</span><h2>First pass</h2><p>The system works</p></div>
    <div class="step-body">
      <figure><img src="first-pass.jpg" width="3000" height="2100" loading="lazy" alt="The first run of all six city grammars, flat and simple."><figcaption>The first full run of all six grammars.</figcaption></figure>
      <ol class="fixlist">
        <li><span>Havana’s sun-faded patches spilled off the buildings into the sky.</span></li>
        <li><span>Jaipur’s jali lattice leaked across whole walls.</span></li>
        <li><span>Lisbon’s tiles read as dots, not azulejos.</span></li>
        <li><span>Arches stayed square: p5’s <code>rect()</code> takes corner radii as separate numbers, not an array, so they were silently ignored.</span></li>
      </ol>
      <p class="callout"><strong>Fixes:</strong> clip paths for the patches and the lattice, a real tile motif (corner circles and a four-petal flower on a 20-unit grid), and proper radii.</p>
    </div>
  </section>

  <section class="step">
    <div class="step-head"><span class="index-no">05</span><h2>Version 1 looked cheap</h2><p>Critique and redraw</p></div>
    <div class="step-body">
      <div class="prose"><p>Version 1 was a working system, but next to real prints it looked like clip art: flat shapes, no light, no depth, nothing happening on the street. I kept the layout, palettes and seeds and redrew every city to a higher bar.</p>
      <ul>
        <li><strong>Light and depth.</strong> One light from the sun’s side, so sills, cornices, shutters and iron all cast shadows.</li>
        <li><strong>Materials.</strong> Glass that reflects and has curtains, plaster texture, brick, zinc, tile.</li>
        <li><strong>A landmark in the haze.</strong> St. Michael’s, the Westerkerk, São Jorge castle, the Eiffel Tower, the Capitolio, Nahargarh.</li>
        <li><strong>Street life.</strong> A palmetto, canal bikes, the 28 tram, a café terrace, a ’50s car, a rickshaw.</li>
      </ul>
      <p><a class="text-link" href="../sketch/explorations/v1-flat/index.html">Run version 1 →</a> &nbsp; <a class="text-link" href="../sketch/index.html">Run the final →</a></p></div>
      <div class="compare" data-compare>
        <img src="charleston-v1-flat.jpg" width="1200" height="1260" alt="Version 1 of the Charleston street: flat pastel houses.">
        <div class="compare-after"><img src="charleston-v2-final.jpg" width="1200" height="1260" alt="The final Charleston street, with light, shadow and street life."></div>
        <span class="compare-label compare-label--before">Version 1</span><span class="compare-label compare-label--after">Final</span>
        <span class="compare-handle" aria-hidden="true">⇆</span>
        <input type="range" min="0" max="100" value="50" aria-label="Compare version 1 and the final street">
      </div>
    </div>
  </section>

  <section class="step">
    <div class="step-head"><span class="index-no">06</span><h2>One file draws everything</h2><p>Sketch → print</p></div>
    <div class="step-body prose">
      <p>The final <code>sketch.js</code> draws the whole poster, type and all, not just the street. The same file runs the live sketch, the posters on this site and the shop, and the print files: press <kbd>P</kbd> and it renders the poster at 3300 × 5100 px, 11 × 17 in at 300 dpi.</p>
      <p>For the series, <code>tools/render-prints.js</code> renders all six from the sketch and <code>tools/make-pdfs.py</code> turns them into the trim-size PDFs and the 13 × 19 sheet with bleed and crop marks. The 4:5 videos use the sketch’s build animation, frame by frame.</p>
    </div>
  </section>

  <section class="step">
    <div class="step-head"><span class="index-no">07</span><h2>Printing</h2><p>Epson inkjet</p></div>
    <div class="step-body prose">
      <p>Printed on matte paper at 100 % with “fit to page” off. The poster has a paper-coloured background, so on 11 × 17 paper the printer’s margin leaves a thin white edge. For a clean edge, print the 13 × 19 sheet version and trim on the crop marks.</p>
      <p><a class="text-link" href="../poster/FACADES_01_Charleston_11x17.pdf">11 × 17 PDF →</a> &nbsp; <a class="text-link" href="../poster/FACADES_01_Charleston_13x19-sheet_cropmarks.pdf">13 × 19 sheet with crop marks →</a></p>
    </div>
  </section>
</div>
"""
    write("process/index.html", page(r, title="Process", body=body, nav="process",
                                    desc="How FAÇADES was made: explorations, six city grammars, the first pass and the redraw to print quality."))


# ---------------------------------------------------------------- presentation page

def presentation_page(n_slides):
    r = "../"
    thumbs = "".join(f'<a href="deck.html#{i}"><img src="slides/slide-{i:02d}.jpg" width="1920" height="1080" loading="lazy" alt="Slide {i}" style="border-radius:3px;box-shadow:var(--shadow-print)"></a>' for i in range(1, n_slides + 1))
    body = f"""
<header class="page-head wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">FAÇADES</a><span aria-hidden="true">/</span><span aria-current="page">Presentation</span></nav>
  <p class="eyebrow">03 · Presentation</p>
  <h1 class="display">Presentation</h1>
  <p class="lede">The idea, iteration and process with links to every sketch, the final system, the poster, mockups and credits. Present it full screen in the browser, or use the PDF.</p>
  <div class="button-row" style="margin-top:28px"><a class="button" href="deck.html">Present full screen</a><a class="button button--ghost" href="FACADES_presentation.pdf">Download the PDF</a></div>
</header>
<div class="wrap" style="padding-bottom:var(--section)">
  <div class="deck-frame"><iframe src="deck.html" title="FAÇADES presentation" loading="lazy" allowfullscreen></iframe>
  <p class="muted" style="font-size:.86rem">Click the slide, then use ← → or the space bar. Press F for full screen.</p></div>
  <h2 class="h-md" style="margin:64px 0 24px">All slides</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:18px">{thumbs}</div>
</div>
"""
    write("presentation/index.html", page(r, title="Presentation", body=body, nav="presentation",
                                         desc="The FAÇADES presentation: idea, process, final system, poster, mockups and credits."))


# ---------------------------------------------------------------- shop

def shop_index():
    r = "../"
    cards = "".join(print_card(p, r) for p in PRINTS)
    notice = ('<p class="notice"><strong>Opening soon.</strong><span>You can browse and fill your cart now. Checkout switches on when the first print run is ready.</span></p>'
              if SHOP["status"] == "preview" else "")
    body = f"""
<div class="wrap">
  <header class="shop-hero">
    <div><p class="eyebrow">The shop · Series 01</p><h1 class="display">Façades</h1></div>
    <div style="display:grid;gap:20px;justify-items:start">
      <p class="lede" style="color:var(--ink)">Six cities and the colours they are built from. Each street is drawn by code from its city’s own rules, then printed to order on archival matte paper.</p>
      <p><a class="text-link" href="../index.html">How they were made →</a></p>
    </div>
  </header>
  {notice}
  <ul class="perks" aria-label="About the prints">
    <li><strong>Archival matte paper</strong><span>Rich, flat colour, no glare</span></li>
    <li><strong>11 × 17 in</strong><span>Fits a standard frame</span></li>
    <li><strong>Printed to order</strong><span>Made when you buy it</span></li>
    <li><strong>Secure checkout</strong><span>Card, Apple Pay, Shop Pay</span></li>
  </ul>
  <section id="prints" aria-label="Prints"><div class="print-grid">{cards}</div></section>
  <figure class="section reveal" style="padding-bottom:0">
    <img src="../mockups/mockup-wall.jpg" width="1920" height="1080" loading="lazy" alt="All six FAÇADES posters framed in a row on a wall." style="border-radius:var(--radius)">
    <figcaption>The full series, Charleston to Jaipur. Frames not included.</figcaption>
  </figure>
  <section class="section" aria-labelledby="faq-title">
    <div class="idea">
      <div><h2 class="h-lg" id="faq-title">Questions before you buy?</h2><p class="lede" style="margin-top:18px">Shipping, returns, framing and paper. <a class="text-link" href="info.html">Everything is on the info page →</a></p></div>
      {faq()}
    </div>
  </section>
</div>
"""
    write("shop/index.html", page(r, title="Shop", body=body, nav="shop", image="mockups/mockup-wall.jpg",
                                 desc="Shop FAÇADES: six generative city posters, Charleston to Jaipur, printed to order on archival matte paper, 11 × 17 in."))


def faq():
    ask = (f'email <a href="mailto:{E(SHOP["contact_email"])}">{E(SHOP["contact_email"])}</a>' if SHOP["contact_email"]
           else f'message me on <a href="https://www.instagram.com/{SHOP["instagram"]}/">Instagram</a>')
    items = [
        ("What size are the prints?", "11 × 17 in (27.9 × 43.2 cm), the size the series was designed at. That’s a standard frame size, so any 11 × 17 frame or a 16 × 20 frame with a mat fits."),
        ("What paper do you use?", "Archival matte fine-art paper with pigment inks, chosen because it holds the flat poster colours without glare."),
        ("How long does it take?", "Each print is made to order, then ships rolled in a sturdy tube. Printing takes 2–5 business days, and shipping in the US usually 3–6 more."),
        ("Can I return a print?", "If a print arrives damaged or misprinted, send a photo within 30 days and I’ll replace it free. Because every print is made for you, I can’t take back prints that arrive in good shape."),
        ("Can I get a different city or a custom street?", f"The series is six cities for now. For a custom seed, say your birth year as the street, {ask}."),
    ]
    return '<div class="faq">' + "".join(f"<details><summary>{q}</summary><div><p>{a}</p></div></details>" for q, a in items) + "</div>"


def product(p, i):
    r = "../"
    v0 = p["variants"][0]
    chips = "".join(f'<li style="--c:{c["hex"]}">{c["name"]}<span>{c["hex"]}</span></li>' for c in p["palette"])
    others = "".join(print_card(q, r) for q in PRINTS if q is not p)
    prev_p, next_p = PRINTS[(i - 1) % 6], PRINTS[(i + 1) % 6]
    if SHOP["status"] == "closed":
        buy = '<p class="product-price">Coming soon</p>'
    else:
        radios = "".join(
            f'<input type="radio" name="variant" id="v-{k}" value="{k}"{" checked" if k == 0 else ""} hidden '
            f'data-key="{p["city"]}-{k}" data-shopify-id="{E(v["shopify_variant_id"])}" data-title="{p["name"]}" '
            f'data-variant="FAÇADES No. {p["number"]} · {E(v["title"])}" data-price="{v["price"]}" '
            f'data-image="assets/img/posters/{p["city"]}-thumb.jpg" data-url="shop/{p["city"]}.html">'
            for k, v in enumerate(p["variants"]))
        buy = f"""<form class="product-buy" data-add-to-cart>
        <p class="product-price">${v0['price']} <span class="muted" style="font-size:.9rem;font-weight:400">· {E(v0['title'])}</span></p>
        {radios}
        <button class="button button--full" type="submit" style="margin-top:16px">Add to cart</button>
        <p class="added-msg" data-added role="status" aria-live="polite"></p>
      </form>"""
    body = f"""
<div class="wrap" style="--sky:{p['sky']};padding-top:clamp(20px,3vw,40px)">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Shop</a><span aria-hidden="true">/</span><span aria-current="page">No. {p['number']} {p['name']}</span></nav>
  <div class="product">
    <div class="product-gallery">
      <div class="product-stage">
        <div class="stage-poster" data-loupe="../assets/img/posters/{p['city']}-large.jpg">
          <img src="../assets/img/posters/{p['city']}.jpg" width="1100" height="1700" alt="FAÇADES No. {p['number']}, {p['name']}: a generated street of {p['name']} under its own sun, with the city’s five-colour palette below.">
          <div class="sketch-host" id="facades" data-city="{p['city']}" data-animate="load" data-duration="3400" aria-hidden="true"></div>
        </div>
        <p class="stage-actions"><button type="button" data-build>Watch it build again ↻</button><span class="loupe-hint">Hover to see the print up close</span></p>
      </div>
      <div class="product-thumbs">
        <img src="../assets/img/posters/{p['city']}-detail.jpg" width="1000" height="870" loading="lazy" alt="Close-up of the {p['name']} street on the print.">
        <img src="../mockups/mockup-wall.jpg" width="1920" height="1080" loading="lazy" alt="The six FAÇADES posters framed on a wall." style="object-position:{i * 20}% 50%">
      </div>
    </div>
    <div class="product-info">
      <div><p class="eyebrow">FAÇADES · No. {p['number']} of 06</p><h1>{p['name']}</h1><p class="product-coords">{p['coords']}</p></div>
      <p class="product-note">{E(p['note'])}</p>
      {buy}
      <dl class="product-specs">
        <div><dt>Paper</dt><dd>Archival matte fine-art paper, pigment inks</dd></div>
        <div><dt>Size</dt><dd>11 × 17 in (27.9 × 43.2 cm), unframed</dd></div>
        <div><dt>Made</dt><dd>Printed to order, so nothing goes to waste</dd></div>
        <div><dt>Shipping</dt><dd>Rolled in a tube. <a href="info.html">Shipping &amp; returns</a></dd></div>
      </dl>
      <ul class="chips" aria-label="Palette">{chips}</ul>
      <div class="seed-note"><strong>Seed {p['seed']}</strong><p>The street is drawn by code. Its seed is {p['seed']}, {E(p['seed_note'])}, so this exact street only exists here. <a href="../sketch/index.html?city={p['city']}">Open it in the sketch →</a></p></div>
      <p class="muted" style="font-size:.86rem"><a href="{prev_p['city']}.html">← {prev_p['name']}</a> &nbsp;·&nbsp; <a href="{next_p['city']}.html">{next_p['name']} →</a></p>
    </div>
  </div>
  <section class="section" aria-labelledby="more-title">
    <div class="section-head"><h2 class="h-lg" id="more-title">The rest of the series</h2><a class="text-link" href="index.html">All prints →</a></div>
    <div class="print-grid">{others}</div>
  </section>
</div>
{'' if SHOP['status'] == 'closed' else f'<div class="buy-bar" data-buy-bar><span><strong>{p["name"]}</strong> · ${v0["price"]}</span><button class="button" type="button" data-buy-bar-add>Add to cart</button></div>'}
<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@type": "Product", "name": f"FAÇADES No. {p['number']} — {p['name']}", "image": SHOP['pages'] + f"assets/img/posters/{p['city']}.jpg", "description": f"FAÇADES No. {p['number']}, {p['name']}. A generative city poster in five colours taken from the place. Archival matte print, 11 × 17 in.", "brand": {"@type": "Brand", "name": "FAÇADES"}, "offers": {"@type": "Offer", "price": str(v0['price']), "priceCurrency": SHOP['currency'], "availability": "https://schema.org/PreOrder"}}, ensure_ascii=False)}</script>
"""
    write(f"shop/{p['city']}.html", page(r, title=f"No. {p['number']} {p['name']} print", body=body, nav="shop", sketch=True,
                                        image=f"assets/img/posters/{p['city']}.jpg",
                                        desc=f"FAÇADES No. {p['number']}, {p['name']}. A generative city poster in five colours taken from the place. Archival matte print, 11 × 17 in."))


def shop_info():
    r = "../"
    body = f"""
<header class="page-head wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Shop</a><span aria-hidden="true">/</span><span aria-current="page">Shipping &amp; returns</span></nav>
  <h1 class="display">Good to know</h1>
  <p class="lede">Shipping, returns, paper and framing for the FAÇADES prints.</p>
</header>
<div class="wrap" style="padding-bottom:var(--section)">
  <div class="idea">
    <div class="prose" id="shipping"><h2 class="h-md" style="margin-bottom:16px">Shipping</h2>
      <p>Every print is made to order and ships rolled in a sturdy tube. Printing takes 2–5 business days. US shipping usually takes 3–6 more, and you’ll get a tracking link by email. International shipping is calculated at checkout.</p>
      <h2 class="h-md" style="margin:40px 0 16px" id="returns">Returns</h2>
      <p>If a print arrives damaged or misprinted, send a photo within 30 days and I’ll replace it free. Because every print is made for you, I can’t accept returns of prints that arrive in good shape.</p>
      <h2 class="h-md" style="margin:40px 0 16px" id="printing">Paper &amp; printing</h2>
      <p>Archival matte fine-art paper with pigment inks. Each poster is rendered by the sketch at 300 dpi, so type and linework stay crisp at full size.</p>
      <h2 class="h-md" style="margin:40px 0 16px">Framing</h2>
      <p>The prints are 11 × 17 in, a standard frame size. For a mat, use a 16 × 20 in frame with an 11 × 17 opening. Frames are not included.</p>
    </div>
    {faq()}
  </div>
</div>
"""
    write("shop/info.html", page(r, title="Shipping & returns", body=body, nav="shop"))


def not_found():
    body = """
<header class="page-head wrap" style="min-height:50vh">
  <p class="eyebrow">404</p>
  <h1 class="display">Wrong street.</h1>
  <p class="lede">This page doesn’t exist. Try the <a class="text-link" href="/final_project/index.html">home page</a> or the <a class="text-link" href="/final_project/shop/index.html">shop</a>.</p>
</header>"""
    write("404.html", page("/final_project/", title="Page not found", body=body))


if __name__ == "__main__":
    import glob
    n = len(glob.glob(os.path.join(ROOT_DIR, "presentation", "slides", "slide-*.jpg"))) or 15
    landing()
    sketch_page()
    process_page()
    presentation_page(n)
    shop_index()
    for i, p in enumerate(PRINTS):
        product(p, i)
    shop_info()
    not_found()
