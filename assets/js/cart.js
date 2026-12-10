// Cart drawer + Shopify checkout.
// The cart lives in localStorage. At checkout it is sent to Shopify's
// Storefront API (cartCreate), and the visitor goes to Shopify's secure checkout.
// Settings come from window.SHOP, which tools/build.py writes into every page
// from data/site.json. Paths are stored from the site root and prefixed with
// window.ROOT, so the cart works on every page, locally and on GitHub Pages.
(function () {
  "use strict";

  var SHOP = window.SHOP || { status: "preview" };
  var KEY = "facades-cart-v1";
  var ROOT = window.ROOT || "";
  var drawer = document.getElementById("cart");
  if (!drawer) return;

  var scrim = document.querySelector(".cart-scrim");
  var linesEl = drawer.querySelector("[data-cart-lines]");
  var emptyEl = drawer.querySelector("[data-cart-empty]");
  var footEl = drawer.querySelector("[data-cart-foot]");
  var subtotalEl = drawer.querySelector("[data-cart-subtotal]");
  var statusEl = drawer.querySelector("[data-cart-status]");
  var checkoutBtn = drawer.querySelector("[data-cart-checkout]");
  var toggles = document.querySelectorAll("[data-cart-open]");
  var lastFocus = null;

  var money = new Intl.NumberFormat("en-US", { style: "currency", currency: SHOP.currency || "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 });

  // ---- storage ----------------------------------------------------------
  // Only keep well-formed lines: a stored cart is never trusted as-is.
  var SAFE_PATH = /^(shop|assets)\/[\w\-\/.]+$/;
  function clean(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(function (l) {
      return l && typeof l.key === "string" && typeof l.title === "string" && typeof l.variant === "string" &&
        SAFE_PATH.test(l.url) && SAFE_PATH.test(l.image) && isFinite(l.price) && l.price > 0;
    }).map(function (l) {
      return { key: l.key, stripeLink: /^https:\/\/(buy\.stripe\.com|checkout\.stripe\.com)\/[\w\-\/?=&]+$/.test(String(l.stripeLink || "")) ? String(l.stripeLink) : "",
               shopifyId: /^\d*$/.test(String(l.shopifyId || "")) ? String(l.shopifyId || "") : "",
               title: l.title.slice(0, 80), variant: l.variant.slice(0, 120), price: Number(l.price),
               qty: Math.min(Math.max(parseInt(l.qty, 10) || 1, 1), 10), image: l.image, url: l.url };
    }).slice(0, 20);
  }
  function load() {
    try { return clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return []; }
  }
  function save(lines) {
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch (e) { /* private mode: cart lasts for this page only */ }
  }
  var lines = load();

  // ---- rendering --------------------------------------------------------
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  function render() {
    var count = 0, subtotal = 0;
    linesEl.innerHTML = lines.map(function (l, i) {
      count += l.qty; subtotal += l.qty * l.price;
      return '<li>' +
        '<a href="' + escapeHtml(ROOT + l.url) + '"><img src="' + escapeHtml(ROOT + l.image) + '" alt="" width="72" height="111"></a>' +
        '<div><p class="cart-line-title">' + escapeHtml(l.title) + '</p>' +
        '<p class="cart-line-meta">' + escapeHtml(l.variant) + '</p>' +
        '<div class="qty" role="group" aria-label="Quantity for ' + escapeHtml(l.title) + '">' +
        '<button type="button" data-qty="-1" data-i="' + i + '" aria-label="Decrease quantity">−</button>' +
        '<output aria-live="polite">' + l.qty + '</output>' +
        '<button type="button" data-qty="1" data-i="' + i + '" aria-label="Increase quantity">+</button></div>' +
        '<button type="button" class="cart-remove" data-remove="' + i + '">Remove</button></div>' +
        '<p class="cart-line-price">' + money.format(l.qty * l.price) + '</p>' +
        '</li>';
    }).join("");
    emptyEl.hidden = lines.length > 0;
    footEl.hidden = lines.length === 0;
    subtotalEl.textContent = money.format(subtotal);
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      if (el.textContent !== String(count)) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
      el.textContent = count;
    });
    toggles.forEach(function (t) { t.setAttribute("aria-label", "Cart, " + count + (count === 1 ? " item" : " items")); });
  }

  // ---- drawer -----------------------------------------------------------
  function open() {
    lastFocus = document.activeElement;
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add("is-open"); drawer.classList.add("is-open"); });
    drawer.setAttribute("aria-hidden", "false");
    toggles.forEach(function (t) { t.setAttribute("aria-expanded", "true"); });
    document.body.style.overflow = "hidden";
    setTimeout(function () { drawer.focus(); }, 50);
  }
  function close() {
    scrim.classList.remove("is-open"); drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggles.forEach(function (t) { t.setAttribute("aria-expanded", "false"); });
    document.body.style.overflow = "";
    setTimeout(function () { scrim.hidden = true; }, 300);
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-cart-open]")) { e.preventDefault(); open(); return; }
    if (e.target.closest("[data-cart-close]")) { close(); return; }
    var q = e.target.closest("[data-qty]");
    if (q) {
      var l = lines[+q.dataset.i]; if (!l) return;
      l.qty = Math.max(0, Math.min(10, l.qty + (+q.dataset.qty)));
      if (l.qty === 0) lines.splice(+q.dataset.i, 1);
      save(lines); render(); return;
    }
    var r = e.target.closest("[data-remove]");
    if (r) { lines.splice(+r.dataset.remove, 1); save(lines); render(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
  });

  // ---- add to cart (product pages) --------------------------------------
  // <form data-add-to-cart> with radio inputs carrying data-* for each variant.
  function addFrom(form, openDrawer) {
    var input = form.querySelector("input[name=variant]:checked") || form.querySelector("input[name=variant]");
    if (!input) return;
    var d = input.dataset, qtyEl = form.querySelector("input[name=qty]");
    var n = Math.min(Math.max(parseInt(qtyEl && qtyEl.value, 10) || 1, 1), 10);
    var existing = lines.filter(function (l) { return l.key === d.key; })[0];
    if (existing) existing.qty = Math.min(10, existing.qty + n);
    else lines.push({ key: d.key, stripeLink: d.stripeLink || "", shopifyId: d.shopifyId || "", title: d.title, variant: d.variant, price: +d.price, image: d.image, url: d.url, qty: n });
    lines = clean(lines); save(lines); render();
    var msg = form.querySelector("[data-added]");
    if (msg) msg.textContent = n + (n === 1 ? " print" : " prints") + " added to your cart.";
    if (openDrawer) open();
  }
  document.querySelectorAll("form[data-add-to-cart]").forEach(function (form) {
    form.addEventListener("submit", function (e) { e.preventDefault(); addFrom(form, true); });
    var qtyEl = form.querySelector("input[name=qty]");
    form.querySelectorAll("[data-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        qtyEl.value = Math.min(10, Math.max(1, (parseInt(qtyEl.value, 10) || 1) + (+b.dataset.step)));
      });
    });
    var now = form.querySelector("[data-buy-now]");
    if (now) now.addEventListener("click", function () {
      // Buy now: just this item, straight to checkout.
      var input = form.querySelector("input[name=variant]:checked") || form.querySelector("input[name=variant]");
      lines = lines.filter(function (l) { return l.key === input.dataset.key; });
      if (lines[0]) lines[0].qty = 0;
      lines = lines.filter(function (l) { return l.qty > 0; });
      addFrom(form, true); checkout();
    });
  });

  // ---- checkout ---------------------------------------------------------
  function contact() {
    return SHOP.email ? "Email " + SHOP.email + " to order." : "Message me on Instagram @" + (SHOP.instagram || "") + " to order.";
  }
  function setStatus(text, isError) {
    statusEl.textContent = text || "";
    statusEl.classList.toggle("is-error", !!isError);
  }

  // Stripe Payment Links: one link per print. A single print goes straight to
  // Stripe (quantity is adjustable there); a mixed cart gets a Pay button per print.
  function stripeCheckout() {
    var missing = lines.filter(function (l) { return !l.stripeLink; });
    if (missing.length) { setStatus("Sorry, " + missing[0].title + " can’t be bought online yet. " + contact(), true); return; }
    if (lines.length === 1) {
      setStatus("Taking you to secure checkout…");
      window.location.href = lines[0].stripeLink;
      return;
    }
    statusEl.classList.remove("is-error");
    statusEl.innerHTML = "<span>Stripe checks out one print at a time. Pay for each below (set the quantity on the next screen):</span>" +
      lines.map(function (l) {
        return '<a class="button button--full button--ghost" href="' + escapeHtml(l.stripeLink) + '">Pay for ' + escapeHtml(l.title) + " × " + l.qty + " →</a>";
      }).join("");
  }

  function checkout() {
    if (!lines.length) return;
    if (SHOP.status === "live" && SHOP.provider === "stripe") { stripeCheckout(); return; }
    if (SHOP.status !== "live" || !SHOP.domain || !SHOP.token) {
      setStatus("The shop opens soon. Checkout isn’t switched on yet, so nothing has been charged.");
      return;
    }
    var missing = lines.filter(function (l) { return !l.shopifyId; });
    if (missing.length) { setStatus("Sorry, " + missing[0].title + " can’t be bought online yet. " + contact(), true); return; }

    checkoutBtn.disabled = true;
    setStatus("Taking you to secure checkout…");
    var query = "mutation CartCreate($input: CartInput!) { cartCreate(input: $input) { cart { checkoutUrl } userErrors { message } } }";
    var input = { lines: lines.map(function (l) { return { merchandiseId: "gid://shopify/ProductVariant/" + l.shopifyId, quantity: l.qty }; }) };

    fetch("https://" + SHOP.domain + "/api/" + SHOP.apiVersion + "/graphql.json", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": SHOP.token },
      body: JSON.stringify({ query: query, variables: { input: input } })
    })
      .then(function (res) { if (!res.ok) throw new Error("HTTP " + res.status); return res.json(); })
      .then(function (json) {
        var result = json.data && json.data.cartCreate;
        var err = (json.errors && json.errors[0]) || (result && result.userErrors[0]);
        if (err || !result || !result.cart) throw new Error(err ? err.message : "No cart returned");
        var url = String(result.cart.checkoutUrl || "");
        if (!/^https:\/\/[^\/]+\//.test(url)) throw new Error("Unexpected checkout address");
        window.location.href = url;
      })
      .catch(function (err) {
        console.error("Checkout failed:", err);
        checkoutBtn.disabled = false;
        setStatus("Checkout didn’t load. Please try again. " + contact(), true);
      });
  }
  checkoutBtn.addEventListener("click", checkout);

  // Coming back from Shopify's thank-you page: ?order=complete empties the cart.
  if (/[?&]order=complete\b/.test(location.search) || document.body.hasAttribute("data-order-complete")) { lines = []; save(lines); }

  window.addEventListener("storage", function (e) { if (e.key === KEY) { lines = load(); render(); } });
  render();
})();
