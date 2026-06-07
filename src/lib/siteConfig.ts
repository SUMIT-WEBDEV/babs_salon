import type {
  ServiceCategory,
  Testimonial,
  GalleryImage,
  ValueProp,
  NavLink,
} from "@/types";

/**
 * ──────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH — edit everything about the salon here.
 *  All values below are PLACEHOLDERS. Replace them with the real details.
 *
 *  Most important to replace before going live:
 *    • name, tagline
 *    • phoneDisplay / phoneTel
 *    • whatsapp  (country code + number, DIGITS ONLY, no "+", no spaces)
 *    • instagram / instagramHandle
 *    • address, hours
 *    • mapEmbedSrc (Google Maps → Share → "Embed a map" → copy the src)
 *    • url (your deployed domain, after the first Vercel deploy)
 * ──────────────────────────────────────────────────────────────────────────
 */
export const siteConfig = {
  name: "Babs Salon",
  tagline: "Where Beauty Meets Perfection",
  // The single word rendered in the elegant script font inside the H1/headings.
  scriptWord: "Perfection",
  description:
    "Premium hair, makeup, skin & nail artistry. Book your appointment in seconds via WhatsApp.",
  url: "https://babs-salon.vercel.app", // TODO: replace after deploy
  cityShort: "your city", // used in hero subcopy, e.g. "in Mumbai"

  // ── CONTACT (REPLACE THESE) ───────────────────────────────
  phoneDisplay: "+91 91018 69169", // shown to users
  phoneTel: "+919101869169", // used in tel: links
  whatsapp: "919101869169", // digits only, country code, NO "+"
  email: "devi41501@gmail.com",
  instagram: "https://instagram.com/_babs8_",
  instagramHandle: "@_babs8_",
  mapLink: "https://www.google.com/maps?q=27.4922,95.3468",
  // No-API-key Google Maps embed centred on the salon coordinates.
  mapEmbedSrc: "https://maps.google.com/maps?q=27.4922,95.3468&z=15&output=embed",

  // Google Sheet lead capture (your own Google Apps Script Web App URL, ends in /exec).
  // Override with env var NEXT_PUBLIC_LEAD_SHEET_URL if needed. See google-sheet/SETUP.md.
  sheetEndpoint:
    "https://script.google.com/macros/s/AKfycbwj2R34aEEPyr50S6fvGdqQorxSfVwxd9Dr4Os4jEcezEiOuVNcgba1nQRNB78BFTMyVA/exec",

  address: {
    line1: "Lal Bunglow Road",
    line2: "", // optional second line (landmark / area)
    city: "Tinsukia",
    region: "Assam",
    postalCode: "", // TODO: add PIN code (Tinsukia central is 786125 — please confirm)
    country: "IN",
  },

  hours: [
    { day: "Mon – Fri", time: "10:00 AM – 8:00 PM" },
    { day: "Saturday", time: "9:00 AM – 9:00 PM" },
    { day: "Sunday", time: "10:00 AM – 6:00 PM" },
  ],

  // Trust line shown in the hero.
  rating: { stars: 4.9, count: "2,000+" },

  // Flat list used to populate the booking <select>.
  services: [
    "Hair",
    "Makeup",
    "Skin",
    "Nails",
    "Bridal Package",
    "Consultation",
  ],

  serviceCategories: [
    {
      id: "hair",
      name: "Hair",
      blurb: "Cuts, color & nourishing treatments.",
      treatments: ["Cut & Style", "Global Color", "Keratin", "Hair Spa"],
      priceFrom: "₹999",
      image: "/hair.png",
      imageAlt: "Woman with long, glossy styled waves in the salon",
    },
    {
      id: "makeup",
      name: "Makeup",
      blurb: "Flawless looks for every occasion.",
      treatments: ["Party Makeup", "Bridal", "HD Makeup", "Engagement"],
      priceFrom: "₹2,499",
      image: "/makeup.png",
      imageAlt: "Makeup artist applying glam makeup to a client",
    },
    {
      id: "skin",
      name: "Skin",
      blurb: "Glow-restoring facials & care.",
      treatments: ["Facial", "Clean-up", "Peels", "Hydra Glow"],
      priceFrom: "₹799",
      image: "/skin.png",
      imageAlt: "Woman receiving a relaxing facial skincare treatment",
    },
    {
      id: "nails",
      name: "Nails",
      blurb: "From manicures to nail art.",
      treatments: ["Manicure", "Pedicure", "Gel Extensions", "Nail Art"],
      priceFrom: "₹599",
      image: "/nail.png",
      imageAlt: "Elegant soft pink manicure with accent nail on satin",
    },
  ] satisfies ServiceCategory[],

  valueProps: [
    {
      title: "Award-winning stylists",
      description:
        "A handpicked team trained on the latest global techniques and trends.",
    },
    {
      title: "Hygiene-first studio",
      description:
        "Sanitised tools, single-use essentials and spotless stations, every time.",
    },
    {
      title: "Personalised consultations",
      description:
        "We listen first, then craft a look that suits your face, hair and lifestyle.",
    },
    {
      title: "Premium global brands",
      description:
        "Only trusted, professional-grade products touch your hair and skin.",
    },
  ] satisfies ValueProp[],

  stats: [
    { value: "10+", label: "Years of artistry" },
    { value: "2,000+", label: "Happy clients" },
    { value: "4.9★", label: "Average rating" },
  ],

  testimonials: [
    {
      quote:
        "Absolutely the best salon experience I've had. The team is warm, skilled and genuinely cares about the result.",
      name: "Aarohi S.",
      role: "Bridal Makeup",
      rating: 5,
    },
    {
      quote:
        "My hair has never looked healthier. They understood exactly what I wanted and delivered beyond it.",
      name: "Neha K.",
      role: "Keratin Treatment",
      rating: 5,
    },
    {
      quote:
        "Booked over WhatsApp in seconds — so convenient. Walked out glowing and confident. Highly recommend!",
      name: "Priya M.",
      role: "Hydra Glow Facial",
      rating: 5,
    },
  ] satisfies Testimonial[],

  // Leave empty → the Gallery renders labelled placeholders.
  // Add real Instagram images later: { src: "/gallery/1.jpg", alt: "..." }
  // (drop files in /public/gallery/). Set how many placeholder tiles to show:
  galleryPlaceholderCount: 6,
  galleryImages: [
    { src: "/insta1.jpeg", alt: "Bridal eye makeup with shimmer and lashes" },
    { src: "/insta2.jpeg", alt: "Bridal makeup and hairstyling at Babs" },
    { src: "/insta3.jpeg", alt: "Happy bridal client with her partner" },
    {
      src: "/insta4.jpeg",
      alt: "Hair smoothening before and after transformation",
    },
  ] as GalleryImage[],

  nav: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavLink[],
} as const;

export type SiteConfig = typeof siteConfig;
