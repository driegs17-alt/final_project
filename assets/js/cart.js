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
      var st = String(l.stripe || "");
      return { key: l.key, stripe: /^https:\/\/(buy\.stripe\.com|checkout\.stripe\.com)\/[\w\-\/?=&]+$/.test(st) ? st : "", shopifyId: /^\d*$/.test(String(l.shopifyId || "")) ? String(l.shopifyId || "") : "",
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
      l.qty = Math.max(0, Math.min(20, l.qty + (+q.dataset.qty)));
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
  document.querySelectorAll("form[data-add-to-cart]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input[name=variant]:checked") || form.querySelector("input[name=variant]");
      if (!input) return;
      var d = input.dataset;
      var id = d.key;
      var existing = lines.filter(function (l) { return l.key === id; })[0];
      if (existing) existing.qty = Math.min(20, existing.qty + 1);
      else lines.push({ key: id, stripe: d.stripe || "", shopifyId: d.shopifyId || "", title: d.title, variant: d.variant, price: +d.price, image: d.image, url: d.url, qty: 1 });
      save(lines); render();
      var msg = form.querySelector("[data-added]");
      if (msg) msg.textContent = "Added to your cart.";
      open();
    });
  });

  // Live price as the format changes.
  document.querySelectorAll("form[data-add-to-cart]").forEach(function (form) {
    form.addEventListener("change", function () {
      var input = form.querySelector("input[name=variant]:checked"); if (!input) return;
      var p = form.querySelector("[data-price-out]"), v = form.querySelector("[data-variant-out]");
      if (p) p.textContent = money.format(+input.dataset.price);
      if (v) v.textContent = "· " + input.dataset.label;
      var bar = document.querySelector("[data-buy-bar] span");
      if (bar) bar.innerHTML = "<strong>" + escapeHtml(input.dataset.title) + "</strong> · " + money.format(+input.dataset.price);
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

  function checkout() {
    if (!lines.length) return;
    if (SHOP.status === "live" && SHOP.provider === "stripe") return stripeCheckout();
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
  // Stripe Payment Links: one link per format. One item goes straight to
  // Stripe; several items get a short list of secure pay links.
  function stripeCheckout() {
    var missing = lines.filter(function (l) { return !l.stripe; });
    if (missing.length) { setStatus("Sorry, " + missing[0].variant + " can’t be bought online yet. " + contact(), true); return; }
    if (lines.length === 1) { setStatus("Taking you to secure checkout…"); window.location.href = lines[0].stripe; return; }
    statusEl.classList.remove("is-error");
    statusEl.innerHTML = "Each format checks out securely with Stripe. Pay for each below (you can change the quantity there):" +
      '<ul class="cart-paylist">' + lines.map(function (l) {
        return '<li><a href="' + escapeHtml(l.stripe) + '" target="_blank" rel="noopener">' + escapeHtml(l.variant) + " × " + l.qty + " →</a></li>";
      }).join("") + "</ul>";
  }
  checkoutBtn.addEventListener("click", checkout);

  // Coming back from Shopify's thank-you page: ?order=complete empties the cart.
  if (/[?&]order=complete\b/.test(location.search)) { lines = []; save(lines); }

  window.addEventListener("storage", function (e) { if (e.key === KEY) { lines = load(); render(); } });
  render();
})();
