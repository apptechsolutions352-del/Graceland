# Fonts

The site loads **Playfair Display** (headings) and **Inter** (body, navigation and buttons) from Google Fonts in the `<head>` of each page:

```
https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap
```

Both are open-source fonts under the SIL Open Font License. System fallbacks are declared in `css/style.css` so the site remains readable if Google Fonts is unavailable.

To self-host the fonts for offline use, download the WOFF2 files from Google Fonts, place them in this folder, and replace the Google Fonts link with local `@font-face` rules in `css/style.css`.
