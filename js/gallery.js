/* ==========================================================================
   Graceland School — Gallery filters and full-screen image viewer
   Works on gallery.html (renders the grid) and index.html (static preview
   tiles with [data-lightbox]). Uses js/gallery-data.js.
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.GRACELAND_GALLERY || { categories: [], items: [] };
  var activeFilter = "all";
  var labels = {};

  function tr(key, fallback) {
    return window.GracelandI18n ? window.GracelandI18n.t(key, fallback) : fallback;
  }
  function esc(value) {
    return window.GracelandUI ? window.GracelandUI.escapeHtml(value) : String(value == null ? "" : value);
  }
  function icon(name) {
    return window.GracelandUI ? window.GracelandUI.iconMarkup(name) : "";
  }
  function reduceMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function buildLabels() {
    labels = {};
    for (var i = 0; i < DATA.categories.length; i++) {
      labels[DATA.categories[i].id] = tr("gallery.category." + DATA.categories[i].id, DATA.categories[i].label);
    }
  }

  var grid, filtersEl, countEl, liveEl, emptyEl;

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = DATA.categories.map(function (category) {
      var count = category.id === "all" ? DATA.items.length : DATA.items.filter(function (item) { return item.category === category.id; }).length;
      return '<button class="filter-btn" type="button" data-filter="' + esc(category.id) + '" aria-pressed="' + (category.id === activeFilter) + '">' +
        esc(labels[category.id] || category.label) + ' <span class="count">' + count + "</span></button>";
    }).join("");
  }

  function renderGrid() {
    if (!grid) return;
    if (!DATA.items.length) {
      grid.innerHTML = "";
      return;
    }
    grid.innerHTML = DATA.items.map(function (item) {
      var categoryLabel = labels[item.category] || item.category;
      var alt = esc(item.alt);
      return '' +
        '<a class="gallery-item" href="' + esc(item.base) + '-1600.webp" data-lightbox data-category="' + esc(item.category) + '"' +
          ' data-category-label="' + esc(categoryLabel) + '" data-full="' + esc(item.base) + '-1600.webp"' +
          ' data-title="' + esc(item.title) + '" data-caption="' + esc(item.caption) + '" data-credit="' + esc(item.credit) + '"' +
          ' aria-label="Open larger image: ' + esc(item.title) + ' (illustrative image)">' +
          '<img src="' + esc(item.base) + '-800.webp" srcset="' + esc(item.base) + '-800.webp 800w, ' + esc(item.base) + '-1600.webp 1600w"' +
            ' sizes="(max-width: 700px) 92vw, (max-width: 960px) 46vw, 30vw" width="' + Number(item.width) + '" height="' + Number(item.height) + '"' +
            ' alt="' + alt + '" loading="lazy" decoding="async">' +
          '<span class="media-badge">Illustrative</span>' +
          '<span class="gallery-item__label"><span class="kicker">' + esc(categoryLabel) + '</span><strong>' + esc(item.title) + "</strong></span>" +
        "</a>";
    }).join("");
    if (window.GracelandUI) window.GracelandUI.renderIcons(grid);
  }

  function applyFilter(filter, animate, announce) {
    activeFilter = filter;
    if (filtersEl) {
      var buttons = filtersEl.querySelectorAll("[data-filter]");
      for (var b = 0; b < buttons.length; b++) {
        buttons[b].setAttribute("aria-pressed", String(buttons[b].getAttribute("data-filter") === filter));
      }
    }
    if (!grid) return;
    var items = grid.querySelectorAll(".gallery-item");
    var shown = 0;
    var motion = animate && !reduceMotion();
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var show = filter === "all" || item.getAttribute("data-category") === filter;
      item.hidden = !show;
      item.classList.remove("tile-in");
      if (show) {
        if (motion) {
          item.style.setProperty("--tile-delay", Math.min(shown * 35, 280) + "ms");
          /* Force a style flush so the animation restarts when filters change. */
          void item.offsetWidth;
          item.classList.add("tile-in");
        }
        shown++;
      }
    }
    var label = labels[filter] || filter;
    if (countEl) {
      countEl.textContent = shown + (shown === 1 ? " photograph" : " photographs") + (filter === "all" ? " in the gallery" : " in " + label);
    }
    if (liveEl && announce) {
      liveEl.textContent = "Showing " + shown + (shown === 1 ? " photograph" : " photographs") + (filter === "all" ? "." : " in " + label + ".");
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;
  }

  function renderGallery(animateFilter, announce) {
    buildLabels();
    renderFilters();
    renderGrid();
    applyFilter(activeFilter, animateFilter, announce);
  }

  /* ---------------------------------------------------------------------
     Lightbox
     --------------------------------------------------------------------- */
  var lb, lbEls = {}, lbItems = [], lbIndex = 0, lbOpener = null, lbOpen = false, loadToken = 0, inertEls = [];
  var touchStart = null;

  function buildLightbox() {
    if (lb) return;
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.id = "galleryLightbox";
    lb.hidden = true;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Image viewer");
    lb.innerHTML =
      '<div class="lightbox__backdrop" data-lightbox-close></div>' +
      '<div class="lightbox__dialog">' +
        '<div class="lightbox__bar">' +
          '<span class="lightbox__counter" data-lb-counter></span>' +
          '<button class="lightbox__close" type="button" data-lightbox-close aria-label="Close image viewer">' + icon("x") + "</button>" +
        "</div>" +
        '<div class="lightbox__main">' +
          '<button class="lightbox__nav lightbox__nav--prev" type="button" data-lb-prev aria-label="Previous image">' + icon("chevron-left") + "</button>" +
          '<div class="lightbox__stage"><img data-lb-image alt="" decoding="async"></div>' +
          '<button class="lightbox__nav lightbox__nav--next" type="button" data-lb-next aria-label="Next image">' + icon("chevron-right") + "</button>" +
        "</div>" +
        '<div class="lightbox__caption">' +
          '<span class="kicker" data-lb-kicker></span>' +
          '<h2 data-lb-title></h2>' +
          '<p data-lb-caption></p>' +
          '<p class="lightbox__credit" data-lb-credit></p>' +
        "</div>" +
      "</div>";
    document.body.appendChild(lb);
    lbEls = {
      counter: lb.querySelector("[data-lb-counter]"),
      image: lb.querySelector("[data-lb-image]"),
      kicker: lb.querySelector("[data-lb-kicker]"),
      title: lb.querySelector("[data-lb-title]"),
      caption: lb.querySelector("[data-lb-caption]"),
      credit: lb.querySelector("[data-lb-credit]"),
      prev: lb.querySelector("[data-lb-prev]"),
      next: lb.querySelector("[data-lb-next]"),
      close: lb.querySelector(".lightbox__close")
    };

    lb.addEventListener("click", function (event) {
      if (event.target.closest("[data-lightbox-close]")) { closeLightbox(); return; }
      if (event.target.closest("[data-lb-prev]")) { go(-1); return; }
      if (event.target.closest("[data-lb-next]")) { go(1); }
    });

    var stage = lb.querySelector(".lightbox__stage");
    stage.addEventListener("touchstart", function (event) {
      if (event.touches.length !== 1) return;
      touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }, { passive: true });
    stage.addEventListener("touchend", function (event) {
      if (!touchStart || !event.changedTouches.length) return;
      var dx = event.changedTouches[0].clientX - touchStart.x;
      var dy = event.changedTouches[0].clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  function readTrigger(el) {
    var img = el.querySelector("img");
    var categoryId = el.getAttribute("data-category") || "";
    var key = el.getAttribute("data-full") || el.getAttribute("href") || (img ? img.currentSrc || img.src : "");
    var title = el.getAttribute("data-title") || (img ? img.alt : "School photograph");
    return {
      full: key,
      title: title,
      caption: el.getAttribute("data-caption") || "",
      credit: el.getAttribute("data-credit") || "",
      category: el.getAttribute("data-category-label") || labels[categoryId] || "Gallery",
      alt: img ? img.alt : "Illustrative image: " + title
    };
  }

  function setInert(on) {
    if (on) {
      inertEls = Array.prototype.slice.call(document.querySelectorAll(".announcement, .site-header, .language-notice, .skip-link, main, .site-footer"));
      inertEls.forEach(function (el) { try { el.inert = true; } catch (e) {} });
    } else {
      inertEls.forEach(function (el) { try { el.inert = false; } catch (e) {} });
      inertEls = [];
    }
  }

  function preloadNeighbours() {
    if (lbItems.length < 2) return;
    var next = lbItems[(lbIndex + 1) % lbItems.length];
    var prev = lbItems[(lbIndex - 1 + lbItems.length) % lbItems.length];
    [next, prev].forEach(function (item) {
      if (!item || !item.full) return;
      var pre = new Image();
      pre.src = item.full;
    });
  }

  function updateLightboxMeta(item) {
    var n = lbItems.length;
    lbEls.counter.textContent = n > 1 ? (lbIndex + 1) + " / " + n : "Illustrative image";
    lbEls.kicker.textContent = item.category;
    lbEls.title.textContent = item.title;
    lbEls.caption.textContent = item.caption || "";
    lbEls.caption.hidden = !item.caption;
    lbEls.credit.textContent = "Illustrative image — " + (item.credit || "stock photograph") + ". Not a photograph of Graceland School.";
    lbEls.prev.disabled = n < 2;
    lbEls.next.disabled = n < 2;
    lbEls.prev.hidden = n < 2;
    lbEls.next.hidden = n < 2;
  }

  function loadLightboxImage(item) {
    var token = ++loadToken;
    var img = lbEls.image;
    var motion = !reduceMotion();
    if (motion) lb.classList.add("is-loading");
    var pre = new Image();
    pre.onload = function () {
      if (token !== loadToken) return;
      img.src = item.full;
      img.alt = item.alt;
      if (motion) {
        window.requestAnimationFrame(function () {
          if (token === loadToken) lb.classList.remove("is-loading");
        });
      }
      preloadNeighbours();
    };
    pre.onerror = function () {
      if (token !== loadToken) return;
      img.removeAttribute("src");
      img.alt = "Image could not be loaded";
      lb.classList.remove("is-loading");
    };
    pre.src = item.full;
  }

  function showLightboxItem() {
    var item = lbItems[lbIndex];
    if (!item) return;
    updateLightboxMeta(item);
    loadLightboxImage(item);
  }

  function go(delta) {
    if (!lbOpen || lbItems.length < 2) return;
    lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
    showLightboxItem();
  }

  function openLightbox(items, index, opener) {
    if (!items.length) return;
    buildLightbox();
    lbItems = items;
    lbIndex = Math.max(0, Math.min(index, items.length - 1));
    lbOpener = opener || document.activeElement;
    lbOpen = true;
    lb.hidden = false;
    document.body.classList.add("lightbox-open");
    setInert(true);
    showLightboxItem();
    window.requestAnimationFrame(function () {
      lb.classList.add("is-open");
      lbEls.close.focus({ preventScroll: true });
    });
  }

  function closeLightbox() {
    if (!lbOpen) return;
    lbOpen = false;
    loadToken++;
    lb.classList.remove("is-open", "is-loading");
    document.body.classList.remove("lightbox-open");
    setInert(false);
    window.setTimeout(function () {
      if (lbOpen) return;
      lb.hidden = true;
      lbEls.image.removeAttribute("src");
      lbItems = [];
    }, 250);
    if (lbOpener && typeof lbOpener.focus === "function" && document.contains(lbOpener)) {
      lbOpener.focus({ preventScroll: true });
    }
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var trigger = event.target.closest("[data-lightbox]");
    if (!trigger) return;
    var group = trigger.closest("[data-lightbox-group]");
    var nodes = [];
    if (group) {
      nodes = Array.prototype.slice.call(group.querySelectorAll("[data-lightbox]")).filter(function (el) {
        return !el.hidden && el.getClientRects().length > 0;
      });
    }
    if (nodes.indexOf(trigger) === -1) nodes = [trigger];
    event.preventDefault();
    openLightbox(nodes.map(readTrigger), nodes.indexOf(trigger), trigger);
  });

  document.addEventListener("keydown", function (event) {
    if (!lbOpen) return;
    if (event.key === "Escape") { event.preventDefault(); closeLightbox(); return; }
    if (event.key === "ArrowRight") { event.preventDefault(); go(1); return; }
    if (event.key === "ArrowLeft") { event.preventDefault(); go(-1); return; }
    if (event.key !== "Tab") return;
    var focusables = Array.prototype.slice.call(lb.querySelectorAll("button:not([disabled]):not([hidden])")).filter(function (el) {
      return el.getClientRects().length > 0;
    });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  function initGallery() {
    grid = document.getElementById("galleryGrid");
    filtersEl = document.getElementById("galleryFilters");
    countEl = document.getElementById("galleryCount");
    liveEl = document.getElementById("galleryLive");
    emptyEl = document.getElementById("galleryEmpty");
    buildLabels();

    if (filtersEl) {
      filtersEl.addEventListener("click", function (event) {
        var button = event.target.closest("[data-filter]");
        if (!button) return;
        applyFilter(button.getAttribute("data-filter"), true, true);
      });
    }

    if (grid) renderGallery(false, false);

    document.addEventListener("graceland:languagechange", function () {
      if (grid) renderGallery(false, false);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGallery);
  } else {
    initGallery();
  }
})();
