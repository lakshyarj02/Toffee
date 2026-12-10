/* Toffee site — small, dependency free. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nav = document.getElementById("nav");
  var progress = document.getElementById("progress");
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");

  /* ---------- scroll progress + nav state ---------- */

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || document.documentElement.scrollTop;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? Math.min(100, (y / h) * 100) : 0;
      if (progress) progress.style.width = pct + "%";
      if (nav) nav.classList.toggle("scrolled", y > 24);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */

  function closeMenu() {
    if (!navLinks || !burger) return;
    navLinks.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
  }

  if (burger && navLinks) {
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") === "true";
      if (open) {
        closeMenu();
      } else {
        navLinks.classList.add("open");
        burger.setAttribute("aria-expanded", "true");
        burger.setAttribute("aria-label", "Close menu");
        document.body.classList.add("menu-open");
      }
    });

    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- reveal on scroll ---------- */

  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- card spotlight ---------- */

  var cards = document.querySelectorAll("[data-spot]");
  cards.forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* ---------- hero phone tilt ---------- */

  var art = document.getElementById("heroArt");
  var tilt = document.getElementById("phoneTilt");
  if (art && tilt && !reduce && window.matchMedia("(pointer: fine)").matches) {
    var raf = null;
    var target = { x: 0, y: 0 };
    art.addEventListener("pointermove", function (e) {
      var r = art.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      target.x = px * 12;
      target.y = py * -10;
      if (!raf) {
        raf = requestAnimationFrame(function () {
          tilt.style.transform =
            "rotateY(" + target.x.toFixed(2) + "deg) rotateX(" + target.y.toFixed(2) + "deg)";
          raf = null;
        });
      }
    });

    art.addEventListener("pointerleave", function () {
      tilt.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  /* ---------- screenshot strip ---------- */

  var carousel = document.getElementById("carousel");
  var prev = document.getElementById("prev");
  var next = document.getElementById("next");

  if (carousel && prev && next) {
    function step() {
      return Math.max(260, carousel.clientWidth * 0.72);
    }

    function edge() {
      return Math.max(0, carousel.scrollWidth - carousel.clientWidth);
    }

    function update() {
      var x = carousel.scrollLeft;
      prev.disabled = x <= 2;
      next.disabled = x >= edge() - 2;
    }

    var cticking = false;
    carousel.addEventListener(
      "scroll",
      function () {
        if (cticking) return;
        cticking = true;
        requestAnimationFrame(function () {
          update();
          cticking = false;
        });
      },
      { passive: true }
    );

    function page(dir) {
      carousel.scrollBy({
        left: dir * step(),
        behavior: reduce ? "auto" : "smooth"
      });
    }

    prev.addEventListener("click", function () {
      page(-1);
    });
    next.addEventListener("click", function () {
      page(1);
    });

    carousel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        page(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        page(1);
      }
    });

    window.addEventListener("resize", update);
    update();
  }
})();
