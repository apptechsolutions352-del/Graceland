# Graceland School — Website

A seven-page, responsive static website for **Graceland School, Pamodzi, Ndola, Copperbelt Province, Zambia**.

Built with plain HTML5, CSS3 and vanilla JavaScript. No framework, build step or database is required: open the files on any static host.

> **Launch status: honest draft.** This site was built without access to an official school website, social page, prospectus or photo library. A small number of facts are verified; almost everything else is clearly labelled as unconfirmed. Read [What is confirmed and what is not](#what-is-confirmed-and-what-is-not) before publishing.

---

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, welcome, why Graceland, programme overview, campus life, facilities, gallery preview, latest notices, enquiry/call cards |
| `about.html` | About Us: who we are, history with publication-status panel, vision/mission, values, philosophy, staff notice, community |
| `academics.html` | Academics: editable programme cards, curriculum framework, teaching approach, resources, computer/science, extracurricular plan |
| `admissions.html` | Admissions: why Graceland, class cards, requirements notice, document checklist status, five-step process, FAQs, admissions enquiry form |
| `gallery.html` | Gallery: eight category filters, 22-image masonry grid, full-screen viewer, image credits and licences |
| `news.html` | News & Events: featured notice, latest notices, upcoming events and calendar, achievements empty state |
| `article.html` | Individual article page. Loads the notice named in `?slug=…` from `js/news-data.js`; unknown slugs show a friendly “Article not found” page |
| `contact.html` | Contact: location, phone/email/WhatsApp/hours, interactive Google Map, contact enquiry form, admissions link |

Shared header, announcement bar, mobile drawer, language select and footer are repeated in each HTML file.

---

## Project structure

```
.
├── index.html
├── about.html
├── academics.html
├── admissions.html
├── gallery.html
├── news.html
├── article.html
├── contact.html
├── README.md
├── css/
│   ├── style.css          Design system, layout, components
│   ├── responsive.css     Breakpoints from 1200px down to 380px
│   └── animations.css     Reveal, entrance, reduced-motion and print rules
├── js/
│   ├── site-config.js     Contact details, map and form endpoint
│   ├── school-data.js     Programmes and calendar items
│   ├── news-data.js       News articles
│   ├── gallery-data.js    Gallery categories and 22 image records
│   ├── translations.js    Language list, English dictionary, translation engine
│   ├── main.js            Icons, site hydration, header, reveal, FAQ, programmes, calendar
│   ├── navigation.js      Mobile drawer, focus trap, scroll lock
│   ├── gallery.js         Filters, grid rendering, full-screen viewer
│   ├── news.js            Renders news cards, featured notice and article pages
│   └── forms.js           Validation and honest submission handling
└── assets/
    ├── fonts/README.md    Font loading notes
    ├── icons/README.md    Inline Lucide icons note
    └── images/
        ├── hero/          Home hero, article/OG image
        ├── campus/  classrooms/  students/  library/  activities/  gallery/
        └── logo/          Interim favicon and wordmark SVGs
```

Images are supplied at two widths: `name-800.webp` and `name-1600.webp` (46 WebP files, about 6.3 MB total), plus `assets/images/hero/hero-og.jpg`.

---

## Run locally

No install or build is needed.

```bash
# from the project folder
python3 -m http.server 3000
# then open http://localhost:3000/
```

Use a local server rather than opening `file://` directly, so that relative paths, `?slug=` article URLs and storage behave normally. Deploy by uploading the folder to any static host (Netlify, Cloudflare Pages, GitHub Pages, cPanel, etc.). No server-side runtime is required.

---

## What is confirmed and what is not

### Confirmed

- **School name:** Graceland School.
- **Location:** Pamodzi, Ndola, Copperbelt Province, Zambia.
- **Public map listing:** a Google Maps listing for “Graceland School” at coordinates `-12.9329959, 28.626636`, and a telephone number, **+260 212 645 030**, taken from that listing. The listing has **not** been independently verified as the Pamodzi school.

### Placeholder or unconfirmed

| Item | Status on the site |
| --- | --- |
| Email address | `[Email address to be confirmed]` — placeholder, not a link |
| WhatsApp number | `[WhatsApp number to be confirmed]` — placeholder, not a link |
| Opening hours | “Monday–Friday · Hours to be confirmed” — placeholder |
| Telephone | Shown, but labelled “From a public Google Maps listing. Please confirm the number with the school.” |
| Founding year, history, milestones | Not published. About page explains what is awaiting confirmation |
| Staff names, profiles, enrolment numbers, results | Not published; no invented statistics |
| Class levels, subjects, curriculum details | Editable programme framework, each card marked “Details to be confirmed” |
| Fees, deadlines, admission requirements, required documents | Not published; pages explain what to ask the school |
| Term dates, parents’ session, open day | Placeholder calendar items, all “To be confirmed” |
| Achievements and celebrations | Honest empty state; no invented awards or results |
| Photographs | **All are illustrative stock/openly licensed images, not Graceland School** |
| Logo | Interim typographic “G” monogram and wordmark, **not** the official school crest |
| News articles | Four “Website notice” articles about the site and admissions journey, marked as such |
| Bemba, Nyanja, Tonga, Lozi translations | Intentionally empty until fluent speakers verify them; selecting one keeps English content and shows a notice |
| Contact and admissions forms | Validation works; delivery is **not connected**; valid submissions honestly state “Your message was not sent” |

Search the site for `to be confirmed`, `placeholder`, `[Email` or `sample: true` to find items to replace.

---

## Editing guide

### 1. Contact details and form delivery — `js/site-config.js`

Edit `window.GRACELAND_SITE`:

- `phone`, `email`, `whatsapp`, `hours`: each has `display`, `href` and `note`.
  - Keep `href` empty for an unresolved item; the site renders a clearly marked placeholder.
  - For a real email use `href: "mailto:..."` and the real address for `display`.
  - For WhatsApp use `href: "https://wa.me/260..."`.
- `map.embed` and `map.link`: replace when the exact campus pin is confirmed.
- `formEndpoint`: see below.

### 2. Connecting the forms

Both forms (`contact.html#contactForm` and `admissions.html#admissionsForm`) are handled by `js/forms.js`.

Current behaviour with `formEndpoint: ""`:

1. Every field is validated in the browser with accessible error text.
2. A valid submission shows an honest **error** message: “Your message was not sent. This form is not connected to a delivery service yet…”. The typed message is kept. No success message is ever shown.

To go live:

1. Create a form backend that accepts a `POST` with `multipart/form-data` and returns HTTP 2xx on success — for example Formspree, Basin, Getform, or your own handler.
2. Put the endpoint URL in `formEndpoint`, e.g. `"https://formspree.io/f/yourid"`.
3. The connect notice at the top of each form disappears automatically.
4. A success message is shown **only** when the endpoint returns an OK response. Network or server errors show a “could not be sent” error.
5. Test a real submission before publishing.

Payload fields: `name`, `phone`, `email`, `category`, `message` (contact); `name`, `phone`, `email`, `class_interest`, `message` (admissions); plus `form_type` (`contact` or `admissions`) and `page`. A hidden honeypot field named `_gotcha` is included. The website itself does not store submissions.

### 3. News and articles — `js/news-data.js`

Articles live only in `window.GRACELAND_NEWS.articles`. `js/news.js` renders them on the home page, the News & Events page and `article.html?slug=…`.

Each article supports:

| Field | Notes |
| --- | --- |
| `slug` | Unique URL-safe identifier, used in `article.html?slug=…` |
| `title`, `excerpt`, `category`, `date`, `dateLabel` | `date` is ISO (`YYYY-MM-DD`), used for sorting; `dateLabel` is what visitors read |
| `featured` | `true` puts the article in the featured slot on `news.html`; the newest featured article wins, otherwise the newest article |
| `sample` | `true` adds the “Website notice” label, the explanatory notice and article-hero meta |
| `image`, `imageAlt` | `image` is a base path such as `assets/images/campus/campus-modern`; both `-800.webp` and `-1600.webp` must exist |
| `body` | Array of trusted HTML strings (paragraphs, headings, lists, notice bars). Edit carefully; content is inserted as HTML |

**Add an article:** copy an existing object, change the slug, fields and body, save and reload.  
**Edit an article:** change its object. `news.html`, the home page, related-article lists and the article page update automatically.  
**Delete an article:** remove its object. Never leave two objects with the same slug.  
The Home page shows the three newest articles. `news.html` shows one featured article plus the remaining articles. Related articles show up to three other articles. Article pages update the document title, meta description and Open Graph/Twitter tags at runtime.

> **SEO note:** news grid cards are static in layout, but the articles themselves are rendered client-side by JavaScript. Search engines can render them, but social-media scrapers often do not run JavaScript. For reliable per-article social previews, create a static HTML page per article or pre-render them on the server. Also set an absolute `og:image` URL and `og:url` for your live domain before launch; currently Open Graph image paths are relative.

### 4. Programmes and calendar — `js/school-data.js`

- `programmes`: each item has `id`, `name`, `stage`, `icon`, `summary`, `levels`, `status`. This array feeds the cards on the Home, Academics and Admissions pages, the “Enquire now” links (which pre-fill the admissions form) and the Class of interest dropdown. `icon` must match a key in the `ICONS` map in `js/main.js` (`sparkles`, `book-open`, `graduation-cap`).
- `calendar`: items with `title`, `detail`, `status`, `icon`. Rendered in the News & Events page. Replace placeholder text once dates are confirmed and remove `To be confirmed` statuses.

After editing, update the related explanatory notices in the HTML (for example the “Editable programme data” notice on `academics.html`) and remove “to be confirmed” wording where it no longer applies.

### 5. Gallery — `js/gallery-data.js`

Edit `window.GRACELAND_GALLERY`:

- `categories`: `{ id, label }`. The eight required categories are `campus`, `classrooms`, `library`, `computer-lab`, `science-learning`, `sports`, `events`, `student-activities`, plus `all`.
- `items`: each has `id`, `category` (must match a category id), `title`, `caption`, `alt`, `credit`, `base`, `width`, `height`. `base` points to a pair of WebP files: `assets/images/.../name-800.webp` and `name-1600.webp`.

Category counts and filter buttons are generated automatically; no HTML change is needed. An empty category shows the built-in empty message. Update the credits section on `gallery.html#credits` when images change.

### 6. Translations — `js/translations.js`

- English is complete in `I18N.translations.en`, keyed by `data-i18n="key"` and `data-i18n-attr="attr:key"`.
- Bemba (`bem`), Nyanja (`nya`), Tonga (`toi`) and Lozi (`loz`) exist with `status: "in-progress"` and **empty** dictionaries. No machine translations or unverified translations are published.
- Selecting a pending language keeps all content in English, leaves `<html lang="en">`, stores the preference in `localStorage` and shows a notice for the chosen language.
- To complete a language: add verified translations under its code, then change its `status` to `"complete"`. The notice then hides automatically and `<html lang>` switches to the language code while its translations apply. Any missing key falls back to English.
- To add another Zambian language, copy a language object, give it a code, label, native name, status and dictionary, then add translated keys as they are verified.
- Dynamic labels rendered by JavaScript (news cards, gallery labels, programme buttons) use `GracelandI18n.t(key, fallback)`; add the new keys to the English dictionary in `js/translations.js`.

### 7. Shared header and footer

The header/footer markup is currently repeated in each root HTML file. If you add a navigation item or change a footer link, repeat the change in all eight files (`index.html`, `about.html`, `academics.html`, `admissions.html`, `gallery.html`, `news.html`, `article.html`, `contact.html`). The mobile drawer close button (`[data-nav-close]`) and the toggle in `js/navigation.js` must stay in sync.

### 8. Styles and scripts

- `css/style.css`: design tokens at the top (`:root`), then components in page order. Colours, type, spacing and shadows are centralised.
- `css/responsive.css`: breakpoints at 1200, 1080 (mobile drawer starts), 960, 820, 700, 640, 520 and 380 px.
- `css/animations.css`: scroll reveal, hero entrance and reduced-motion rules. Classes are added by `js/main.js`.
- `js/main.js`: inline Lucide icon map, `GracelandUI` helpers, site hydration, scroll reveal, FAQ enhancement, programmes, calendar and class pre-fill.
- Scripts are classic IIFEs (no ES modules), so the site works from any static host without CORS or bundling.

---

## Images, credits and licences

**Every photograph on this site is illustrative and is labelled as such** (hero badges, “Illustrative” gallery badges, captions, lightbox credit lines and the gallery notice). None shows Graceland School. Pexels photographs may show schools in other African countries, not Zambia or Ndola.

### How to replace a photograph

1. Obtain an authentic photo with written permission from the school (and consent for identifiable pupils/staff).
2. Export `name-800.webp` and `name-1600.webp` at the same base path used in `js/gallery-data.js` or the HTML, or add new files and update the reference.
3. Update `alt` text to describe the real photo, update the caption and `credit`, and set `width`/`height` to the new aspect ratio.
4. Remove the “Illustrative” labels for that image (badges in HTML/gallery generation and the credit text) and update the gallery credits section and this README.
5. For news/article images, update `image` and `imageAlt` in `js/news-data.js`; the illustrative caption and media badge come from `js/news.js`.
6. Replace `assets/images/hero/hero-og.jpg` with a real social preview image (1200×630 recommended) when available.

### Pexels photographs

Source pages follow `https://www.pexels.com/photo/<id>/`. Pexels content is used under the [Pexels License](https://www.pexels.com/license/) (free to use; attribution not required, credited here voluntarily). Downloaded files were resized and converted to WebP.

| Files (`assets/images/…`) | Photographer | Pexels photo ID(s) |
| --- | --- | --- |
| `hero/hero-students`, `students/students-smiling` | Şeyhmus Kino | 28593051 |
| `classrooms/classroom-primary` | Şeyhmus Kino | 28593054 |
| `campus/campus-outdoor-study`, `gallery/outdoor-study` | Mickaël-Ange Konan | 34526422 |
| `campus/campus-building` | Chris Wade Ntezicimpa | 30546821 |
| `campus/campus-modern` | Kartik Malviya | 32274693 |
| `classrooms/classroom-session` | Aristide Ouedraogo | 31820972 |
| `classrooms/classroom-secondary` | Tosin Olowoleni | 34162714 |
| `students/students-collaborating` | Tosin Olowoleni | 34211750 |
| `library/library-reading` | B. Aristotle Guweh Jr. | 28638752 |
| `library/library-student` | Zeal Creative Studios | 31245739 |
| `library/library-interior` | Elaine Krige | 35544942 |
| `activities/science-lab` | R F Studio | 3825412 |
| `activities/sports` | Emmanuel Abiodun | 37163764 |
| `activities/arts` | Isaac Naph | 33227883 |
| `gallery/graduation`, `gallery/cultural-dance` | Uncle Rich Education | 30575959, 30575206 |
| `gallery/assembly` | Alex Talker | 27769510 |
| `gallery/campus-corridor` | Hoang Xuan | 29636314 |
| `gallery/classroom-wide` | Kwaku Griffin | 14554004 |
| `gallery/sports-day` | Uniqueerique | 6572781 |

### Wikimedia Commons — attribution and share-alike

`activities/computer-lab` is adapted from [“Ict in rural areas”](https://commons.wikimedia.org/wiki/File:Ict_in_rural_areas.jpg) by **Tigana Chileshe**, licensed under [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/), via Wikimedia Commons. The adapted file (resized and converted to WebP, with 800 px and 1600 px versions) is distributed under the same CC BY-SA 4.0 licence. It shows a school computer lab in Kabompo, Zambia, and is not Graceland School. Keep this attribution and licence notice with the image if you reuse or adapt it; if you replace the image with an authentic Graceland photograph, the share-alike obligation on this adapted file ends with its removal.

Other Wikimedia/Pexels images remain under their own licences. The CC BY-SA attribution is also shown in the full-screen viewer and on `gallery.html#credits`.

---

## Interim branding

The header/footer monogram (“G” in a double-ruled square) and the “GRACELAND / SCHOOL · NDOLA” wordmark are an **interim typographic identity**, not the school’s official crest or logo. `assets/images/logo/` contains `favicon.svg`, `graceland-wordmark.svg` and `graceland-wordmark-light.svg`. Replace all three with approved school artwork once supplied, and update the header/footer brand markup and favicon links in each HTML file.

Fonts are Playfair Display and Inter, loaded from Google Fonts with system fallbacks. See `assets/fonts/README.md` for self-hosting. Icons are inline Lucide SVGs defined in `js/main.js`; see `assets/icons/README.md`.

---

## Accessibility and SEO notes

- Skip link (`Skip to main content`), one `<h1>` per page, semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), labelled sections and forms.
- Visible focus styles, keyboard-operable mobile drawer and lightbox with focus trapping and Escape to close, inert background content while overlays are open, focus return to the opener.
- Gallery filters use `aria-pressed`; counts and filter changes are announced through live regions; lightbox uses `role="dialog"` and `aria-modal="true"`.
- Forms use explicit labels, `aria-invalid`, `aria-describedby`, error summaries and focus on the first invalid field.
- `prefers-reduced-motion` disables reveal, entrance, tile, lightbox and smooth-scroll motion; print styles hide navigation and overlays.
- Hidden pages and hidden elements use the `hidden` attribute; `<html lang>` reflects English while translations are pending.
- Meta title and description exist on every page; Open Graph and Twitter meta are present; a JSON-LD block describing the school is on `index.html`.
- **Before launch:** set an absolute canonical URL and `og:url`, make `og:image` absolute (e.g. `https://your-domain/assets/images/hero/hero-og.jpg`), verify the map listing, and consider pre-rendering article pages for social scrapers.

---

## Testing and verification

Checked during development in Chromium (via Playwright) against the local static server:

- All eight pages return HTTP 200 with no JavaScript console or page errors.
- Local link and asset check: 461 `href`/`src`/`srcset` references, 0 missing files or anchors; no duplicate IDs.
- Layout at 1440, 1024, 768, 375 and 320 px: no horizontal overflow; one `h1` per page; every `<img>` has alt text; all images load (lazy images included).
- Gallery: 22 items, 9 filters with correct counts, category filtering updates count/live region, full-screen viewer opens with title/caption/credit, next image works, Escape closes and returns focus to the opener, background becomes inert.
- Contact form: empty and invalid submissions show field-level errors and focus the first invalid field; a valid submission shows the honest “not connected / message not sent” state, clears no fields and shows no success message; the character counter updates.
- Admissions form: “Enquire now” pre-fills the class of interest and focuses the name field; valid submission reaches the same honest not-connected state; FAQ accordion toggles.
- Language selector: English complete; Bemba selection shows the pending-translation notice, keeps English text and `<html lang="en">`; switching back hides the notice; preference persists (and was reset to English after testing).
- Mobile drawer at 375 px: opens with correct `aria-expanded`, removes `inert`, traps focus, closes by close button, overlay and Escape, restores focus to the toggle and sets the background inert again.
- News: four article links, featured notice, three grid cards, three calendar placeholders; an individual article loads with updated title, description, Open Graph type and three related cards; an unknown slug shows “Article not found” and hides article sections.
- Visual review screenshots at desktop and mobile for home, about, academics, admissions, gallery, news, contact, calendar, forms, mobile menu and lightbox.

Not verified / not available here:

- Real form delivery (no endpoint exists yet).
- Authentic school information, photographs, logo, fees, dates or history.
- Screen-reader testing with NVDA/VoiceOver or automated axe/WAVE audits.
- Browsers other than Chromium (Safari, Firefox) and real mobile devices.
- Google Maps and Google Fonts depend on external network access; if blocked, the map iframe may be empty (a direct “Open in Google Maps” link is provided) and system font fallbacks are used.
- Article Open Graph tags are set client-side, so social scrapers may not see per-article previews.

---

## Launch checklist

1. Confirm with the school: telephone, email, WhatsApp, opening hours, exact campus pin and entrance.
2. Replace placeholder contact details in `js/site-config.js`; remove “public listing” notes.
3. Connect `GRACELAND_SITE.formEndpoint` and test both forms end-to-end.
4. Replace illustrative photos with permission-cleared Graceland photographs; update alt text, captions, credits, gallery labels and README.
5. Replace interim wordmark/favicon with the approved school identity.
6. Confirm and fill in history, vision/mission wording, staff (if to be published), programmes, class levels, calendar, fees/deadlines/requirements and achievements; remove “to be confirmed” notices where confirmed.
7. Add official news articles and remove the four “Website notice” sample articles when real news is ready.
8. Complete and verify translations with fluent speakers before marking any language `"complete"`.
9. Set the live domain in canonical, Open Graph and social image URLs.
10. Re-run the page/link/form checks on the live host.
