// FAÇADES site behaviour: header, scroll reveals, the home showcase, product views,
// the loupe, the buy bar and the cookie notice. The class-project sketch page keeps
// its own controls in argd4190/.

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

// ---- home: preview each print in the showcase
(function () {
  "use strict";
  var stage = document.querySelector("[data-showcase]");
  if (!stage) return;
  var img = stage.querySelector("[data-showcase-img]"), name = document.querySelector("[data-showcase-name]"), link = document.querySelector("[data-showcase-link]");
  var tabs = document.querySelectorAll("[data-show]");
  tabs.forEach(function (t) { var pre = new Image(); pre.src = t.dataset.img; });   // preload
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (o) { o.setAttribute("aria-pressed", String(o === t)); });
      img.style.opacity = 0;
      setTimeout(function () {
        img.src = t.dataset.img; img.alt = "FAÇADES No. " + t.dataset.no + ", " + t.dataset.name + " print";
        stage.style.setProperty("--sky", t.dataset.sky);
        stage.href = link.href = "shop/" + t.dataset.show + ".html";
        stage.setAttribute("aria-label", "Shop the " + t.dataset.name + " print");
        name.textContent = "No. " + t.dataset.no + " · " + t.dataset.name;
        img.style.opacity = 1;
      }, 180);
    });
  });
})();

// ---- product pages: other views open full size
(function () {
  "use strict";
  var viewer = document.querySelector("[data-viewer]");
  if (!viewer) return;
  var vImg = viewer.querySelector("img"), last = null;
  function close() { viewer.hidden = true; document.body.style.overflow = ""; if (last) last.focus(); }
  document.querySelectorAll("[data-view]").forEach(function (b) {
    b.addEventListener("click", function () {
      last = b; vImg.src = b.dataset.view; vImg.alt = b.getAttribute("aria-label") || "";
      viewer.hidden = false; document.body.style.overflow = "hidden"; viewer.querySelector("[data-viewer-close]").focus();
    });
  });
  viewer.addEventListener("click", function (e) { if (e.target === viewer || e.target.closest("[data-viewer-close]")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !viewer.hidden) close(); });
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
