"""Build the FAÇADES site: plain HTML files that work on GitHub Pages and
straight from the folder (double-click index.html), with no server or build step
for the reader.

    python3 tools/build.py

Reads data/site.json (shop settings, prices, Shopify variant ids, the six prints)
and writes the public site (index.html, sketch/, shop/, legal/, 404.html) and the
class project pages in argd4190/ (overview, process, presentation).
Edit the data or the templates below, then run it again.
"""
import base64
import hashlib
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
SITE_DESC = ("FAÇADES by Dylan Riegert: six city prints, Charleston, Amsterdam, Lisbon, Paris, Havana and Jaipur. "
             "Archival matte, 11 × 17 in, printed to order.")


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

NAV = [("shop", "Prints", "shop/index.html"),
       ("series", "Series", "index.html#series"),
       ("about", "About", "index.html#about")]

# The class project lives in argd4190/, off the main site. Its pages get this bar.
COURSE_NAV = [("overview", "Overview", "argd4190/index.html"),
              ("process", "Process", "argd4190/process/index.html"),
              ("presentation", "Presentation", "argd4190/presentation/index.html"),
              ("sketch", "Sketch", "argd4190/sketch/index.html"),
              ("poster", "Poster PDF", "argd4190/poster/FACADES_01_Charleston_11x17.pdf")]


def csp(inline_script):
    """Content Security Policy for a static GitHub Pages site (no server headers there).
    Scripts only from this site plus the one inline config script, by its hash.
    connect-src allows the Shopify Storefront API for checkout."""
    digest = base64.b64encode(hashlib.sha256(inline_script.encode("utf-8")).digest()).decode()
    shop = f" https://{SHOP['shopify_domain']}" if SHOP["shopify_domain"] else ""
    return ("default-src 'self'; "
            f"script-src 'self' 'sha256-{digest}'; "
            "style-src 'self' 'unsafe-inline'; "
            "img-src 'self' data: blob:; media-src 'self'; font-src 'self'; "
            f"connect-src 'self' https://*.myshopify.com{shop}; "
            "frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; "
            "upgrade-insecure-requests")


def page(r, *, title, body, nav="", desc=SITE_DESC, image="assets/img/posters/charleston.jpg",
         scripts=(), sketch=False, cart=True, head_extra="", course="", path=""):
    """r = path back to the site root from this page ('' or '../')."""
    full_title = f"{title} — FAÇADES" if title else "FAÇADES — Six cities and the colours they are built from"
    links = "".join(
        f'<li><a href="{r}{href}"{" aria-current=page" if key == nav else ""}>{label}</a></li>'
        for key, label, href in NAV)
    if course:
        cart = False
        links = f'<li><a href="{SHOP["pages"]}shop/index.html" rel="noopener">The shop ↗</a></li>'
    home = "argd4190/index.html" if course else "index.html"
    cart_btn = ('<li><button class="cart-toggle" type="button" data-cart-open aria-controls="cart" aria-expanded="false">'
                'Cart <span class="cart-count" data-cart-count>0</span></button></li>') if SHOP["status"] != "closed" else ""
    shop_js = {"status": SHOP["status"], "provider": SHOP.get("checkout_provider", "shopify"), "domain": SHOP["shopify_domain"], "token": SHOP["storefront_token"],
               "apiVersion": SHOP["api_version"], "currency": SHOP["currency"], "email": SHOP["contact_email"],
               "instagram": SHOP["instagram"]}
    config = (f'document.documentElement.classList.add("js"); window.ROOT = "{r}"; '
              f'window.SHOP = {json.dumps(shop_js)};')
    course_links = "".join(
        f'<a href="{r}{href}"{" aria-current=page" if key == course else ""}>{label}</a>' for key, label, href in COURSE_NAV)
    strip = (f'<div class="course-strip"><div class="wrap"><span><strong>{COURSE}</strong>'
             f'<span class="cs-long"> · Generative brand identity in p5.js · {AUTHOR} · {TERM}</span></span>'
             f'<nav class="cs-nav" aria-label="Class project">{course_links}</nav></div></div>\n') if course else ""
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
<meta http-equiv="Content-Security-Policy" content="{csp(config)}">
<meta name="referrer" content="strict-origin-when-cross-origin">
{f'<link rel="canonical" href="{SHOP["pages"]}{path}">' if path else ""}
<link rel="icon" href="{r}favicon.ico" sizes="32x32">
<link rel="icon" href="{r}assets/img/icons/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{r}assets/img/icons/apple-touch-icon.png">
<link rel="manifest" href="{r}site.webmanifest">
<link rel="stylesheet" href="{r}assets/css/site.css">
<script>{config}</script>
{head_extra}</head>
<body{' data-order-complete' if path == 'shop/thanks.html' else ''}>
<a class="skip-link" href="#main">Skip to content</a>
{strip}<header class="site-header" data-header>
  <div class="site-nav">
    <a class="wordmark" href="{r}{home}" aria-label="FAÇADES, home"><svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="12" width="7" height="15" fill="#E9AFA3"/><rect x="12.5" y="8" width="7" height="19" fill="#A9C7D8"/><rect x="20" y="13" width="7" height="14" fill="#F2D58E"/><circle cx="24" cy="7" r="3" fill="#E8A48F"/><rect x="4" y="27" width="24" height="1.6" fill="currentColor"/></svg><strong>FAÇADES</strong><span>Stamperia · Dylan Riegert</span></a>
    <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main"><ul class="nav-links">{links}{"" if course else cart_btn}</ul></nav>
  </div>
</header>
<main id="main">
{body}
</main>
{course_footer() if course else footer(r)}
{cart_drawer(r) if cart and SHOP["status"] != "closed" else ""}
{sketch_tags}<script src="{r}assets/js/site.js" defer></script>
{f'<script src="{r}assets/js/sketch-controls.js" defer></script>' if sketch else ""}
{'<script src="' + r + 'assets/js/cart.js" defer></script>' if cart and SHOP["status"] != "closed" else ""}
{extra}</body>
</html>
"""


def course_footer():
    return f"""<footer class="site-footer"><div class="footer-meta"><p>© 2026 {AUTHOR}. {COURSE}, University of Georgia, {TERM}.</p>
    <p>Drawn with <a href="https://p5js.org" rel="noopener noreferrer">p5.js</a>. Set in Instrument Serif and Inter.</p></div></footer>"""


def footer(r):
    contact = (f'<li><a href="mailto:{E(SHOP["contact_email"])}">Email</a></li>' if SHOP["contact_email"] else "")
    return f"""<footer class="site-footer">
  <div class="footer-grid">
    <div><h2>Six cities and the colours they are built from.</h2><p style="margin-top:14px;font:italic 400 1.2rem/1.2 var(--serif)">Stamperia Façades — a print studio by Dylan Riegert</p></div>
    <div><h3>Shop</h3><ul style="list-style:none;padding:0">
      <li><a href="{r}shop/index.html">All six prints</a></li>
      <li><a href="{r}shop/info.html">Shipping &amp; returns</a></li>
      <li><a href="{r}shop/info.html#printing">Paper &amp; printing</a></li>
      <li><a href="{r}shop/set.html">The complete series</a></li></ul></div>
    <div><h3>The series</h3><ul style="list-style:none;padding:0">
      <li><a href="{r}index.html#about">About Façades</a></li>
      <li><a href="{r}index.html#series">Six cities</a></li>
      <li><a href="{r}index.html#in-use">On the wall</a></li></ul></div>
    <div><h3>{AUTHOR}</h3><ul style="list-style:none;padding:0">
      <li><a href="{SHOP['portfolio']}" rel="noopener noreferrer">Portfolio</a></li>
      <li><a href="https://www.instagram.com/{SHOP['instagram']}/" rel="noopener noreferrer">Instagram</a></li>
      {contact}</ul></div>
  </div>
  <div class="footer-meta"><p>© 2026 {AUTHOR}. All rights reserved.</p>
    <ul class="legal-links"><li><a href="{r}legal/terms.html">Terms of sale</a></li><li><a href="{r}shop/info.html">Shipping &amp; returns</a></li><li><a href="{r}legal/privacy.html">Privacy</a></li><li><a href="{r}legal/cookies.html">Cookies</a></li><li><a href="{r}legal/accessibility.html">Accessibility</a></li><li><a href="{r}legal/notice.html">Legal notice</a></li></ul>
    <p>Set in Instrument Serif and Inter.</p></div>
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
    <p class="cart-legal">By checking out you agree to the <a href="{r}legal/terms.html">terms of sale</a> and the <a href="{r}shop/info.html">shipping &amp; returns policy</a>. Prints are made to order.</p>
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
      <span class="index-no">03 · Credits</span>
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
    tabs = "".join(f'<button type="button" data-show="{p["city"]}" data-img="assets/img/posters/{p["city"]}.jpg" data-sky="{p["sky"]}" '
                   f'data-name="{p["name"]}" data-no="{p["number"]}" aria-pressed="{str(i == 0).lower()}">{p["name"]}</button>'
                   for i, p in enumerate(PRINTS))
    cards = "".join(print_card(p, r) for p in PRINTS)
    body = f"""
<section class="hero wrap" aria-labelledby="hero-title">
  <div class="hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Stamperia Façades · Series 01</p>
      <h1 class="display" id="hero-title">Façades</h1>
      <p class="hero-sub">Six cities and the colours they are built from.</p>
      <p class="lede">Charleston, Amsterdam, Lisbon, Paris, Havana and Jaipur, each drawn as a single street with its own architecture, landmarks and five colours taken from the place. Archival matte prints, 11 × 17 in, designed and printed by {AUTHOR}.</p>
      <div class="button-row">
        <a class="button" href="shop/index.html">Shop the prints</a>
        <a class="button button--ghost" href="shop/set.html">The complete series</a>
      </div>
      <dl class="hero-facts">
        <div><dt>Edition</dt><dd>Six cities</dd></div>
        <div><dt>Print</dt><dd>11 × 17 in, archival matte</dd></div>
        <div><dt>From</dt><dd>${price(char)}</dd></div>
      </dl>
    </div>
    <div>
      <a class="stage" data-showcase href="shop/{char['city']}.html" style="--sky: {char['sky']};" aria-label="Shop the {char['name']} print">
        <div class="stage-poster"><img data-showcase-img src="assets/img/posters/{char['city']}.jpg" width="1100" height="1700" alt="FAÇADES No. 01, Charleston print"></div>
      </a>
      <div class="stage-caption"><span data-showcase-name>No. 01 · Charleston</span><a class="text-link" data-showcase-link href="shop/{char['city']}.html">View the print →</a></div>
      <div class="city-tabs" style="margin-top:14px" role="group" aria-label="Preview a print">{tabs}</div>
    </div>
  </div>
</section>

<section class="section wrap" id="series" aria-labelledby="series-title" style="padding-top:0">
  <div class="section-head reveal">
    <div><h2 class="h-xl" id="series-title">The series</h2></div>
    <p class="lede">Six numbered prints. Each one is a city you can tell from a single street.</p>
  </div>
  <div class="print-grid">{cards}</div>
  {bundle_banner(r)}
</section>

<section class="section wrap" id="about" aria-labelledby="about-title" style="padding-top:0">
  <figure class="reveal" style="margin:0"><img src="assets/img/in-use/mockup-wall.jpg" width="1920" height="1080" loading="lazy" alt="The six FAÇADES posters framed in a row on a wall." style="border-radius:var(--radius)"><figcaption>The full series on one wall. Frames not included.</figcaption></figure>
  <div class="idea" style="margin-top:clamp(40px,5vw,72px)">
    <div class="reveal"><h2 class="big-quote" id="about-title">Every city has a face. You can tell where you are from <em>a single street.</em></h2></div>
    <div class="prose reveal">
      <p>Charleston’s shutters, Amsterdam’s gables, Lisbon’s tiles. Each print in the series shares one layout and one typeface, so the six hang together as a set, while every city brings its own buildings, a local landmark in the haze and a palette of five colours named after the place.</p>
      <ul class="principles">
        <li><b>01</b><span>Archival matte fine-art paper and pigment inks.</span></li>
        <li><b>02</b><span>Printed to order, rolled and shipped in a sturdy tube.</span></li>
        <li><b>03</b><span>Signed with the DR chop mark of {AUTHOR}.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section wrap" aria-labelledby="faq-title" style="padding-top:0">
  <div class="idea">
    <div><h2 class="h-lg" id="faq-title">Before you buy</h2><p class="lede" style="margin-top:18px">Shipping, returns, framing and paper. <a class="text-link" href="shop/info.html">Everything is on the info page →</a></p></div>
    {faq()}
  </div>
</section>
"""
    write("index.html", page(r, title="", body=body, nav="", path=""))


# ---------------------------------------------------------------- class project (argd4190/)

def course_page():
    r = "../"
    char = PRINTS[0]
    body = f"""
<header class="page-head wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">FAÇADES</a><span aria-hidden="true">/</span><span aria-current="page">Class project</span></nav>
  <p class="eyebrow">{COURSE} · {AUTHOR} · {TERM}</p>
  <h1 class="display">The class project</h1>
  <p class="lede">The brief: a brand identity generated with p5.js, printed as an 11 × 17 poster, and presented as the idea, the process with links to every sketch, and mockups, with every open-source source credited. FAÇADES is my answer. Everything for the brief is on this page.</p>
</header>
<section class="section wrap" id="project" aria-labelledby="project-title">
  <div class="section-head reveal">
    <div><p class="eyebrow">Deliverables</p><h2 class="h-xl" id="project-title">Everything for the brief, in one place</h2></div>
    <p class="lede">A p5.js generative brand identity, an 11 × 17 print poster, and a presentation of the idea, the process and the mockups. Every file below opens straight from this site or the repository.</p>
  </div>
  <div class="deliverables">
    <a class="deliverable reveal" href="sketch/index.html">
      <div class="deliverable-media" style="--tint:#DCDDD6"><img src="../assets/img/posters/amsterdam-detail.jpg" alt="" loading="lazy"></div>
      <div class="deliverable-body"><p class="eyebrow"><span>01 · Code</span><span>p5.js</span></p><h3>The live sketch</h3>
        <p>One sketch, six cities. Switch city, roll a new street, watch it build, and export a 300 dpi print file.</p>
        <span class="deliverable-links"><span class="text-link">Open the sketch →</span></span></div>
    </a>
    <a class="deliverable reveal" href="poster/FACADES_01_Charleston_11x17.pdf">
      <div class="deliverable-media deliverable-media--poster" style="--tint:{char['sky']}"><img src="../assets/img/posters/charleston-thumb.jpg" alt="" loading="lazy"></div>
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
      <div class="deliverable-media" style="--tint:#F2EEE4"><img src="../assets/img/posters/lisbon-detail.jpg" alt="" loading="lazy"></div>
      <div class="deliverable-body"><p class="eyebrow"><span>06 · Sources</span><span>Open source</span></p><h3>Credits &amp; licenses</h3>
        <p>p5.js, the typefaces, the references behind each city, and how AI assistance was used.</p>
        <span class="deliverable-links"><span class="text-link">Read the credits →</span></span></div>
    </a>
  </div>
</section>

<section class="section wrap" aria-labelledby="process-title" style="padding-top:0">
  <div class="section-head reveal">
    <div><span class="index-no">01 · Process</span><h2 class="h-xl" id="process-title">From flat to finished</h2></div>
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
    <div><span class="index-no">02 · Mockups</span><h2 class="h-xl" id="mockups-title">The identity in use</h2></div>
    <p class="lede">Built from the real print files: the series framed on a wall, a canvas tote, a postcard set, and posters that build themselves for social.</p>
  </div>
  <div class="mockups">
    <figure class="is-wide reveal"><img src="mockups/mockup-wall.jpg" width="1920" height="1080" loading="lazy" alt="The six FAÇADES posters framed in a row on a gallery wall."><figcaption>Mockup 01 · The series, six cities on one wall.</figcaption></figure>
    <figure class="reveal"><img src="mockups/mockup-tote.jpg" width="1920" height="1080" loading="lazy" alt="A natural canvas tote printed with the Charleston street."><figcaption>Mockup 02 · Canvas tote, one city per bag.</figcaption></figure>
    <figure class="reveal"><img src="mockups/mockup-cards.jpg" width="1920" height="1080" loading="lazy" alt="A set of six FAÇADES postcards with a dark green sleeve."><figcaption>Mockup 03 · Postcard set with sleeve.</figcaption></figure>
    <figure class="is-third reveal"><video src="mockups/videos/FACADES_series_reel_4x5.mp4" poster="../assets/img/posters/paris.jpg" muted loop playsinline autoplay preload="metadata" aria-label="Reel: each poster building itself, city after city."></video><figcaption>Motion · Series reel, 4:5 for Instagram.</figcaption></figure>
    <figure class="is-third reveal"><video src="mockups/videos/FACADES_03_lisbon_4x5.mp4" poster="../assets/img/posters/lisbon.jpg" muted loop playsinline autoplay preload="metadata" aria-label="The Lisbon poster building itself."></video><figcaption>Motion · No. 03 Lisbon builds itself.</figcaption></figure>
    <figure class="is-third reveal"><video src="mockups/videos/FACADES_05_havana_4x5.mp4" poster="../assets/img/posters/havana.jpg" muted loop playsinline autoplay preload="metadata" aria-label="The Havana poster building itself."></video><figcaption>Motion · No. 05 Havana builds itself.</figcaption></figure>
  </div>
</section>

{credits_block(r)}
"""
    write("argd4190/index.html", page(r, title="ARGD 4190 class project", body=body, course="overview", path="argd4190/",
                                      desc="FAÇADES, a final project for ARGD 4190: the p5.js sketch, the 11 × 17 poster, the presentation, process, mockups and credits."))


# ---------------------------------------------------------------- sketch page

def sketch_page():
    r = "../../"
    cities = "".join(
        f'<button type="button" data-city-button="{p["city"]}" aria-pressed="{str(i == 0).lower()}"><i style="--c:{p["palette"][0]["hex"]}"></i>{p["name"]}<kbd>{i + 1}</kbd></button>'
        for i, p in enumerate(PRINTS))
    body = f"""
<div class="wrap" style="padding-top:clamp(20px,3vw,40px)">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">ARGD 4190</a><span aria-hidden="true">/</span><span aria-current="page">Sketch</span></nav>
  <div class="lab">
    <div class="lab-stage" data-sky style="--sky:{PRINTS[0]['sky']}">
      <div class="sketch-host" id="facades" data-url data-keys data-click data-animate="load" data-duration="3400" aria-label="The FAÇADES sketch. Click for a new street."></div>
    </div>
    <aside class="lab-panel" aria-label="Sketch controls">
      <div>
        <p class="eyebrow">p5.js sketch</p>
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
        <a class="text-link" href="../../sketch/sketch.js">Read sketch.js →</a>
        <a class="text-link" href="{SHOP['repo']}/blob/main/sketch/sketch.js" rel="noopener noreferrer">sketch.js on GitHub →</a>
        <a class="text-link" href="../process/index.html">How it was made →</a>
      </div>
    </aside>
  </div>
</div>
"""
    write("argd4190/sketch/index.html", page(r, title="Sketch", body=body, course="sketch", sketch=True, path="argd4190/sketch/",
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
    r = "../../"
    rows = "".join(f"<tr><td>{a}</td><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>" for a, b, c, d, e in GRAMMARS)
    body = f"""
<header class="page-head wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../../index.html">FAÇADES</a><span aria-hidden="true">/</span><a href="../index.html">Class project</a><span aria-hidden="true">/</span><span aria-current="page">Process</span></nav>
  <p class="eyebrow">{COURSE} · Iteration &amp; process</p>
  <h1 class="display">Process</h1>
  <p class="lede">How a brief for a generative identity became six city posters: two directions I left behind, a set of rules for each city, a first pass that worked but looked cheap, and the redraw that made it print-ready. Every sketch mentioned here runs in the browser.</p>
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
          <p><a class="text-link" href="../sketches/explorations/open-windows/index.html">Run the Open Windows sketch →</a></p>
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
      <p><a class="text-link" href="../sketches/explorations/v1-flat/index.html">Run version 1 →</a> &nbsp; <a class="text-link" href="../sketch/index.html">Run the final →</a></p></div>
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
    write("argd4190/process/index.html", page(r, title="Process", body=body, course="process", path="argd4190/process/",
                                    desc="How FAÇADES was made: explorations, six city grammars, the first pass and the redraw to print quality."))


# ---------------------------------------------------------------- presentation page

def presentation_page(n_slides):
    r = "../../"
    thumbs = "".join(f'<a href="deck.html#{i}"><img src="slides/slide-{i:02d}.jpg" width="1920" height="1080" loading="lazy" alt="Slide {i}" style="border-radius:3px;box-shadow:var(--shadow-print)"></a>' for i in range(1, n_slides + 1))
    body = f"""
<header class="page-head wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../../index.html">FAÇADES</a><span aria-hidden="true">/</span><a href="../index.html">Class project</a><span aria-hidden="true">/</span><span aria-current="page">Presentation</span></nav>
  <p class="eyebrow">{COURSE} · Presentation</p>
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
    write("argd4190/presentation/index.html", page(r, title="Presentation", body=body, course="presentation", path="argd4190/presentation/",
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
    <div><p class="eyebrow">Stamperia Façades · Series 01 · by Dylan Riegert</p><h1 class="display">Façades</h1></div>
    <div style="display:grid;gap:20px;justify-items:start">
      <p class="lede" style="color:var(--ink)">Six cities and the colours they are built from. Each print is a single street with its own architecture and palette, printed to order on archival matte paper.</p>
      <p><a class="text-link" href="../index.html#about">About the series →</a></p>
    </div>
  </header>
  {notice}
  <ul class="perks" aria-label="About the prints">
    <li><strong>Archival matte paper</strong><span>Rich, flat colour, no glare</span></li>
    <li><strong>11 × 17 in</strong><span>Fits a standard frame</span></li>
    <li><strong>Printed to order</strong><span>Made when you buy it</span></li>
    <li><strong>Secure checkout</strong><span>{"Card, Apple Pay, Google Pay via Stripe" if SHOP.get("checkout_provider") == "stripe" else "Card, Apple Pay, Shop Pay"}</span></li>
  </ul>
  <section id="prints" aria-label="Prints"><div class="print-grid">{cards}</div></section>
  {bundle_banner(r)}
  <figure class="section reveal" style="padding-bottom:0">
    <img src="../assets/img/in-use/mockup-wall.jpg" width="1920" height="1080" loading="lazy" alt="All six FAÇADES posters framed in a row on a wall." style="border-radius:var(--radius)">
    <figcaption>The full series, Charleston to Jaipur. Frames not included.</figcaption>
  </figure>
  <section class="section" aria-labelledby="faq-title">
    <div class="idea">
      <div><h2 class="h-lg" id="faq-title">Questions before you buy?</h2><p class="lede" style="margin-top:18px">Shipping, returns, framing and paper. <a class="text-link" href="info.html">Everything is on the info page →</a></p></div>
      {faq()}
    </div>
  </section>
  <p class="signature"><span>Designed, drawn and printed by</span> <strong>Dylan Riegert</strong></p>
</div>
"""
    write("shop/index.html", page(r, title="Shop", body=body, nav="shop", image="assets/img/in-use/mockup-wall.jpg", path="shop/",
                                 desc="Shop FAÇADES: six city posters, Charleston to Jaipur, printed to order on archival matte paper, 11 × 17 in."))


def bundle_banner(r):
    b = DATA.get("bundle")
    if not b or SHOP["status"] == "closed":
        return ""
    save = sum(price(p) for p in PRINTS) - b["variants"][0]["price"]
    return f"""<a class="bundle-banner reveal" href="{r}shop/{b['slug']}.html">
    <div class="bundle-stack" aria-hidden="true">{"".join(f'<img src="{r}assets/img/posters/{p["city"]}-thumb.jpg" width="550" height="850" alt="" loading="lazy">' for p in PRINTS)}</div>
    <div><p class="eyebrow">Nos. 01–06</p><h2 class="h-lg">{E(b['name'])}</h2>
      <p class="lede" style="margin-top:10px">{E(b['note'])}</p>
      <p class="bundle-price"><strong>${b['variants'][0]['price']}</strong> <s>${sum(price(p) for p in PRINTS)}</s> <span>Save ${save}</span></p>
      <span class="text-link">See the set →</span></div>
  </a>"""


def bundle_page():
    b = DATA.get("bundle")
    if not b:
        return
    r = "../"
    v0 = b["variants"][0]
    full = sum(price(p) for p in PRINTS)
    if SHOP["status"] == "closed":
        buy = '<p class="product-price">Coming soon</p>'
    else:
        buy = f"""<form class="product-buy" data-add-to-cart>
        <p class="product-price">${v0['price']} <s class="muted" style="font-size:1rem;font-weight:400">${full}</s> <span class="muted" style="font-size:.9rem;font-weight:400">· {E(v0['title'])}</span></p>
        <input type="radio" name="variant" value="0" checked hidden data-key="{b['slug']}-0" data-shopify-id="{E(v0['shopify_variant_id'])}" data-stripe-link="{E(v0.get('stripe_link', ''))}" data-title="{E(b['name'])}" data-variant="FAÇADES Nos. 01–06 · {E(v0['title'])}" data-price="{v0['price']}" data-image="assets/img/posters/charleston-thumb.jpg" data-url="shop/{b['slug']}.html">
        <div class="buy-row"><div class="qty qty--lg" role="group" aria-label="Quantity"><button type="button" data-step="-1" aria-label="Decrease quantity">−</button><input name="qty" type="number" min="1" max="10" value="1" inputmode="numeric" aria-label="Quantity"><button type="button" data-step="1" aria-label="Increase quantity">+</button></div>
        <button class="button button--full" type="submit">Add the set to cart</button></div>
        <button class="button button--full button--ghost" type="button" data-buy-now style="margin-top:10px">Buy it now</button>
        <p class="added-msg" data-added role="status" aria-live="polite"></p>
      </form>"""
    rows = "".join(f'<li><a href="{p["city"]}.html"><span>No. {p["number"]}</span> {p["name"]}</a><span class="dots" aria-hidden="true">{dots(p)}</span></li>' for p in PRINTS)
    body = f"""
<div class="wrap" style="padding-top:clamp(20px,3vw,40px)">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Shop</a><span aria-hidden="true">/</span><span aria-current="page">{E(b['name'])}</span></nav>
  <div class="product">
    <div class="product-gallery">
      <img src="../assets/img/in-use/mockup-wall.jpg" width="1920" height="1080" alt="All six FAÇADES posters framed in a row on a wall." style="border-radius:var(--radius)">
      <div class="set-grid">{"".join(f'<a href="{p["city"]}.html" style="--sky:{p["sky"]}"><img src="../assets/img/posters/{p["city"]}-thumb.jpg" width="550" height="850" loading="lazy" alt="No. {p["number"]} {p["name"]}"></a>' for p in PRINTS)}</div>
    </div>
    <div class="product-info">
      <div><p class="eyebrow">FAÇADES · Nos. 01–06</p><h1>{E(b['name'])}</h1><p class="product-coords">Six cities, one system</p></div>
      <p class="product-note">{E(b['note'])} Save ${full - v0['price']} on buying them one by one.</p>
      {buy}
      <ul class="set-list">{rows}</ul>
      <dl class="product-specs">
        <div><dt>Paper</dt><dd>Archival matte fine-art paper, pigment inks</dd></div>
        <div><dt>Size</dt><dd>Six prints, each 11 × 17 in (27.9 × 43.2 cm), unframed</dd></div>
        <div><dt>Made</dt><dd>Printed to order as a matched set</dd></div>
        <div><dt>Shipping</dt><dd>Rolled together in one tube. <a href="info.html">Shipping &amp; returns</a></dd></div>
      </dl>
    </div>
  </div>
</div>
<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@type": "Product", "name": "FAÇADES — " + b['name'], "image": SHOP['pages'] + "assets/img/in-use/mockup-wall.jpg", "description": b['note'], "brand": {"@type": "Brand", "name": "FAÇADES"}, "offers": {"@type": "Offer", "price": str(v0['price']), "priceCurrency": SHOP['currency'], "availability": "https://schema.org/InStock" if SHOP['status'] == 'live' else "https://schema.org/PreOrder"}}, ensure_ascii=False)}</script>
"""
    write(f"shop/{b['slug']}.html", page(r, title=b['name'], body=body, nav="shop", path=f"shop/{b['slug']}.html",
                                        image="assets/img/in-use/mockup-wall.jpg", desc=b['note']))


def thanks_page():
    r = "../"
    body = f"""
<header class="page-head wrap" style="min-height:55vh">
  <p class="eyebrow">Order received</p>
  <h1 class="display">Grazie.</h1>
  <p class="lede">Your order is in and a receipt is on its way to your inbox. Each print is made to order, then rolled and shipped in a tube, usually within 2–5 business days. You’ll get tracking by email when it ships.</p>
  <p class="lede" style="margin-top:14px">Questions about your order? {contact_line(r)}.</p>
  <div class="button-row" style="margin-top:28px"><a class="button" href="index.html">Back to the shop</a><a class="button button--ghost" href="info.html">Shipping &amp; returns</a></div>
</header>"""
    write("shop/thanks.html", page(r, title="Thank you", body=body, nav="shop", path="shop/thanks.html",
                                   head_extra='<meta name="robots" content="noindex">\n'))


def faq():
    ask = (f'email <a href="mailto:{E(SHOP["contact_email"])}">{E(SHOP["contact_email"])}</a>' if SHOP["contact_email"]
           else f'message me on <a href="https://www.instagram.com/{SHOP["instagram"]}/">Instagram</a>')
    items = [
        ("What size are the prints?", "11 × 17 in (27.9 × 43.2 cm), the size the series was designed at. That’s a standard frame size, so any 11 × 17 frame or a 16 × 20 frame with a mat fits."),
        ("What paper do you use?", "Archival matte fine-art paper with pigment inks, chosen because it holds the flat poster colours without glare."),
        ("How long does it take?", "Each print is made to order, then ships rolled in a sturdy tube. Printing takes 2–5 business days, and shipping in the US usually 3–6 more."),
        ("Can I return a print?", "If a print arrives damaged, misprinted or wrong, send a photo within 30 days and I’ll replace it free or refund you. Because every print is made for you, I can’t take back prints that arrive in good shape."),
        ("Do you do framing?", "Not yet. Prints ship unframed and rolled. Flatten them under a few books for a day, then frame in any 11 × 17 in frame, or a 16 × 20 in frame with a mat."),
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
            f'data-key="{p["city"]}-{k}" data-shopify-id="{E(v["shopify_variant_id"])}" data-stripe-link="{E(v.get("stripe_link", ""))}" data-title="{p["name"]}" '
            f'data-variant="FAÇADES No. {p["number"]} · {E(v["title"])}" data-price="{v["price"]}" '
            f'data-image="assets/img/posters/{p["city"]}-thumb.jpg" data-url="shop/{p["city"]}.html">'
            for k, v in enumerate(p["variants"]))
        buy = f"""<form class="product-buy" data-add-to-cart>
        <p class="product-price">${v0['price']} <span class="muted" style="font-size:.9rem;font-weight:400">· {E(v0['title'])}</span></p>
        {radios}
        <div class="buy-row"><div class="qty qty--lg" role="group" aria-label="Quantity"><button type="button" data-step="-1" aria-label="Decrease quantity">−</button><input name="qty" type="number" min="1" max="10" value="1" inputmode="numeric" aria-label="Quantity"><button type="button" data-step="1" aria-label="Increase quantity">+</button></div>
        <button class="button button--full" type="submit">Add to cart</button></div>
        <button class="button button--full button--ghost" type="button" data-buy-now style="margin-top:10px">Buy it now</button>
        <p class="added-msg" data-added role="status" aria-live="polite"></p>
      </form>"""
    body = f"""
<div class="wrap" style="--sky:{p['sky']};padding-top:clamp(20px,3vw,40px)">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Shop</a><span aria-hidden="true">/</span><span aria-current="page">No. {p['number']} {p['name']}</span></nav>
  <div class="product">
    <div class="product-gallery">
      <div class="product-stage">
        <div class="stage-poster" data-loupe="../assets/img/posters/{p['city']}-large.jpg">
          <img data-main src="../assets/img/posters/{p['city']}.jpg" width="1100" height="1700" alt="FAÇADES No. {p['number']}, {p['name']} print: a street of {p['name']} with the city’s five-colour palette below.">
        </div>
        <p class="stage-actions"><span></span><span class="loupe-hint">Hover to see the print up close</span></p>
      </div>
      <div class="product-thumbs" role="group" aria-label="More views">
        <button type="button" data-view="../assets/img/posters/{p['city']}-detail.jpg" aria-label="Close-up of the print"><img src="../assets/img/posters/{p['city']}-detail.jpg" width="1000" height="870" loading="lazy" alt=""></button>
        <button type="button" data-view="../assets/img/in-use/mockup-wall.jpg" aria-label="The series framed on a wall"><img src="../assets/img/in-use/mockup-wall.jpg" width="1920" height="1080" loading="lazy" alt="" style="object-position:{i * 20}% 50%"></button>
      </div>
      <div class="viewer" data-viewer hidden><button type="button" class="viewer-close" data-viewer-close aria-label="Close">Close</button><img alt=""></div>
    </div>
    <div class="product-info">
      <div><p class="eyebrow">FAÇADES · No. {p['number']} of 06</p><h1>{p['name']}</h1><p class="product-coords">{p['coords']}</p></div>
      <p class="product-note">{E(p['note'])}</p>
      {buy}
      <dl class="product-specs">
        <div><dt>Landmarks</dt><dd>{E(p.get('landmarks', ''))}</dd></div>
        <div><dt>Paper</dt><dd>Archival matte fine-art paper, pigment inks</dd></div>
        <div><dt>Size</dt><dd>11 × 17 in (27.9 × 43.2 cm), unframed</dd></div>
        <div><dt>Made</dt><dd>Printed to order, so nothing goes to waste</dd></div>
        <div><dt>Shipping</dt><dd>Rolled in a tube. <a href="info.html">Shipping &amp; returns</a></dd></div>
      </dl>
      <ul class="chips" aria-label="Palette">{chips}</ul>
      <div class="seed-note"><strong>Signed in the plate</strong><p>Every print carries the Stamperia seal and the DR chop mark of {AUTHOR}.</p></div>
      <p class="muted" style="font-size:.86rem"><a href="{prev_p['city']}.html">← {prev_p['name']}</a> &nbsp;·&nbsp; <a href="{next_p['city']}.html">{next_p['name']} →</a></p>
    </div>
  </div>
  <section class="section" aria-labelledby="more-title">
    <div class="section-head"><h2 class="h-lg" id="more-title">The rest of the series</h2><a class="text-link" href="index.html">All prints →</a></div>
    <div class="print-grid">{others}</div>
  </section>
</div>
{'' if SHOP['status'] == 'closed' else f'<div class="buy-bar" data-buy-bar><span><strong>{p["name"]}</strong> · ${v0["price"]}</span><button class="button" type="button" data-buy-bar-add>Add to cart</button></div>'}
<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@type": "Product", "name": f"FAÇADES No. {p['number']} — {p['name']}", "image": SHOP['pages'] + f"assets/img/posters/{p['city']}.jpg", "description": f"FAÇADES No. {p['number']}, {p['name']}. A city poster in five colours taken from the place. Archival matte print, 11 × 17 in.", "brand": {"@type": "Brand", "name": "FAÇADES"}, "offers": {"@type": "Offer", "price": str(v0['price']), "priceCurrency": SHOP['currency'], "availability": "https://schema.org/InStock" if SHOP["status"] == "live" else "https://schema.org/PreOrder"}}, ensure_ascii=False)}</script>
"""
    write(f"shop/{p['city']}.html", page(r, title=f"No. {p['number']} {p['name']} print", body=body, nav="shop", path=f"shop/{p['city']}.html",
                                        image=f"assets/img/posters/{p['city']}.jpg",
                                        desc=f"FAÇADES No. {p['number']}, {p['name']}. A city poster in five colours taken from the place. Archival matte print, 11 × 17 in."))


def contact_line(r=""):
    if SHOP["contact_email"]:
        return f'email <a href="mailto:{E(SHOP["contact_email"])}">{E(SHOP["contact_email"])}</a>'
    return f'send a message on <a href="https://www.instagram.com/{SHOP["instagram"]}/" rel="noopener noreferrer">Instagram (@{SHOP["instagram"]})</a>'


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
      <p>Every print is made to order and ships rolled in a sturdy tube. Printing takes 2–5 business days. US shipping usually takes 3–6 more, and you’ll get a tracking link by email. International shipping is calculated at checkout. Any import duties or taxes charged by your country are paid on delivery.</p>
      <h2 class="h-md" style="margin:40px 0 16px" id="cancellations">Orders &amp; cancellations</h2>
      <p>You can cancel an order for a full refund within 24 hours of placing it, before it goes to print. After that it is already being made for you.</p>
      <p>If your order can’t ship within the time stated here, I’ll email you with a new date and you can choose to wait or cancel for a full, prompt refund.</p>
      <p>Please check your shipping address at checkout. If a parcel is returned because the address was wrong or incomplete, I’ll resend it once you cover the new postage.</p>
      <h2 class="h-md" style="margin:40px 0 16px" id="returns">Returns &amp; refunds</h2>
      <p>If a print arrives damaged, misprinted or isn’t what you ordered, send a photo within 30 days of delivery and I’ll replace it free, or refund you if you prefer. You don’t need to send it back. If a parcel is lost in transit, I’ll reprint and resend it. If tracking shows it was delivered but you can’t find it, tell me within 14 days and I’ll open a claim with the carrier and help you sort it out.</p>
      <p>Because every print is made for you, I can’t accept returns of prints that arrive in good shape. This doesn’t affect any rights you have under the consumer laws where you live. Refunds go back to the original payment method, usually within 5–10 business days.</p>
      <p>To start a claim, {contact_line(r)} with your order number. Please do this before disputing the charge with your bank; it is almost always faster.</p>
      <h2 class="h-md" style="margin:40px 0 16px" id="printing">Paper &amp; printing</h2>
      <p>Archival matte fine-art paper with pigment inks. Each print is made from a 300 dpi master file, so type and linework stay crisp at full size. Colours on screens vary, so the print can look slightly different from your display.</p>
      <h2 class="h-md" style="margin:40px 0 16px">Framing</h2>
      <p>The prints are 11 × 17 in, a standard frame size. For a mat, use a 16 × 20 in frame with an 11 × 17 opening. Frames are not included.</p>
      <p class="muted" style="margin-top:32px">Last updated {UPDATED}. This policy is part of the <a href="../legal/terms.html">terms of sale</a>. See also the <a href="../legal/privacy.html">privacy policy</a>.</p>
    </div>
    {faq()}
  </div>
</div>
"""
    write("shop/info.html", page(r, title="Shipping & returns", body=body, nav="shop", path="shop/info.html"))


# ---------------------------------------------------------------- legal (legal/)
# Plain-language templates. Dylan should review them, and ideally have them checked,
# before the shop takes real orders. They are not legal advice.

UPDATED = "December 9, 2026"


def legal_page(slug, title, lede, sections):
    r = "../"
    toc = "".join(f'<li><a href="#{sid}">{head}</a></li>' for sid, head, _ in sections)
    secs = "".join(f'<section id="{sid}"><h2>{head}</h2>{text}</section>' for sid, head, text in sections)
    body = f"""
<!-- Template text: review before the shop goes live. Not legal advice. -->
<header class="page-head wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">FAÇADES</a><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>
  <h1 class="display">{title}</h1>
  <p class="lede">{lede}</p>
  <p class="muted" style="margin-top:12px;font-size:.9rem">Last updated {UPDATED}</p>
</header>
<div class="wrap legal">
  <nav class="legal-toc" aria-label="On this page"><p class="eyebrow">On this page</p><ol>{toc}</ol>
    <p class="eyebrow" style="margin-top:28px">Policies</p><ul>
      <li><a href="privacy.html"{" aria-current=page" if slug == "privacy" else ""}>Privacy</a></li>
      <li><a href="terms.html"{" aria-current=page" if slug == "terms" else ""}>Terms</a></li>
      <li><a href="cookies.html"{" aria-current=page" if slug == "cookies" else ""}>Cookies</a></li>
      <li><a href="../shop/info.html#returns">Shipping &amp; returns</a></li></ul></nav>
  <div class="prose legal-body">{secs}</div>
</div>
"""
    write(f"legal/{slug}.html", page(r, title=title, body=body, path=f"legal/{slug}.html",
                                    desc=f"{title} for FAÇADES, a city poster series printed to order by {AUTHOR}."))


def legal_pages():
    who = f"FAÇADES is a poster series designed and sold by {AUTHOR}, based in Georgia, USA (“I”, “me”)."
    contact = contact_line()
    stripe = SHOP.get("checkout_provider") == "stripe"
    PROV = "Stripe" if stripe else "Shopify"
    shopify_privacy = ('<a href="https://stripe.com/privacy" rel="noopener noreferrer">Stripe’s privacy policy</a>' if stripe
                       else '<a href="https://www.shopify.com/legal/privacy" rel="noopener noreferrer">Shopify’s privacy policy</a>')
    legal_page("privacy", "Privacy policy",
        "What this site collects, why, and what you can ask me to do with it. In short: browsing collects nothing, and orders collect only what’s needed to make and ship your print.",
        [("who", "Who I am", f"<p>{who} This policy covers this website and orders placed through it.</p>"),
         ("browsing", "Browsing the site",
          "<p>I don’t use analytics, advertising or tracking of any kind, and the site sets no cookies. Your cart is saved in your own browser (local storage) so it’s still there when you come back. It never leaves your device until you choose to check out.</p>"
          "<p>The site is hosted on GitHub Pages. Like any web host, GitHub may log technical data such as your IP address to keep the service secure. See "
          '<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer">GitHub’s privacy statement</a>.</p>'),
         ("orders", "When you order",
          f"<p>Checkout and payment are handled by {PROV}. Your name, email, shipping address and payment details are collected there under {shopify_privacy}. I never see or store your card number.</p>"
          "<p>I receive your order details so I can make and ship your print, and I share your name and shipping address with my print and shipping partners only for that purpose.</p>"),
         ("processors", "Who else handles it",
          f"<p>Only the services needed to run the shop: {PROV} (checkout, payment and fraud prevention), my print and fulfilment partner (to make and ship your print), the shipping carrier (to deliver it), my email provider (to answer you) and GitHub Pages (to host the site). Each handles your data under its own privacy policy and only for that job.</p>"),
         ("basis", "Legal basis (EU, UK and similar laws)",
          "<p>I use your order details because I need them to perform our contract, keep records because the law requires it, and answer messages because you asked me to. If you are outside the US, your information is processed in the United States.</p>"),
         ("use", "How I use your information",
          "<ul><li>To make, ship and support your order, including replacements and refunds.</li><li>To answer messages you send me.</li><li>To keep records I’m required to keep for tax and accounting.</li></ul>"
          "<p>I don’t sell your personal information, share it for advertising, or send marketing emails unless you sign up for them.</p>"),
         ("keeping", "How long I keep it", "<p>Order records are kept as long as tax and accounting rules require, usually up to seven years. Messages are deleted when they’re no longer needed.</p>"),
         ("rights", "Your choices and rights",
          f"<p>You can ask what information I have about you, ask me to correct it, or ask me to delete it, unless I have to keep it by law. Depending on where you live, for example in California or the EU, you may have further rights, and I’ll honour them. To make a request, {contact}. I’ll reply within 30 days and won’t treat you differently for asking.</p>"
          "<p>I don’t sell or share personal information as those terms are defined under California law, so there is nothing to opt out of. The site doesn’t track you across other sites, so browser signals such as Do Not Track and Global Privacy Control have nothing to switch off.</p>"),
         ("security", "Security", f"<p>The site is served only over HTTPS, loads no third-party scripts, and limits what it can load with a content security policy. Payments happen on {PROV}’s secure checkout.</p>"),
         ("breach", "If something goes wrong", "<p>If a security problem ever affects your information, I’ll tell you without undue delay and as the law requires.</p>"),
         ("children", "Children", "<p>The shop isn’t aimed at children under 13, and I don’t knowingly collect their information.</p>"),
         ("changes", "Changes and contact", f"<p>If this policy changes, the new version will be posted here with a new date. Questions? {contact[0].upper() + contact[1:]}.</p>")])
    legal_page("terms", "Terms of use & sale",
        "The rules for using this site and buying a print, in plain language.",
        [("about", "About these terms", f"<p>{who} By using this site or placing an order, you agree to these terms, the <a href=\"privacy.html\">privacy policy</a> and the <a href=\"../shop/info.html\">shipping &amp; returns policy</a>. If you don’t agree, please don’t use the site.</p>"
          "<p>To place an order you must be at least 18, or have a parent or guardian’s permission.</p>"),
         ("artwork", "Artwork and copyright",
          f"<p>The FAÇADES posters, images, videos and text are © 2026 {AUTHOR}. All rights reserved. Buying a print gives you the print, for personal display. It doesn’t give you the right to copy, resell, or reproduce the design, including on other products or with AI tools.</p>"
          "<p>The typefaces, Instrument Serif and Inter, are used under the SIL Open Font License.</p>"),
         ("depictions", "Places and landmarks",
          "<p>The prints are original artistic interpretations of public streets and well-known buildings, drawn from general knowledge and not traced from photographs. FAÇADES is not affiliated with, sponsored by or endorsed by any city, government, landmark, building owner or organisation shown or named. Names of places and landmarks are used only to describe what each print depicts.</p>"),
         ("site", "Using the site", "<p>Please don’t try to break, overload, or get unauthorised access to the site or the shop, or use them for anything unlawful.</p>"),
         ("orders", "Orders and prices",
          "<p>Prices are in US dollars. Shipping and any sales tax are shown at checkout before you pay. Your order is accepted when you get a confirmation email. If a price is listed wrongly or a print can’t be made, I’ll tell you and refund you in full.</p>"
          "<p>I may limit quantities, and may refuse or cancel an order, with a full refund, if it looks fraudulent, is placed for resale, or breaks these terms.</p>"),
         ("payment", "Payment", f"<p>Payments are processed by {PROV}. I never see or store your full card details.</p>"
          f"<p>If something is wrong with an order, please contact me before disputing the charge with your bank. Most problems are fixed with a free replacement or refund, faster than a chargeback. To reach me, {contact}.</p>"),
         ("prints", "The prints", "<p>Each print is made to order on archival matte paper. Screens show colour differently, so small differences between the screen and the print are normal and aren’t a defect.</p>"),
         ("shipping", "Shipping, cancellations and returns",
          '<p>Delivery times are estimates. The cancellation window, how to report a damaged, wrong or lost print, and how refunds work are on the <a href="../shop/info.html">shipping &amp; returns page</a>, which is part of these terms.</p>'),
         ("warranty", "Disclaimer",
          "<p>Apart from the promises in these terms and the shipping &amp; returns policy, the site and the prints are provided “as is”, without other warranties, express or implied, to the extent the law allows. Prints are decorative art and aren’t meant for any other use.</p>"),
         ("liability", "Liability",
          "<p>The site and the prints are provided as described, and I do my best to keep everything accurate and working. As far as the law allows, my total liability for any order is limited to the amount you paid for it, and I’m not liable for indirect losses. Nothing in these terms limits rights you have under consumer law that can’t be waived.</p>"),
         ("indemnity", "Misuse",
          "<p>If you misuse the site or the artwork, for example by copying or reselling the designs, you are responsible for the claims and costs that follow.</p>"),
         ("events", "Things outside my control",
          "<p>I’m not responsible for delays or failures caused by events outside my reasonable control, such as carrier delays, severe weather, outages or supplier problems. If one affects your order, I’ll tell you and you can cancel for a full refund.</p>"),
         ("law", "Governing law and disputes",
          "<p>These terms are governed by the laws of the State of Georgia, USA. If we disagree about something, please contact me first and we’ll try to sort it out informally within 30 days. If we can’t, either of us may bring the claim in small claims court, or otherwise in the state or federal courts for Athens-Clarke County, Georgia. Claims are brought individually, not as part of a class, to the extent the law allows. None of this affects mandatory consumer protections where you live.</p>"),
         ("general", "The rest",
          "<p>If any part of these terms can’t be enforced, the rest still applies. If I don’t enforce a term straight away, I haven’t given it up. These terms, with the policies they link to, are the whole agreement between us about your order.</p>"),
         ("changes", "Changes and contact", f"<p>I may update these terms. The version on this page when you place an order applies to that order. Questions? {contact[0].upper() + contact[1:]}.</p>")])
    legal_page("accessibility", "Accessibility",
        "I want everyone to be able to browse and buy from FAÇADES.",
        [("goal", "The goal", "<p>The site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. It works with a keyboard and screen readers, respects reduced-motion settings, uses real text rather than images of text, and describes every print in its image text.</p>"),
         ("known", "Known limits", "<p>The posters are visual art, so their full detail can’t be put into words. Each product page lists the print’s city, landmarks and five colours by name. Checkout is run by a third party and follows its own accessibility standards.</p>"),
         ("help", "Need help?", f"<p>If something doesn’t work for you, or you’d like help placing an order, {contact}. I’ll reply within two business days and can take your order directly.</p>")])
    legal_page("notice", "Legal notice",
        "Who runs this shop, how to reach me, and how the artwork is protected.",
        [("seller", "The seller", f"<p>Stamperia Façades is a print studio run by {AUTHOR}, an individual based in Athens, Georgia, USA. To contact me about an order, a policy or a legal question, {contact}.</p>"),
         ("copyright", "Copyright", f"<p>All FAÇADES artwork, photographs and text are © 2026 {AUTHOR}. All rights reserved. No part may be copied, reproduced, sold or used to train or prompt AI systems without written permission.</p>"),
         ("report", "Reporting copies", f"<p>If you see FAÇADES artwork sold or posted without permission, please let me know: {contact}.</p>"),
         ("affiliation", "No affiliation", "<p>The prints depict real places. FAÇADES is not affiliated with, sponsored by or endorsed by any city, government, landmark, building owner or organisation shown or named.</p>"),
         ("policies", "Policies", '<p>Read the <a href="terms.html">terms of sale</a>, the <a href="../shop/info.html">shipping &amp; returns policy</a>, the <a href="privacy.html">privacy policy</a>, the <a href="cookies.html">cookie policy</a> and the <a href="accessibility.html">accessibility statement</a>.</p>')])
    legal_page("cookies", "Cookie policy",
        "This site doesn’t use cookies. Here is exactly what it stores in your browser, and why.",
        [("none", "No tracking cookies", "<p>FAÇADES sets no cookies and uses no analytics, advertising or social media trackers. There is nothing to opt out of.</p>"),
         ("storage", "What’s stored in your browser",
          "<p>Two small items are kept in your browser’s local storage. They stay on your device and are never sent to me.</p>"
          '<div class="table-scroll"><table class="grammar"><thead><tr><th>Name</th><th>What it does</th><th>How long</th></tr></thead><tbody>'
          "<tr><td><code>facades-cart-v1</code></td><td>Remembers what’s in your cart</td><td>Until you check out or clear it</td></tr>"
          "<tr><td><code>facades-notice</code></td><td>Remembers that you closed the cookie notice</td><td>Until you clear it</td></tr></tbody></table></div>"
          "<p>Both are strictly necessary for the site to work as you’d expect, so they don’t need consent.</p>"),
         ("checkout", "At checkout", f"<p>When you check out, you go to {PROV}’s secure checkout, which uses its own cookies to process your order and prevent fraud. Those are covered by {shopify_privacy}.</p>"),
         ("clear", "Clearing it", "<p>You can clear this site’s data at any time in your browser’s settings, usually under privacy or site data. Your cart will be emptied.</p>"),
         ("changes", "Changes", "<p>If I ever add analytics or anything else that stores data in your browser, this page will be updated first, and anything that isn’t strictly necessary will ask for your consent before it runs.</p>")])


def not_found():
    body = """
<header class="page-head wrap" style="min-height:50vh">
  <p class="eyebrow">404</p>
  <h1 class="display">Wrong street.</h1>
  <p class="lede">This page doesn’t exist. Try the <a class="text-link" href="/final_project/index.html">home page</a> or the <a class="text-link" href="/final_project/shop/index.html">shop</a>.</p>
</header>"""
    write("404.html", page("/final_project/", title="Page not found", body=body))


def meta_files():
    """Web app manifest (the icon when the site is saved to a home screen) and sitemap.xml."""
    base = SHOP["pages"]
    write("site.webmanifest", json.dumps({
        "name": "FAÇADES", "short_name": "FAÇADES", "start_url": "./index.html", "display": "standalone",
        "background_color": "#F4F0E5", "theme_color": "#F4F0E5",
        "icons": [{"src": "assets/img/icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
                  {"src": "assets/img/icons/icon-512.png", "sizes": "512x512", "type": "image/png"}]},
        ensure_ascii=False, indent=2) + "\n")
    pages = (["", "shop/", "shop/info.html"] + [f"shop/{p['city']}.html" for p in PRINTS] + ["shop/set.html"]
             + [
                "legal/privacy.html", "legal/terms.html", "legal/cookies.html", "legal/accessibility.html", "legal/notice.html"])
    urls = "".join(f"  <url><loc>{base}{u}</loc></url>\n" for u in pages)
    write("sitemap.xml", f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}</urlset>\n')


if __name__ == "__main__":
    import glob
    n = len(glob.glob(os.path.join(ROOT_DIR, "argd4190", "presentation", "slides", "slide-*.jpg"))) or 15
    landing()
    course_page()
    sketch_page()
    process_page()
    presentation_page(n)
    shop_index()
    for i, p in enumerate(PRINTS):
        product(p, i)
    bundle_page()
    thanks_page()
    shop_info()
    legal_pages()
    not_found()
    meta_files()
