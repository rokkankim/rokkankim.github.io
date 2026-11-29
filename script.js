/* ==========================================================================
   ROKKAN KIM — site behaviour
   Language toggle · navigation · lightbox · horizontal strip
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ------------------------------------------------------------------
     Language
     ------------------------------------------------------------------ */
  var langButtons = Array.prototype.slice.call(
    document.querySelectorAll("[data-set-lang]")
  );
  var STORE_KEY = "rk-lang";

  function setLang(lang, remember) {
    var next = lang === "ko" ? "ko" : "en";
    root.setAttribute("data-lang", next);
    root.setAttribute("lang", next);
    langButtons.forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-set-lang") === next ? "true" : "false"
      );
    });
    if (remember) {
      try {
        window.localStorage.setItem(STORE_KEY, next);
      } catch (e) {}
    }
    // keep the open lightbox in sync
    if (lightbox && lightbox.classList.contains("is-open")) {
      renderSlide(currentIndex);
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-set-lang"), true);
    });
  });

  try {
    var saved = window.localStorage.getItem(STORE_KEY);
    if (saved === "ko") setLang("ko", false);
    else setLang("en", false);
  } catch (e) {
    setLang("en", false);
  }

  /* ------------------------------------------------------------------
     Header
     ------------------------------------------------------------------ */
  var header = document.getElementById("header");
  var lastY = window.scrollY;

  function onScroll() {
    var y = window.scrollY;
    if (y > 40) header.classList.add("is-solid");
    else header.classList.remove("is-solid");
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     Mobile drawer
     ------------------------------------------------------------------ */
  var menuBtn = document.querySelector(".menu-btn");
  var drawer = document.getElementById("drawer");

  function setDrawer(open) {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("is-locked", open);
  }

  menuBtn.addEventListener("click", function () {
    setDrawer(!drawer.classList.contains("is-open"));
  });

  Array.prototype.forEach.call(drawer.querySelectorAll("a"), function (a) {
    a.addEventListener("click", function () {
      setDrawer(false);
    });
  });

  /* ------------------------------------------------------------------
     Active nav link
     ------------------------------------------------------------------ */
  var sections = Array.prototype.slice.call(
    document.querySelectorAll("main section[id]")
  );
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === "#" + id
            );
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) {
      navObserver.observe(s);
    });
  }

  /* ------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------ */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-in");
    });
  }


  /* ------------------------------------------------------------------
     Works tabs (media art / painting / object)
     ------------------------------------------------------------------ */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  var panes = Array.prototype.slice.call(document.querySelectorAll(".pane"));

  function showTab(id) {
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-tab") === id;
      t.classList.toggle("is-on", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    panes.forEach(function (p) {
      p.classList.toggle("is-on", p.getAttribute("data-pane") === id);
    });
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      showTab(t.getAttribute("data-tab"));
      t.blur();
    });
    t.addEventListener("keydown", function (e) {
      var i = tabs.indexOf(t);
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      else if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) {
        e.preventDefault();
        next.focus();
        showTab(next.getAttribute("data-tab"));
      }
    });
  });

  // 다른 곳에서 특정 탭을 열도록: <a href="#works" data-open-tab="painting">
  Array.prototype.forEach.call(
    document.querySelectorAll("[data-open-tab]"),
    function (a) {
      a.addEventListener("click", function () {
        showTab(a.getAttribute("data-open-tab"));
      });
    }
  );

  /* ------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------ */
  var workButtons = Array.prototype.slice.call(
    document.querySelectorAll(".tabpanes .work")
  );
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbIndex = document.getElementById("lbIndex");
  var lbTitle = document.getElementById("lbTitle");
  var lbMedium = document.getElementById("lbMedium");
  var lbDesc = document.getElementById("lbDesc");
  var lbDims = document.getElementById("lbDims");
  var lbLink = document.getElementById("lbLink");
  var currentIndex = 0;
  var lastFocused = null;

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function renderSlide(i) {
    if (!workButtons.length) return;
    currentIndex = (i + workButtons.length) % workButtons.length;
    var el = workButtons[currentIndex];
    var d = el.dataset;
    var ko = root.getAttribute("data-lang") === "ko";

    lbImg.classList.remove("is-ready");
    lbImg.src = d.full;
    lbImg.alt = d.title + ", " + d.year;
    if (lbImg.complete) {
      lbImg.classList.add("is-ready");
    } else {
      lbImg.onload = function () {
        lbImg.classList.add("is-ready");
      };
    }

    var pane = el.closest(".pane");
    var peers = pane ? Array.prototype.slice.call(pane.querySelectorAll(".work")) : workButtons;
    lbIndex.textContent = pad(peers.indexOf(el) + 1) + " / " + pad(peers.length);
    lbTitle.textContent = d.title + ", " + d.year;
    lbMedium.textContent = ko ? d.mediaKo : d.mediaEn;
    lbDesc.textContent = ko ? d.descKo : d.descEn;
    lbDims.textContent = (ko ? d.dimsKo : d.dimsEn) || d.dimsEn || d.dims;

    if (d.link) {
      lbLink.href = d.link;
      lbLink.hidden = false;
      lbLink.querySelector(".en").textContent =
        d.link.indexOf("youtube") > -1 ? "View on YouTube" : "View on Instagram";
      lbLink.querySelector(".ko").textContent =
        d.link.indexOf("youtube") > -1 ? "유튜브에서 보기" : "인스타그램에서 보기";
    } else {
      lbLink.hidden = true;
      lbLink.removeAttribute("href");
    }
  }

  function openLightbox(i) {
    lastFocused = document.activeElement;
    renderSlide(i);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    document.getElementById("lbClose").focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  workButtons.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      openLightbox(i);
    });
  });

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  function step(dir) {
    var pane = workButtons[currentIndex].closest(".pane");
    var i = currentIndex;
    do {
      i = (i + dir + workButtons.length) % workButtons.length;
    } while (i !== currentIndex && workButtons[i].closest(".pane") !== pane);
    renderSlide(i);
  }

  document.getElementById("lbPrev").addEventListener("click", function () {
    step(-1);
  });
  document.getElementById("lbNext").addEventListener("click", function () {
    step(1);
  });

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox || e.target.classList.contains("lightbox__stage")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (lightbox.classList.contains("is-open")) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        var focusables = lightbox.querySelectorAll("button, a[href]");
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    } else if (drawer.classList.contains("is-open") && e.key === "Escape") {
      setDrawer(false);
    }
  });

  /* ------------------------------------------------------------------
     Horizontal strip
     ------------------------------------------------------------------ */
  var strip = document.getElementById("strip");
  var stripBar = document.getElementById("stripBar");
  var prevBtn = document.querySelector('[data-strip="prev"]');
  var nextBtn = document.querySelector('[data-strip="next"]');

  function stripStep() {
    var item = strip.querySelector(".strip__item");
    return item ? item.getBoundingClientRect().width + 24 : 400;
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", function () {
      strip.scrollBy({ left: -stripStep() * 1.5, behavior: "smooth" });
    });
    nextBtn.addEventListener("click", function () {
      strip.scrollBy({ left: stripStep() * 1.5, behavior: "smooth" });
    });
  }

  function updateStripBar() {
    if (!stripBar) return;
    var max = strip.scrollWidth - strip.clientWidth;
    var ratio = max > 0 ? strip.scrollLeft / max : 0;
    var w = Math.max(0.14, strip.clientWidth / strip.scrollWidth);
    stripBar.style.width = w * 100 + "%";
    stripBar.style.transform = "translateX(" + ratio * (100 / w - 100) + "%)";
  }

  if (strip) {
    strip.addEventListener("scroll", updateStripBar, { passive: true });
    window.addEventListener("resize", updateStripBar);
    updateStripBar();
  }

  /* ------------------------------------------------------------------
     Smooth anchor scroll (respects reduced motion)
     ------------------------------------------------------------------ */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  Array.prototype.forEach.call(
    document.querySelectorAll('a[href^="#"]'),
    function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (id === "#" || id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var top =
          target.getBoundingClientRect().top +
          window.scrollY -
          (window.innerWidth > 900 ? 76 : 64);
        window.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" });
        history.replaceState(null, "", id);
      });
    }
  );
})();
