// Single source of truth for Kikki's Cafe business info.
// Update here and it propagates to every section, the footer, and SEO.

export const SITE = {
  name: "Kikki's Cafe",
  tagline: "Raipur's favourite comfort café.",
  founded: 2015,
  parent: "A unit of Hotel Aditya Raipur",

  phone: "+91 77122 28425",
  phoneHref: "tel:+917712228425", // TODO: verify number (+91 77122 28425 from Sluurpy)
  whatsappHref: "https://wa.me/917712228425", // TODO: confirm WhatsApp-enabled number

  instagram: "https://www.instagram.com/kikkis_cafe_/",
  instagramHandle: "@kikkis_cafe_",

  priceForTwo: 450,

  address: {
    line1: "Great Eastern Road, Near Vivekananda Ashram Complex",
    line2: "Geeta Nagar / Samta Colony, Aminpara",
    city: "Raipur",
    state: "Chhattisgarh",
    pin: "492001",
  },
  addressShort: "Great Eastern Rd, Near Vivekananda Ashram, Raipur, CG 492001",

  // Work without an API key — plain Google Maps deep links.
  mapsSearch:
    "https://www.google.com/maps/search/?api=1&query=Kikki%27s+Cafe+GE+Road+Raipur",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Kikki%27s+Cafe+GE+Road+Raipur",

  hours: "12:00 PM – 11:00 PM",
  hoursNote: "All days",

  // TODO: paste the real ordering URLs for the Samta Colony / GE Road outlet.
  order: {
    zomato: "#",
    swiggy: "#",
    magicpin: "#",
  },
} as const;
