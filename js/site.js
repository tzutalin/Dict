/* Dict website: store buttons, nav, reveals, tagline, gallery. Vanilla JS, no build. */
(function () {
  "use strict";

  // Replace these when the store listings are live. While the value still
  // contains "{{", the buttons render as a disabled "Coming soon" state.
  var APP_STORE_URL = "https://apps.apple.com/app/id6849902377";
  // The Mac app shares the iOS app id; set this to
  // "https://apps.apple.com/app/id6849902377?platform=mac" once the Mac version is released.
  var MAC_STORE_URL = "{{MAC_STORE_URL}}";
  var PLAY_STORE_URL = "{{PLAY_STORE_URL}}";

  var root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function isLive(url) { return /^https:\/\//.test(url); }

  function initStores() {
    var urls = { apple: APP_STORE_URL, mac: MAC_STORE_URL, play: PLAY_STORE_URL };
    document.querySelectorAll("[data-store]").forEach(function (el) {
      var url = urls[el.getAttribute("data-store")];
      if (!isLive(url)) return;
      var a = document.createElement("a");
      a.className = el.className.replace("is-disabled", "").trim();
      a.href = url;
      a.rel = "noopener";
      a.innerHTML = el.innerHTML;
      a.querySelectorAll(".soon").forEach(function (s) { s.remove(); });
      el.replaceWith(a);
    });
  }

  function initNav() {
    var btn = document.querySelector(".menu-btn");
    var menu = document.getElementById("mobile-menu");
    if (!btn || !menu) return;
    function set(open) {
      root.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      menu.querySelectorAll("a").forEach(function (a) { a.tabIndex = open ? 0 : -1; });
    }
    set(false);
    btn.addEventListener("click", function () { set(!root.classList.contains("menu-open")); });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { set(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
    window.matchMedia("(min-width: 900px)").addEventListener("change", function (e) { if (e.matches) set(false); });
  }

  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  }

  // Tagline: split text into words, activate each as it crosses the trigger line.
  var wordIO = null;
  function buildTagline() {
    var el = document.querySelector(".tagline-text");
    if (!el) return;
    var text = el.getAttribute("data-text") || el.textContent;
    el.setAttribute("data-text", text);
    var lang = document.documentElement.lang || "en";
    var parts;
    if (window.Intl && Intl.Segmenter) {
      parts = Array.from(new Intl.Segmenter(lang, { granularity: "word" }).segment(text)).map(function (s) { return s.segment; });
    } else {
      parts = lang.indexOf("zh") === 0 ? text.split("") : text.split(/(\s+)/);
    }
    if (wordIO) wordIO.disconnect();
    el.textContent = "";
    el.setAttribute("aria-label", text);
    var frag = document.createDocumentFragment();
    var words = [];
    parts.forEach(function (p) {
      if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
      var s = document.createElement("span");
      s.className = "w"; s.textContent = p; s.setAttribute("aria-hidden", "true");
      frag.appendChild(s); words.push(s);
    });
    el.appendChild(frag);
    if (reduce || !("IntersectionObserver" in window)) { el.classList.add("static"); return; }
    el.classList.remove("static");
    wordIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting || en.boundingClientRect.top < 0) {
          en.target.classList.add("on"); wordIO.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -40% 0px", threshold: 0 });
    words.forEach(function (w, i) { w.style.transitionDelay = "0ms"; wordIO.observe(w); });
  }
  window.dictBuildTagline = buildTagline;

  function initGallery() {
    var g = document.querySelector(".gallery");
    if (!g) return;
    var prev = document.querySelector("[data-gallery-prev]");
    var next = document.querySelector("[data-gallery-next]");
    function step() { var f = g.querySelector("figure"); return f ? f.getBoundingClientRect().width + 24 : 280; }
    function update() {
      if (prev) prev.disabled = g.scrollLeft <= 2;
      if (next) next.disabled = g.scrollLeft + g.clientWidth >= g.scrollWidth - 2;
    }
    if (prev) prev.addEventListener("click", function () { g.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }); });
    if (next) next.addEventListener("click", function () { g.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }); });
    var ticking = false;
    g.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  initStores();
  initNav();
  initReveal();
  buildTagline();
  initGallery();
})();
