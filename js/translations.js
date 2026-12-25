/* ==========================================================================
   Graceland School — Translation dictionary and engine
   HOW TO EDIT
   • English is complete. Each English key is "page.section.element".
   • Bemba, Nyanja, Tonga and Lozi are intentionally empty: no machine or
     unverified translations are published. Add a key only after a fluent
     speaker has checked it, then change the language status to "complete".
   • Add another Zambian language by copying a language object below.
   • Mark up content with data-i18n="key" or
     data-i18n-attr="aria-label:key;placeholder:key". Untranslated items
     automatically stay in English, and the visitor sees a clear notice.
   ========================================================================== */
(function () {
  "use strict";

  var I18N = {
    defaultLanguage: "en",
    languages: [
      { code: "en", label: "English", native: "English", status: "complete" },
      { code: "bem", label: "Bemba", native: "Bemba", status: "in-progress" },
      { code: "nya", label: "Nyanja", native: "Nyanja", status: "in-progress" },
      { code: "toi", label: "Tonga", native: "Tonga", status: "in-progress" },
      { code: "loz", label: "Lozi", native: "Lozi", status: "in-progress" }
    ],
    translations: {
      en: {
        "nav.home": "Home",
        "nav.about": "About Us",
        "nav.academics": "Academics",
        "nav.admissions": "Admissions",
        "nav.gallery": "Gallery",
        "nav.news": "News & Events",
        "nav.contact": "Contact",
        "nav.enquire": "Admissions",
        "nav.menu": "Menu",
        "nav.menuOpen": "Open menu",
        "nav.menuClose": "Close menu",
        "nav.language": "Choose language",
        "nav.skip": "Skip to main content",
        "nav.mobileNote": "Pamodzi, Ndola · Copperbelt Province, Zambia",

        "announcement.text": "Planning enrolment? Contact the school for current admission dates and class availability.",
        "announcement.link": "Admissions",

        "cta.exploreAdmissions": "Explore Admissions",
        "cta.discoverSchool": "Discover Our School",
        "cta.discoverStory": "Discover our story",
        "cta.startEnquiry": "Start an admissions enquiry",
        "cta.contactSchool": "Contact the school",
        "cta.viewGallery": "View full gallery",
        "cta.viewAllNews": "View all news",
        "cta.readMore": "Read more",
        "cta.backToNews": "Back to all news",
        "cta.enquireNow": "Enquire now",

        "home.hero.eyebrow": "Pamodzi · Ndola · Copperbelt",
        "home.hero.title1": "Excellence Begins",
        "home.hero.title2": "With Education.",
        "home.hero.lead": "Graceland School is a place where curiosity is encouraged, character is shaped and every learner is challenged to aim higher.",
        "home.meta.location": "Pamodzi, Ndola · Copperbelt, Zambia",
        "home.meta.welcome": "A warm welcome for every family",
        "home.meta.enquiries": "Admissions enquiries welcome",

        "footer.explore": "Explore",
        "footer.admissions": "Admissions",
        "footer.visit": "Visit & Contact",
        "footer.brandText": "A school in Pamodzi, Ndola, committed to academic excellence, strong character and a welcoming learning community.",
        "footer.note": "Transparency note: Photographs on this site are illustrative stock images, not photographs of Graceland School. Contact details marked “to be confirmed” are placeholders. Verified school history, staff profiles, fees and authentic photographs will be added as the school confirms them.",

        "form.parentName": "Parent or guardian name",
        "form.phone": "Phone number",
        "form.email": "Email address",
        "form.category": "Enquiry category",
        "form.message": "Message",
        "form.childClass": "Class of interest",
        "form.submitAdmissions": "Send admissions enquiry",
        "form.submitContact": "Send enquiry"
      },

      /* Empty on purpose. Add verified translations here, for example:
         "nav.home": "Bowoko",  ← only if a fluent speaker has approved it. */
      bem: {},
      nya: {},
      toi: {},
      loz: {}
    }
  };

  var STORAGE_KEY = "graceland-language";
  var current = I18N.defaultLanguage;

  function getLanguage(code) {
    for (var i = 0; i < I18N.languages.length; i++) {
      if (I18N.languages[i].code === code) return I18N.languages[i];
    }
    return I18N.languages[0];
  }

  function getTranslation(code, key) {
    var dict = I18N.translations[code] || {};
    return typeof dict[key] === "string" && dict[key].trim() ? dict[key] : "";
  }

  /* Returns the selected language string, then English, then the fallback. */
  function t(key, fallback) {
    var value = getTranslation(current, key) || getTranslation("en", key);
    return value || (fallback != null ? fallback : key);
  }

  function readStored() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function store(code) {
    try { window.localStorage.setItem(STORAGE_KEY, code); } catch (e) { /* storage disabled */ }
  }

  function apply(root) {
    var scope = root || document;
    var nodes = scope.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      if (!el.hasAttribute("data-i18n-fallback")) {
        el.setAttribute("data-i18n-fallback", el.textContent.trim());
      }
      el.textContent = t(key, el.getAttribute("data-i18n-fallback"));
    }
    var attrs = scope.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrs.length; j++) {
      var node = attrs[j];
      var pairs = (node.getAttribute("data-i18n-attr") || "").split(";");
      for (var k = 0; k < pairs.length; k++) {
        var bits = pairs[k].split(":");
        if (bits.length !== 2) continue;
        var attr = bits[0].trim();
        var akey = bits[1].trim();
        var fallbackKey = "data-i18n-fallback-" + attr;
        if (!node.hasAttribute(fallbackKey)) {
          node.setAttribute(fallbackKey, node.getAttribute(attr) || "");
        }
        node.setAttribute(attr, t(akey, node.getAttribute(fallbackKey)));
      }
    }
  }

  function ensureNotice() {
    var notice = document.getElementById("languageNotice");
    if (notice) return notice;
    var header = document.querySelector(".site-header");
    if (!header) return null;
    notice = document.createElement("div");
    notice.className = "language-notice";
    notice.id = "languageNotice";
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    notice.hidden = true;
    notice.innerHTML =
      '<div class="container language-notice__inner">' +
        '<p><span class="icon" data-icon="info" aria-hidden="true"></span><span data-language-notice-text></span></p>' +
        '<button type="button" data-language-notice-close>Close</button>' +
      '</div>';
    header.insertAdjacentElement("afterend", notice);
    notice.querySelector("[data-language-notice-close]").addEventListener("click", function () {
      notice.hidden = true;
    });
    return notice;
  }

  function updateNotice(language) {
    var notice = ensureNotice();
    if (!notice) return;
    if (language.status === "complete") {
      notice.hidden = true;
      return;
    }
    var text = notice.querySelector("[data-language-notice-text]");
    text.textContent = language.label + " translation is not ready yet. To avoid guessing, untranslated content stays in English until a fluent speaker verifies it. You can help review translations through the Contact page.";
    notice.hidden = false;
    if (window.GracelandUI && typeof window.GracelandUI.renderIcons === "function") {
      window.GracelandUI.renderIcons(notice);
    }
  }

  function syncSelects() {
    var selects = document.querySelectorAll("[data-language-select]");
    for (var i = 0; i < selects.length; i++) selects[i].value = current;
  }

  function populateSelects() {
    var selects = document.querySelectorAll("[data-language-select]");
    for (var s = 0; s < selects.length; s++) {
      var select = selects[s];
      select.innerHTML = "";
      for (var i = 0; i < I18N.languages.length; i++) {
        var lang = I18N.languages[i];
        var option = document.createElement("option");
        option.value = lang.code;
        option.textContent = lang.code === "en" ? "English" : lang.label + " (translation pending)";
        select.appendChild(option);
      }
      select.value = current;
      if (!select.dataset.bound) {
        select.dataset.bound = "true";
        select.addEventListener("change", function (event) {
          setLanguage(event.target.value);
        });
      }
    }
  }

  function setLanguage(code, options) {
    var language = getLanguage(code);
    current = language.code;
    store(current);
    document.documentElement.setAttribute("data-language", current);
    /* Only mark the document as another language when that translation is complete. */
    document.documentElement.lang = current === "en" ? "en" : (language.status === "complete" ? language.code : "en");
    syncSelects();
    apply(document);
    updateNotice(language);
    if (!(options && options.silent)) {
      document.dispatchEvent(new CustomEvent("graceland:languagechange", {
        detail: { code: language.code, language: language }
      }));
    }
  }

  function init() {
    var stored = readStored();
    var language = getLanguage(stored || I18N.defaultLanguage);
    current = language.code;
    document.documentElement.setAttribute("data-language", current);
    document.documentElement.lang = current === "en" ? "en" : (language.status === "complete" ? language.code : "en");
    populateSelects();
    apply(document);
    updateNotice(language);
  }

  window.GracelandI18N = {
    languages: I18N.languages,
    t: t,
    apply: apply,
    setLanguage: setLanguage,
    getLanguage: function () { return current; },
    getLanguageInfo: function (code) { return getLanguage(code || current); }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
