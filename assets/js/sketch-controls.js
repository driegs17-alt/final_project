// FAÇADES class project: controls around the live p5.js sketch (argd4190/sketch and the course pages).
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

