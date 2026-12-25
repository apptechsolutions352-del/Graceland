/* ==========================================================================
   Graceland School — Responsive navigation drawer
   Desktop: normal navigation. Mobile (<=1080px): slide-out drawer with
   focus trap, Escape to close, overlay click and body scroll lock.
   ========================================================================== */
(function () {
  "use strict";

  function initNavigation() {
    var nav = document.getElementById("primaryNav");
    var toggle = document.querySelector("[data-nav-toggle]");
    var overlay = document.querySelector("[data-nav-overlay]");
    if (!nav || !toggle || !overlay) return;

    var mq = window.matchMedia("(max-width: 1080px)");
    var isOpen = false;
    var lastFocused = null;

    function label(key, fallback) {
      return window.GracelandI18N ? window.GracelandI18N.t(key, fallback) : fallback;
    }

    function focusableItems() {
      return Array.prototype.slice.call(
        nav.querySelectorAll('a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return el.offsetParent !== null; });
    }

    function openMenu() {
      if (!mq.matches || isOpen) return;
      isOpen = true;
      lastFocused = document.activeElement;
      nav.classList.add("is-open");
      nav.removeAttribute("inert");
      document.body.classList.add("nav-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", label("nav.menuClose", "Close menu"));
      overlay.hidden = false;
      window.requestAnimationFrame(function () { overlay.classList.add("is-active"); });
      window.setTimeout(function () {
        var items = focusableItems();
        if (items.length) items[0].focus({ preventScroll: true });
      }, 80);
    }

    function closeMenu(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", label("nav.menuOpen", "Open menu"));
      overlay.classList.remove("is-active");
      window.setTimeout(function () {
        if (!isOpen) overlay.hidden = true;
      }, 280);
      if (mq.matches) nav.setAttribute("inert", "");
      if (returnFocus !== false && lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus({ preventScroll: true });
      }
    }

    function syncMode() {
      if (mq.matches) {
        if (!isOpen) {
          nav.setAttribute("inert", "");
          overlay.hidden = true;
        }
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", label("nav.menuOpen", "Open menu"));
      } else {
        if (isOpen) closeMenu(false);
        nav.removeAttribute("inert");
        nav.classList.remove("is-open");
        overlay.hidden = true;
        overlay.classList.remove("is-active");
        document.body.classList.remove("nav-open");
      }
    }

    toggle.addEventListener("click", function () {
      if (isOpen) closeMenu(true); else openMenu();
    });

    var closeBtn = nav.querySelector("[data-nav-close]");
    if (closeBtn) closeBtn.addEventListener("click", function () { closeMenu(true); });

    overlay.addEventListener("click", function () { closeMenu(true); });

    nav.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (link && mq.matches) closeMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (!isOpen) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;
      var items = focusableItems();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", syncMode);
    } else if (typeof mq.addListener === "function") {
      mq.addListener(syncMode);
    }

    document.addEventListener("graceland:languagechange", function () {
      toggle.setAttribute("aria-label", label(isOpen ? "nav.menuClose" : "nav.menuOpen", isOpen ? "Close menu" : "Open menu"));
    });

    syncMode();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNavigation);
  } else {
    initNavigation();
  }
})();
