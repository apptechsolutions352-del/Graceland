# Icons

The site uses clean inline SVG icons drawn from the Lucide icon set (ISC License, https://lucide.dev).

They are stored as path data in `js/main.js` and inserted into `<span data-icon="name"></span>` placeholders, so there is no icon-font request and icons inherit text colour and size. No extra icon files are required. The navigation hamburger and accordion controls are drawn with CSS.

To add an icon, add its Lucide path data to the `ICONS` map in `js/main.js`, then use `<span class="icon" data-icon="your-icon" aria-hidden="true"></span>`.
