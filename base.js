/* Stellas — shared base.js (copied into each repo). Vanilla, no deps. */
(function () {
  "use strict";
  var doc = document;

  /* Sticky header shadow on scroll */
  var header = doc.querySelector(".site-header");
  var mobileCta = doc.querySelector(".mobile-cta");
  var hero = doc.querySelector(".hero");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (mobileCta) {
      var trigger = hero ? hero.offsetHeight * 0.6 : 500;
      mobileCta.classList.toggle("show", y > trigger);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var body = doc.body;
  var toggle = doc.querySelector(".nav-toggle");
  var closeBtn = doc.querySelector(".menu-close");
  var backdrop = doc.querySelector(".menu-backdrop");
  function openMenu() { body.classList.add("nav-open"); if (toggle) toggle.setAttribute("aria-expanded", "true"); }
  function closeMenu() { body.classList.remove("nav-open"); if (toggle) toggle.setAttribute("aria-expanded", "false"); }
  if (toggle) toggle.addEventListener("click", function () {
    body.classList.contains("nav-open") ? closeMenu() : openMenu();
  });
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (backdrop) backdrop.addEventListener("click", closeMenu);
  doc.querySelectorAll(".mobile-menu a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* Smooth anchor scroll with header offset */
  doc.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var el = doc.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var top = el.getBoundingClientRect().top + window.scrollY - 70;
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* Scroll reveal */
  var reveals = doc.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in-view"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* Year in footer */
  doc.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
