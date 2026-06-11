/* ============================================================
   DELFT BLUE GIN — SITE CONTENT
   All text, image URLs, and structured data lives here.
   Edit this file to update content without touching HTML/CSS.
   ============================================================ */

const CONTENT = {

  images: {
    logo: {
      src: "assets/delftbluelogo.png",
      alt: "Delft Blue Gin — full logo"
    },
    bottle: {
      src: "assets/bottle.png",
      alt: "Delft Blue Gin bottle — small batch artisanal gin"
    },
    dbMark: {
      src: "assets/dbmark.png",
      alt: "Delft Blue emblem"
    },
    history: {
      src: "assets/history.png",
      alt: "Historic engraving depicting Willem van Oranje and the Prinsenhof in Delft, 1584"
    },
    botanicals: {
      src: "assets/botanicals.png",
      alt: "Botanical illustration of the ten ingredients used in Delft Blue Gin"
    },
    nice: {
      src: "assets/nice.jpg",
      alt: "Delft Blue Gin bottle at a bar"
    },
    bike: {
      src: "assets/bike.jpg",
      alt: "Bicycle on a Delft canal bridge"
    },
    markt: {
      src: "assets/markt.jpg",
      alt: "Markt square in Delft city centre"
    },
    liquorstore: {
      src: "assets/Liquorstore.jpg",
      alt: "Interior of a Delft spirits shop"
    }
  },

  nav: {
    links: [
      { label: "Our Gin",      href: "#our-gin"      },
      { label: "Our Story",    href: "#our-story"    },
      { label: "Botanicals",   href: "#botanicals"   },
      { label: "Where to Buy", href: "#where-to-buy" },
      { label: "Contact",      href: "#contact"      }
    ]
  },

  hero: {
    badge:   "First Batch Now Released",
    tagline: "Small Batch · Handcrafted · From Delft"
  },

  ourGin: {
    scriptWord: "Discover",
    heading: "A Gin That Delft Can Truly Call Its Own",
    intro: "From royal Delft, our Delft Blue Gin has been locally handcrafted in single batches in small quantities by our master distiller to preserve its quality and to create a smooth gin.",
    specs: [
      { value: "41.5%",   label: "Alcohol %"  },
      { value: "70cl",    label: "Volume"    },
      { value: "Classic", label: "Dutch Dry" }
    ],
    tastingNotes: [
      {
        heading: "The Nose",
        copy: "Big, bold juniper and pine notes balanced with coriander and clean citrus."
      },
      {
        heading: "The Palate",
        copy: "Classic gin that becomes more complex on the palate. Starts with citrus and juniper developing into pepper, green angelica and subtle rootiness."
      },
      {
        heading: "The Finish",
        copy: "Citrus with lingering juniper and pine with the quiet complexity of the supporting cast."
      }
    ]
  },

  ourStory: {
    scriptWord: "Anno 1584",
    heading: "The Heritage Behind the Bottle",
    paragraphs: [
      "Delft Blue Gin commemorates Willem of Oranje, Father of the Nation, who was assassinated on 10 July 1584 at the Prinsenhof in Delft by Balthasar Gerards.",
      "The distillate carries a hint of blood orange, giving Delft Blue Gin its exceptional fresh citrus notes."
    ],
    galleryCaption: "Delft, our home",
    galleryText: "Delft Blue Gin is created in Delft and pays homage to the city and its heritage. The label carries the Oude Kerk, the glass echoes the city's famous pottery, and the botanicals are inspired by the TU Delft Hortus Botanicus. A local product, from start to finish."
  },

  botanicals: {
    scriptWord: "Ten Botanicals",
    heading: "The Art of the Blend",
    intro: "Delft Blue is a classic dry gin like no other. We use a unique combination of select botanicals — including local Delft botanicals inspired by the TU Delft Hortus Botanicus — distilled with traditional, time-honoured methods. Most are steep-and-boil; three use vapour extraction to preserve their delicate aroma.",
    list: [
      "Juniper berry",
      "Coriander",
      "Angelica root",
      "Cardamom",
      "Orange peel",
      "Lemongrass",
      "Blood orange peel",
      "Blood orange flesh",
      "Rose hip",
      "Mandarin orange"
    ]
  },

  whereToBuy: {
    scriptWord: "Find Us",
    heading: "Available At",
    stockists: [
      { name: "Slijterij De Oude Jenever", address: "Markt 12, Delft",                  lat: 52.0116, lng: 4.3592 },
      { name: "Wijnhandel Van Rossum",     address: "Choorstraat 8, Delft",             lat: 52.0119, lng: 4.3567 },
      { name: "De Proeverij Delft",        address: "Beestenmarkt 26, Delft",           lat: 52.0107, lng: 4.3622 },
      { name: "Slijterij Het Vat",         address: "Frederik Hendriklaan 220, Den Haag", lat: 52.0907, lng: 4.2796 }
    ],
    cta: "Interested in stocking Delft Blue Gin? Get in touch below."
  },

  instagram: {
    scriptWord: "Volg ons",
    heading: "Follow @delftbluegin",
    url: "https://instagram.com/delftbluegin",
    buttonLabel: "Follow us on Instagram",
    /* Temporary feed images — replace keys with a real embed widget later */
    feedImages: ["nice", "bike", "markt", "liquorstore"]
  },

  contact: {
    scriptWord: "Proost",
    heading: "Raise a Glass",
    copy: "We hope you enjoy our Delft Blue Gin and would love to hear your feedback — @delftbluegin",
    email:   "hello@delftbluegin.nl",
    address: "Delft Blue, 2611 PW Delft, Netherlands",
    form: {
      fields: [
        { name: "name",    label: "Your Name",    type: "text",     required: true  },
        { name: "email",   label: "Your Email",   type: "email",    required: true  },
        { name: "message", label: "Your Message", type: "textarea", required: true  }
      ],
      submitLabel: "Send Message"
    }
  },

  footer: {
    copyright: "© 2026 Delft Blue Gin · Drink responsibly · 18+"
  }

};
