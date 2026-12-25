/* ==========================================================================
   Graceland School — News renderer
   • index.html: latest three articles in #homeNewsGrid
   • news.html: featured article + latest news + related
   • article.html?slug=...: individual article page
   Edit articles in js/news-data.js only.
   ========================================================================== */
(function () {
  "use strict";

  var NEWS = window.GRACELAND_NEWS || { articles: [] };

  function tr(key, fallback) {
    return window.GracelandI18n ? window.GracelandI18n.t(key, fallback) : fallback;
  }
  function esc(value) {
    return window.GracelandUI ? window.GracelandUI.escapeHtml(value) : String(value == null ? "" : value);
  }
  function iconSpan(name) {
    return '<span class="icon" data-icon="' + name + '" aria-hidden="true"></span>';
  }
  function sorted() {
    return (NEWS.articles || []).slice().sort(function (a, b) {
      return String(b.date).localeCompare(String(a.date));
    });
  }
  function articleUrl(slug) {
    return "article.html?slug=" + encodeURIComponent(slug);
  }

  function picture(article, eager) {
    return '<img src="' + esc(article.image) + '-800.webp" srcset="' + esc(article.image) + '-800.webp 800w, ' + esc(article.image) + '-1600.webp 1600w"' +
      ' sizes="(max-width: 700px) 92vw, (max-width: 960px) 50vw, 620px" width="1600" height="1000"' +
      ' alt="' + esc(article.imageAlt) + '" ' + (eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">' +
      '<span class="media-badge">Illustrative</span>';
  }

  function meta(article) {
    return '<div class="news-meta">' +
      '<span class="news-meta__cat">' + esc(article.category) + '</span>' +
      '<span class="news-meta__sep" aria-hidden="true"></span>' +
      '<time datetime="' + esc(article.date) + '">' + esc(article.dateLabel) + '</time>' +
      (article.sample ? '<span class="sample-flag">Website notice</span>' : '') +
      '</div>';
  }

  function card(article) {
    var url = articleUrl(article.slug);
    return '<article class="news-card">' +
      '<a class="news-card__media" href="' + url + '" aria-label="Read: ' + esc(article.title) + '">' + picture(article, false) + '</a>' +
      '<div class="news-card__body">' +
        meta(article) +
        '<h3><a href="' + url + '">' + esc(article.title) + '</a></h3>' +
        '<p>' + esc(article.excerpt) + '</p>' +
        '<a class="text-link" href="' + url + '">' + esc(tr("cta.readMore", "Read more")) + iconSpan("arrow-right") + '</a>' +
      '</div>' +
    '</article>';
  }

  function featured(article) {
    var url = articleUrl(article.slug);
    return '<article class="featured-news">' +
      '<a class="featured-news__media" href="' + url + '" aria-label="Read: ' + esc(article.title) + '">' + picture(article, true) + '</a>' +
      '<div class="featured-news__body">' +
        meta(article) +
        '<h2><a href="' + url + '">' + esc(article.title) + '</a></h2>' +
        '<p>' + esc(article.excerpt) + '</p>' +
        '<a class="text-link" href="' + url + '">' + esc(tr("cta.readMore", "Read more")) + iconSpan("arrow-right") + '</a>' +
      '</div>' +
    '</article>';
  }

  function renderHome() {
    var target = document.getElementById("homeNewsGrid");
    if (!target) return;
    var list = sorted().slice(0, 3);
    target.innerHTML = list.length
      ? list.map(card).join("")
      : '<p class="notice-bar"><span class="icon" data-icon="info" aria-hidden="true"></span><span>School news will appear here as the school confirms it.</span></p>';
    if (window.GracelandUI) window.GracelandUI.renderIcons(target);
  }

  function renderNewsPage() {
    var featuredTarget = document.getElementById("featuredNews");
    var gridTarget = document.getElementById("newsGrid");
    if (!featuredTarget && !gridTarget) return;
    var list = sorted();
    if (!list.length) {
      if (featuredTarget) {
        featuredTarget.innerHTML = '<div class="notice-bar" style="margin-top:0"><span class="icon" data-icon="info" aria-hidden="true"></span><span>News and notices will appear here when the school publishes them.</span></div>';
      }
      if (gridTarget) gridTarget.innerHTML = "";
      return;
    }
    var main = list.filter(function (a) { return a.featured; })[0] || list[0];
    var rest = list.filter(function (a) { return a !== main; });
    if (featuredTarget) featuredTarget.innerHTML = featured(main);
    if (gridTarget) {
      gridTarget.innerHTML = rest.length
        ? rest.map(card).join("")
        : '<p class="notice-bar"><span class="icon" data-icon="info" aria-hidden="true"></span><span>More notices will be added here by the school.</span></p>';
    }
    document.querySelectorAll("#featuredNews, #newsGrid").forEach(function (el) {
      if (window.GracelandUI) window.GracelandUI.renderIcons(el);
    });
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function renderArticle() {
    var page = document.querySelector("[data-article-page]");
    if (!page) return;
    var hero = document.getElementById("articleHero");
    var media = document.getElementById("articleMedia");
    var body = document.getElementById("articleBody");
    var footer = document.getElementById("articleFooter");
    var mainSection = document.getElementById("articleMainSection");
    var relatedSection = document.getElementById("relatedSection");
    var relatedGrid = document.getElementById("relatedNews");
    if (!hero || !media || !body || !footer) return;

    var list = sorted();
    var requested = "";
    try { requested = new URLSearchParams(window.location.search).get("slug") || ""; } catch (e) { requested = ""; }
    var article = null;
    if (requested) {
      article = list.filter(function (a) { return a.slug === requested; })[0] || null;
    } else {
      article = list[0] || null;
    }

    var breadcrumb = '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="news.html">News &amp; Events</a><span aria-hidden="true">/</span><span aria-current="page">' + (article ? esc(article.category) : "Article not found") + '</span></nav>';

    if (!article) {
      document.title = "Article not found | Graceland School, Ndola";
      hero.innerHTML = breadcrumb +
        '<span class="eyebrow eyebrow--light">News &amp; Events</span>' +
        '<h1>Article not found.</h1>' +
        '<p class="page-hero__lead">The article you asked for is not available. It may have been moved or removed.</p>' +
        '<div class="page-hero__actions"><a class="btn btn--gold" href="news.html">' + esc(tr("cta.backToNews", "Back to all news")) + iconSpan("arrow-right") + '</a></div>';
      if (mainSection) mainSection.hidden = true;
      if (relatedSection) relatedSection.hidden = true;
      if (window.GracelandUI) window.GracelandUI.renderIcons(hero);
      return;
    }

    document.title = article.title + " | Graceland School, Ndola";
    setMeta('meta[name="description"]', article.excerpt);
    setMeta('meta[property="og:title"]', article.title + " | Graceland School");
    setMeta('meta[property="og:description"]', article.excerpt);
    setMeta('meta[property="og:image"]', article.image + "-1600.webp");
    setMeta('meta[property="og:type"]', "article");
    setMeta('meta[name="twitter:title"]', article.title + " | Graceland School");
    setMeta('meta[name="twitter:description"]', article.excerpt);
    setMeta('meta[name="twitter:image"]', article.image + "-1600.webp");

    hero.innerHTML = breadcrumb +
      '<span class="eyebrow eyebrow--light">' + esc(article.category) + '</span>' +
      '<h1>' + esc(article.title) + '</h1>' +
      '<p class="page-hero__lead">' + esc(article.excerpt) + '</p>' +
      '<div class="article-hero__meta">' +
        '<time datetime="' + esc(article.date) + '">' + esc(article.dateLabel) + '</time>' +
        (article.sample ? '<span class="sample-flag">Website notice</span>' : '<span>Graceland School</span>') +
      '</div>';

    media.innerHTML = '<figure class="media-frame media-frame--wide">' + picture(article, true) + '</figure>' +
      '<p class="media-caption">Illustrative stock photograph, not a photograph of Graceland School. It will be replaced when authentic school photographs are approved.</p>';

    var notice = article.sample
      ? '<div class="notice-bar"><span class="icon" data-icon="info" aria-hidden="true"></span><div><strong>Website notice.</strong> This article explains how this website shares information while the school’s official news feed is being prepared. It is not a report of a verified school achievement or event.</div></div>'
      : "";
    body.innerHTML = notice + (article.body || []).join("");

    footer.innerHTML = '<a class="btn btn--outline" href="news.html">' + esc(tr("cta.backToNews", "Back to all news")) + '</a>' +
      '<div class="article-footer__actions"><a class="btn btn--gold" href="admissions.html#enquiry">' + esc(tr("cta.startEnquiry", "Start an admissions enquiry")) + iconSpan("arrow-right") + '</a></div>';

    var related = list.filter(function (a) { return a.slug !== article.slug; }).slice(0, 3);
    if (relatedSection && relatedGrid) {
      if (related.length) {
        relatedSection.hidden = false;
        relatedGrid.innerHTML = related.map(card).join("");
      } else {
        relatedSection.hidden = true;
      }
    }
    if (mainSection) mainSection.hidden = false;
    if (window.GracelandUI) window.GracelandUI.renderIcons(page);
  }

  function renderAll() {
    renderHome();
    renderNewsPage();
    renderArticle();
  }

  function initNews() {
    renderAll();
    document.addEventListener("graceland:languagechange", renderAll);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNews);
  } else {
    initNews();
  }
})();
