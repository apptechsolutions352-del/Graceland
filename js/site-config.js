/* ==========================================================================
   Graceland School — Site configuration
   Edit this file when the school confirms new contact details or a form handler.
   Items with an empty "href" stay as clearly marked placeholders on the site.
   ========================================================================== */
window.GRACELAND_SITE = {
  name: "Graceland School",
  location: "Pamodzi, Ndola, Copperbelt Province, Zambia",

  phone: {
    display: "+260 212 645 030",
    href: "tel:+260212645030",
    note: "From a public Google Maps listing. Please confirm the number with the school."
  },
  email: {
    display: "[Email address to be confirmed]",
    href: "",
    note: "Placeholder. Add the school's confirmed email address here."
  },
  whatsapp: {
    display: "[WhatsApp number to be confirmed]",
    href: "",
    note: "Placeholder. Add a confirmed WhatsApp link here."
  },
  hours: {
    display: "Monday–Friday · Hours to be confirmed",
    href: "",
    note: "Placeholder. Add confirmed opening hours before publishing them."
  },

  /* Form delivery: paste a Formspree, Basin or similar endpoint that accepts POST.
     While this is empty, both forms validate but show an honest "not connected" message. */
  formEndpoint: "",

  /* Public map listing used for the Contact page. Confirm the exact campus entrance. */
  map: {
    embed: "https://www.google.com/maps?q=-12.9329959,28.626636&z=15&output=embed",
    link: "https://www.google.com/maps/search/?api=1&query=-12.9329959,28.626636"
  }
};
