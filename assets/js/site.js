// FAÇADES site behaviour. The live posters are drawn by sketch/sketch.js (p5.js),
// which fires "facades:start" and "facades:drawn" on #facades; this file wires
// the buttons around it, plus the header, scroll reveals, sliders and the loupe.

// ---- header: solid once scrolled, hides while scrolling down, menu on phones
(function () {
  "use strict";
  var header = document.querySelector("[data-header]");
  if (!header) return;
  var last = window.scrollY, ticking = false;
  function update() {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 8);
    var busy = document.querySelector(".cart.is-open, .site-nav.is-open");
    header.classList.toggle("is-hidden", !busy && y > 260 && y > last + 2);
    if (y < last - 2) header.classList.remove("is-hidden");
    last = y; ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });
  var toggle = header.querySelector("[data-nav-toggle]");
  if (toggle) toggle.addEventListener("click", function () {
    var nav = header.querySelector(".site-nav");
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  });
  header.addEventListener("click", function (e) {
    var nav = header.querySelector(".site-nav");
    if (toggle && e.target.closest(".nav-links a") && nav.classList.contains("is-open")) toggle.click();
  });
  update();
})();

// ---- reveal sections as they scroll in
(function () {
  "use strict";
  var els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  els.forEach(function (el) { io.observe(el); });
})();

// ---- before / after sliders
document.querySelectorAll("[data-compare]").forEach(function (el) {
  var input = el.querySelector("input");
  if (!input) return;
  var set = function () { el.style.setProperty("--pos", input.value + "%"); };
  input.addEventListener("input", set); set();
});

// ---- the live poster and its controls
(function () {
  "use strict";
  var host = document.getElementById("facades");
  if (!host) return;
  var F = function () { return window.Facades; };
  var skyTargets = document.querySelectorAll("[data-sky]");
  var cityButtons = document.querySelectorAll("[data-city-button]");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function set(sel, text) { document.querySelectorAll(sel).forEach(function (el) { el.textContent = text; }); }
  function update(e) {
    var d = e.detail;
    host.classList.add("is-ready");
    host.classList.toggle("is-field", d.view === "field");
    skyTargets.forEach(function (el) { el.style.setProperty("--sky", d.sky); });
    cityButtons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.cityButton === d.city)); });
    set("[data-readout-name]", d.name);
    set("[data-readout-no]", "No. " + d.no + " / 06");
    set("[data-readout-seed]", d.seed + (d.seed === d.posterSeed ? " (the poster’s)" : ""));
    set("[data-readout-coords]", d.coords);
    set("[data-readout-view]", d.view === "field" ? "Street only" : "Full poster");
    var seedInput = document.querySelector("[data-seed-form] input");
    if (seedInput && document.activeElement !== seedInput) seedInput.value = d.seed;
    // keep the URL shareable on the sketch page
    if (host.dataset.url !== undefined && history.replaceState) {
      history.replaceState(null, "", "?city=" + d.city + (d.seed !== d.posterSeed ? "&seed=" + d.seed : "") + (d.view === "field" ? "&view=field" : ""));
    }
  }
  host.addEventListener("facades:start", update);
  host.addEventListener("facades:drawn", update);

  // Hero: cycle through the six cities while it's on screen, until someone takes over.
  var timer = null, i = 0, ORDER = ["charleston", "amsterdam", "lisbon", "paris", "havana", "jaipur"];
  function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }
  if (host.dataset.cycle !== undefined && !reduced && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !host.dataset.stopped) {
          if (!timer) timer = setInterval(function () { if (!F()) return; i = (i + 1) % 6; F().city(ORDER[i], 2800); }, 6400);
        } else stopAuto();
      });
    }).observe(host);
  }
  function takeOver() { host.dataset.stopped = "1"; stopAuto(); }

  document.addEventListener("click", function (e) {
    if (!F()) return;
    var b;
    if ((b = e.target.closest("[data-city-button]"))) { takeOver(); F().city(b.dataset.cityButton, 2600); }
    else if (e.target.closest("[data-new-street]")) { takeOver(); F().shuffle(2200); }
    else if (e.target.closest("[data-own-seed]")) { takeOver(); F().seed(F().state().posterSeed, 2600); }
    else if (e.target.closest("[data-build]")) { takeOver(); F().build(3200); }
    else if (e.target.closest("[data-view-toggle]")) { F().view(F().state().view === "poster" ? "field" : "poster"); }
    else if ((b = e.target.closest("[data-print]"))) {
      var label = b.textContent; b.disabled = true; b.textContent = "Rendering 3300 × 5100…";
      setTimeout(function () { F().print(); b.disabled = false; b.textContent = label; }, 60);
    }
  });
  host.addEventListener("click", takeOver);
  var form = document.querySelector("[data-seed-form]");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = parseInt(form.querySelector("input").value, 10);
    if (!isNaN(n) && F()) { takeOver(); F().seed(Math.max(0, Math.min(99999, n)), 2400); }
  });
})();

// ---- product pages: loupe over the print, replay, buy bar
(function () {
  "use strict";
  var poster = document.querySelector("[data-loupe]");
  if (poster && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var lens = document.createElement("div"), loaded = false, Z = 3.2;
    lens.className = "loupe"; lens.setAttribute("aria-hidden", "true");
    poster.appendChild(lens);
    poster.addEventListener("mouseenter", function () {
      if (!loaded) { lens.style.backgroundImage = "url(" + poster.dataset.loupe + ")"; loaded = true; }
      poster.classList.add("is-looking");
    });
    poster.addEventListener("mouseleave", function () { poster.classList.remove("is-looking"); });
    poster.addEventListener("mousemove", function (e) {
      var r = poster.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      lens.style.transform = "translate(" + (x - 110) + "px," + (y - 110) + "px)";
      lens.style.backgroundSize = (r.width * Z) + "px " + (r.height * Z) + "px";
      lens.style.backgroundPosition = (110 - x * Z) + "px " + (110 - y * Z) + "px";
    });
  }
  var bar = document.querySelector("[data-buy-bar]");
  var form = document.querySelector("form[data-add-to-cart]");
  if (bar && form && "IntersectionObserver" in window) {
    var btn = form.querySelector("button[type=submit]");
    new IntersectionObserver(function (entries) {
      bar.classList.toggle("is-on", !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0);
    }).observe(btn);
    bar.querySelector("[data-buy-bar-add]").addEventListener("click", function () { btn.click(); });
  }
})();

// ---- cookie notice: no tracking here, so this only explains what's stored. Shown once.
(function () {
  "use strict";
  var KEY = "facades-notice";
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
  var box = document.createElement("div");
  box.className = "cookie-note";
  box.setAttribute("role", "region");
  box.setAttribute("aria-label", "Cookie notice");
  var text = document.createElement("p");
  text.appendChild(document.createTextNode("No tracking cookies here. Your cart is saved in this browser only. "));
  var link = document.createElement("a");
  link.href = (window.ROOT || "") + "legal/cookies.html";
  link.textContent = "Cookie policy";
  text.appendChild(link);
  var ok = document.createElement("button");
  ok.type = "button";
  ok.textContent = "OK";
  ok.addEventListener("click", function () {
    try { localStorage.setItem(KEY, "1"); } catch (e) { /* private mode */ }
    box.remove();
  });
  box.appendChild(text);
  box.appendChild(ok);
  document.body.appendChild(box);
})();
