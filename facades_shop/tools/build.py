"""Build the FAÇADES site: plain HTML files that work on GitHub Pages and
straight from the folder (double-click index.html), with no server or build step
for the reader.

    python3 tools/build.py

Reads data/site.json (shop settings, prices, Shopify variant ids, the six prints)
and writes every page of the shop: index.html, shop/, legal/, 404.html,
site.webmanifest and sitemap.xml.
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

AUTHOR = "Dylan Riegert"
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
         scripts=(), cart=True, head_extra="", path=""):
    """r = path back to the site root from this page ('' or '../')."""
    full_title = f"{title} — FAÇADES" if title else "FAÇADES — Six cities and the colours they are built from"
    links = "".join(
        f'<li><a href="{r}{href}"{" aria-current=page" if key == nav else ""}>{label}</a></li>'
        for key, label, href in NAV)
    cart_btn = ('<li><button class="cart-toggle" type="button" data-cart-open aria-controls="cart" aria-expanded="false">'
                'Cart <span class="cart-count" data-cart-count>0</span></button></li>') if SHOP["status"] != "closed" else ""
    shop_js = {"status": SHOP["status"], "provider": SHOP.get("checkout_provider", "shopify"), "domain": SHOP["shopify_domain"], "token": SHOP["storefront_token"],
               "apiVersion": SHOP["api_version"], "currency": SHOP["currency"], "email": SHOP["contact_email"],
               "instagram": SHOP["instagram"]}
    config = (f'document.documentElement.classList.add("js"); window.ROOT = "{r}"; '
              f'window.SHOP = {json.dumps(shop_js)};')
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
<div class="announce"><p>Free shipping on every US order</p></div>
<header class="site-header" data-header>
  <div class="site-nav">
    <a class="wordmark" href="{r}index.html" aria-label="FAÇADES, home"><svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="12" width="7" height="15" fill="#E9AFA3"/><rect x="12.5" y="8" width="7" height="19" fill="#A9C7D8"/><rect x="20" y="13" width="7" height="14" fill="#F2D58E"/><circle cx="24" cy="7" r="3" fill="#E8A48F"/><rect x="4" y="27" width="24" height="1.6" fill="currentColor"/></svg><strong>FAÇADES</strong></a>
    <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main"><ul class="nav-links">{links}{cart_btn}</ul></nav>
  </div>
</header>
<main id="main">
{body}
</main>
{footer(r)}
{cart_drawer(r) if cart and SHOP["status"] != "closed" else ""}
<script src="{r}assets/js/site.js" defer></script>
{'<script src="' + r + 'assets/js/cart.js" defer></script>' if cart and SHOP["status"] != "closed" else ""}
{extra}</body>
</html>
"""


def footer(r):
    contact = (f'<li><a href="mailto:{E(SHOP["contact_email"])}">Email</a></li>' if SHOP["contact_email"] else "")
    return f"""<footer class="site-footer">
  <div class="footer-grid">
    <div><h2>Six cities and the colours they are built from.</h2><p style="margin-top:14px;font:italic 400 1.2rem/1.2 var(--serif)">FAÇADES — a print studio by Dylan Riegert</p></div>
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


# ---------------------------------------------------------------- landing page

def landing():
    r = ""
    char = PRINTS[0]
    cards = "".join(print_card(p, r) for p in PRINTS)
    body = f"""
<section class="hero wrap" aria-labelledby="hero-title">
  <div class="hero-grid">
    <div class="hero-copy">
      <div class="ribbon" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
      <p class="eyebrow">Series 01</p>
      <h1 class="display" id="hero-title">Façades</h1>
      <p class="hero-sub">Six cities and the colours they are built from.</p>
      <p class="lede">Six streets, six palettes, one series. Archival prints, 11 × 17 in, from $45.</p>
      <div class="button-row">
        <a class="button" href="shop/index.html">Shop the prints</a>
        <a class="text-link" href="shop/set.html">Or the complete series →</a>
      </div>
    </div>
    <div>
      <a class="stage" data-showcase href="shop/{char['city']}.html" style="--sky: {char['sky']};" aria-label="Shop the {char['name']} print">
        <div class="stage-poster"><img data-showcase-img src="assets/img/posters/{char['city']}.jpg" width="1100" height="1700" alt="FAÇADES No. 01, Charleston print"></div>
      </a>
      <div class="stage-caption"><span data-showcase-name>No. 01 · Charleston</span><a class="text-link" data-showcase-link href="shop/{char['city']}.html">View the print →</a></div>
    </div>
  </div>
</section>

<section class="section wrap" id="series" aria-labelledby="series-title" style="padding-top:0">
  <div class="section-head reveal">
    <div><h2 class="h-xl" id="series-title">The series</h2></div>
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
    </div>
  </div>
</section>

"""
    write("index.html", page(r, title="", body=body, nav="", path=""))


# ---------------------------------------------------------------- shop

def shop_index():
    r = "../"
    cards = "".join(print_card(p, r) for p in PRINTS)
    notice = ('<p class="notice"><strong>Opening soon.</strong><span>You can browse and fill your cart now. Checkout switches on when the first print run is ready.</span></p>'
              if SHOP["status"] == "preview" else "")
    body = f"""
<div class="wrap">
  <header class="shop-hero">
    <div><p class="eyebrow">Series 01</p><h1 class="display">The prints</h1></div>
    <div style="display:grid;gap:20px;justify-items:start">
      <p class="lede" style="color:var(--ink)">Six cities and the colours they are built from. Each one printed to order on archival matte paper.</p>
      <p><a class="text-link" href="../index.html#about">About the series →</a></p>
    </div>
  </header>
  <div class="ribbon" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  {notice}
  <section id="prints" aria-label="Prints"><div class="print-grid">{cards}</div></section>
  {bundle_banner(r)}
  <section class="section" aria-labelledby="faq-title">
    <div class="idea">
      <div><h2 class="h-lg" id="faq-title">Questions before you buy?</h2><p class="lede" style="margin-top:18px">Shipping, returns, framing and paper. <a class="text-link" href="info.html">Everything is on the info page →</a></p></div>
      {faq()}
    </div>
  </section>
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
        ("How long does it take?", "Each print is made to order, then ships rolled in a sturdy tube with tracking. Printing takes 2–5 business days, and US shipping, which is free, usually 3–6 more."),
        ("Do you ship outside the US?", "Not yet. For now the shop ships within the US only. International shipping is coming."),
        ("Can I return a print?", "If a print arrives damaged, misprinted or wrong, send a photo within 30 days and I’ll replace it free or refund you. Because every print is made for you, I can’t take back prints that arrive in good shape."),
        ("Do you do framing?", "Not yet. Prints ship unframed and rolled. Flatten them under a few books for a day, then frame in any 11 × 17 in frame, or a 16 × 20 in frame with a mat."),
    ]
    return '<div class="faq">' + "".join(f"<details><summary>{q}</summary><div><p>{a}</p></div></details>" for q, a in items) + "</div>"


def product(p, i):
    r = "../"
    v0 = p["variants"][0]
    chips = "".join(f'<li style="--c:{c["hex"]}">{c["name"]}<span>{c["hex"]}</span></li>' for c in p["palette"])
    others = "".join(print_card(PRINTS[(i + k) % 6], r) for k in (1, 2, 3))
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
        <div><dt>Shipping</dt><dd>Free in the US, rolled in a tube. <a href="info.html">Details</a></dd></div>
      </dl>
      <ul class="chips" aria-label="Palette">{chips}</ul>
      <p class="muted" style="font-size:.86rem"><a href="{prev_p['city']}.html">← {prev_p['name']}</a> &nbsp;·&nbsp; <a href="{next_p['city']}.html">{next_p['name']} →</a></p>
    </div>
  </div>
  <section class="section" aria-labelledby="more-title">
    <div class="section-head"><h2 class="h-lg" id="more-title">Next in the series</h2><a class="text-link" href="index.html">All six →</a></div>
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
      <p>Every print is made to order and ships rolled in a sturdy tube. Printing takes 2–5 business days. Shipping within the US is free and usually takes 3–6 more, and you’ll get a tracking link by email. For now the shop ships within the US only.</p>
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
        [("seller", "The seller", f"<p>FAÇADES is a print studio run by {AUTHOR}, an individual based in Athens, Georgia, USA. To contact me about an order, a policy or a legal question, {contact}.</p>"),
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
    # GitHub Pages serves 404.html for any missing path, so links here are absolute,
    # from the site's own address in data/site.json ("pages").
    from urllib.parse import urlparse
    base = urlparse(SHOP["pages"]).path or "/"
    body = f"""
<header class="page-head wrap" style="min-height:50vh">
  <p class="eyebrow">404</p>
  <h1 class="display">Wrong street.</h1>
  <p class="lede">This page doesn’t exist. Try the <a class="text-link" href="{base}index.html">home page</a> or the <a class="text-link" href="{base}shop/index.html">shop</a>.</p>
</header>"""
    write("404.html", page(base, title="Page not found", body=body))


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
    landing()
    shop_index()
    for i, p in enumerate(PRINTS):
        product(p, i)
    bundle_page()
    thanks_page()
    shop_info()
    legal_pages()
    not_found()
    meta_files()
