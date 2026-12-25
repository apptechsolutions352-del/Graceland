/* ==========================================================================
   Graceland School — Shared UI behaviour
   Icons, site-config hydration, header state, scroll reveal, programmes,
   calendar, class-interest prefill and FAQ accordion.
   ========================================================================== */
(function () {
  "use strict";

  var ICONS = {
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "globe": '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    "phone": '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    "mail": '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    "clock": '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    "check": '<path d="M20 6 9 17l-5-5"/>',
    "info": '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    "alert-circle": '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    "sparkles": '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
    "book-open": '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    "lightbulb": '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    "activity": '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    "message-circle": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    "graduation-cap": '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    "flask-conical": '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
    "monitor": '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    "trophy": '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    "heart": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    "palette": '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    "music": '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    "leaf": '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    "target": '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    "compass": '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    "send": '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    "external-link": '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    "calendar": '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    "quote": '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
    "image": '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    "clipboard-check": '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    "file-text": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'
  };

  function tr(key, fallback) {
    return window.GracelandI18n ? window.GracelandI18n.t(key, fallback) : fallback;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function iconMarkup(name) {
    var paths = ICONS[name];
    if (!paths) return "";
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + "</svg>";
  }

  /* Replaces <span data-icon="name"></span> with an inline SVG icon. */
  function renderIcons(root) {
    var scope = root || document;
    var nodes = scope.querySelectorAll("[data-icon]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.getAttribute("data-icon-ready") === "true") continue;
      var markup = iconMarkup(el.getAttribute("data-icon"));
      if (!markup) continue;
      el.innerHTML = markup;
      el.setAttribute("data-icon-ready", "true");
    }
  }

  function getPath(object, path) {
    return String(path || "").split(".").reduce(function (acc, key) {
      return acc && acc[key] != null ? acc[key] : undefined;
    }, object);
  }

  function copyAttributes(from, to, skip) {
    for (var i = 0; i < from.attributes.length; i++) {
      var attr = from.attributes[i];
      if (skip && skip.indexOf(attr.name) !== -1) continue;
      to.setAttribute(attr.name, attr.value);
    }
  }

  /* Fills [data-site], [data-site-note] and upgrades/downgrades [data-site-link]. */
  function hydrateSite(root) {
    var scope = root || document;
    var config = window.GRACELAND_SITE || {};

    var textNodes = scope.querySelectorAll("[data-site]");
    for (var i = 0; i < textNodes.length; i++) {
      var node = textNodes[i];
      var value = getPath(config, node.getAttribute("data-site"));
      if (typeof value === "string" && value.trim()) node.textContent = value;
    }

    var links = scope.querySelectorAll("[data-site-link]");
    for (var j = 0; j < links.length; j++) {
      var el = links[j];
      var key = el.getAttribute("data-site-link");
      var item = config[key] || {};
      var href = typeof item.href === "string" ? item.href : "";
      var external = key === "whatsapp" || item.external === true;

      if (href) {
        if (el.tagName === "A") {
          el.setAttribute("href", href);
          if (external) { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener noreferrer"); }
        } else {
          var anchor = document.createElement("a");
          copyAttributes(el, anchor, ["href", "target", "rel"]);
          anchor.setAttribute("href", href);
          if (external) { anchor.setAttribute("target", "_blank"); anchor.setAttribute("rel", "noopener noreferrer"); }
          while (el.firstChild) anchor.appendChild(el.firstChild);
          el.replaceWith(anchor);
        }
      } else {
        el.classList.add("is-pending");
        if (el.tagName === "A") {
          var span = document.createElement("span");
          copyAttributes(el, span, ["href", "target", "rel"]);
          while (el.firstChild) span.appendChild(el.firstChild);
          el.replaceWith(span);
        }
      }
    }

    var notes = scope.querySelectorAll("[data-site-note]");
    for (var k = 0; k < notes.length; k++) {
      var note = getPath(config, notes[k].getAttribute("data-site-note"));
      if (typeof note === "string" && note.trim()) notes[k].textContent = note;
    }
  }

  function setupHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function setupReveal() {
    var elements = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (!elements.length) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      elements.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.06 });
    elements.forEach(function (el) { observer.observe(el); });
    /* Safety net: reveal anything already in or above the viewport. */
    window.setTimeout(function () {
      elements.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) el.classList.add("is-visible");
      });
    }, 500);
  }

  function setupFAQ() {
    var lists = document.querySelectorAll(".faq-list");
    for (var i = 0; i < lists.length; i++) {
      lists[i].addEventListener("toggle", function (event) {
        var item = event.target;
        if (!item.open || !item.matches("details")) return;
        var openItems = lists[i].querySelectorAll("details[open]");
        for (var j = 0; j < openItems.length; j++) {
          if (openItems[j] !== item) openItems[j].open = false;
        }
      }, true);
    }
  }

  function iconSpan(name, extraClass) {
    return '<span class="icon' + (extraClass ? ' ' + extraClass : '') + '" data-icon="' + name + '" aria-hidden="true"></span>';
  }

  function programmeCard(programme) {
    var id = escapeHtml(programme.id);
    return '' +
      '<article class="programme-card">' +
        '<div class="programme-card__top">' +
          '<span class="icon-tile" aria-hidden="true">' + iconSpan(programme.icon || 'book-open') + '</span>' +
          '<span class="status-badge">' + escapeHtml(programme.status || 'Details to be confirmed') + '</span>' +
        '</div>' +
        '<span class="programme-card__stage">' + escapeHtml(programme.stage || '') + '</span>' +
        '<h3>' + escapeHtml(programme.name) + '</h3>' +
        '<p>' + escapeHtml(programme.summary) + '</p>' +
        '<dl class="programme-card__meta"><dt>Class levels</dt><dd>' + escapeHtml(programme.levels || 'To be confirmed') + '</dd></dl>' +
        '<div class="programme-card__footer">' +
          '<a class="text-link" href="admissions.html?class=' + encodeURIComponent(programme.id) + '#enquiry" data-programme-enquire="' + id + '">' +
            escapeHtml(tr('cta.enquireNow', 'Enquire now')) + iconSpan('arrow-right') +
          '</a>' +
        '</div>' +
      '</article>';
  }

  function renderProgrammes() {
    var targets = document.querySelectorAll('[data-programmes]');
    var data = window.GRACELAND_DATA || {};
    var programmes = data.programmes || [];
    for (var i = 0; i < targets.length; i++) {
      var target = targets[i];
      if (!programmes.length) {
        target.innerHTML = '<p class="notice-bar"><span class="icon" data-icon="info" aria-hidden="true"></span><span>Programme information is being confirmed by the school.</span></p>';
      } else {
        target.innerHTML = programmes.map(programmeCard).join('');
      }
      renderIcons(target);
    }
  }

  function renderCalendar() {
    var targets = document.querySelectorAll('[data-calendar]');
    var items = (window.GRACELAND_DATA && window.GRACELAND_DATA.calendar) || [];
    for (var i = 0; i < targets.length; i++) {
      var target = targets[i];
      target.innerHTML = items.map(function (item) {
        return '' +
          '<article class="calendar-item">' +
            '<span class="calendar-item__icon" aria-hidden="true">' + iconSpan(item.icon || 'calendar') + '</span>' +
            '<div><h3>' + escapeHtml(item.title) + '</h3>' +
            '<p>' + escapeHtml(item.detail) + '</p>' +
            '<span class="status-badge">' + escapeHtml(item.status || 'To be confirmed') + '</span></div>' +
          '</article>';
      }).join('');
      renderIcons(target);
    }
  }

  function renderClassOptions() {
    var select = document.getElementById('classInterest');
    if (!select) return;
    var previous = select.value;
    var programmes = (window.GRACELAND_DATA && window.GRACELAND_DATA.programmes) || [];
    var html = '<option value="">Select a class (optional)</option>';
    for (var i = 0; i < programmes.length; i++) {
      html += '<option value="' + escapeHtml(programmes[i].id) + '">' + escapeHtml(programmes[i].name) + ' — class details to be confirmed</option>';
    }
    html += '<option value="not-sure">Not sure yet — please advise</option>';
    select.innerHTML = html;
    if (previous) select.value = previous;
  }

  function prefillClassInterest() {
    var select = document.getElementById('classInterest');
    if (!select) return;
    var requested = "";
    try { requested = new URLSearchParams(window.location.search).get('class') || ""; } catch (e) { requested = ""; }
    if (!requested) return;
    var options = select.options;
    for (var i = 0; i < options.length; i++) {
      if (options[i].value === requested) { select.value = requested; break; }
    }
  }

  function setupProgrammeLinks() {
    document.addEventListener('click', function (event) {
      var link = event.target.closest('[data-programme-enquire]');
      if (!link) return;
      var select = document.getElementById('classInterest');
      if (!select) return; /* Other pages: follow the link with ?class=slug#enquiry */
      event.preventDefault();
      select.value = link.getAttribute('data-programme-enquire') || '';
      select.dispatchEvent(new Event('change', { bubbles: true }));
      var section = document.getElementById('enquiry');
      if (section) section.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      var name = document.getElementById('parentName');
      if (name) window.setTimeout(function () { name.focus({ preventScroll: true }); }, 500);
    });
  }

  function refreshDynamicContent() {
    renderProgrammes();
    renderCalendar();
    renderClassOptions();
    renderIcons(document);
  }

  function init() {
    document.documentElement.classList.add('js');
    hydrateSite(document);
    renderProgrammes();
    renderCalendar();
    renderClassOptions();
    prefillClassInterest();
    renderIcons(document);
    setupHeader();
    setupReveal();
    setupFAQ();
    setupProgrammeLinks();
    document.addEventListener('graceland:languagechange', refreshDynamicContent);
  }

  window.GracelandUI = {
    renderIcons: renderIcons,
    hydrateSite: hydrateSite,
    escapeHtml: escapeHtml,
    iconMarkup: iconMarkup,
    getPath: getPath
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
