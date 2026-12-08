import type { NavItem } from "./types";

export const SITE_CONFIG = {
  brand: "Beejom",
  tagline: "Rooted in care. Grown by nature.",
  heroEyebrow: "People · Animals · Soil · Craft · Community",
  heroHeadlineLine1: "A living world,",
  heroHeadlineLine2: "rooted in nature.",
  heroSubtitle: "Come closer to the land.",
  heroCta: "Explore Beejom",
  contact: {
    whatsapp: "[WHATSAPP]",
    phone: "[PHONE]",
    email: "[EMAIL]",
    mapPin: "[MAP PIN · DIRECTIONS]",
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Our Work",
    href: "/our-work",
    children: [
      { label: "All six worlds", href: "/our-work", description: "People, projects and a shared purpose" },
      { label: "Shreevanam", href: "/our-work/shreevanam", description: "Food forest & regenerative thinking" },
      { label: "Dung Ho!!", href: "/our-work/dung-ho", description: "Cow dung as a resource" },
      { label: "Bunkar by Beejom", href: "/our-work/bunkar", description: "Weaving & rural livelihoods" },
      { label: "Potternama by Beejom", href: "/our-work/potternama", description: "Clay, earth & fire" },
      { label: "Strijan by Beejom", href: "/our-work/strijan", description: "Women-led making" },
      { label: "Cattle Preservation Centre", href: "/our-work/cattle-preservation-centre", description: "Indigenous cattle & breeds" },
    ],
  },
  {
    label: "Stay",
    href: "/stay",
    children: [
      { label: "Explore Stays", href: "/stay", description: "Two stays, one connected land" },
      { label: "Beejom Gram Sanctuary", href: "/stay#gram-sanctuary", description: "Wake up on a working farm" },
      { label: "Shreevanam", href: "/stay#shreevanam", description: "Food forest, birdlife, quiet" },
      { label: "Experiences", href: "/stay#experiences", description: "Walks, animals, food & craft" },
    ],
  },
  { label: "Store", href: "/store" },
  { label: "Stories", href: "/stories" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Our Story & Vision", href: "/about", description: "Rooted in care, grown by nature" },
      { label: "Plan a Visit", href: "/visit", description: "The gate is open" },
    ],
  },
];

export const LAND_LIFE_PILLARS = [
  { label: "Animals", href: "/our-work/cattle-preservation-centre", sketch: "cow" as const, alt: "Sketch of a cow" },
  { label: "Soil", href: "/our-work/dung-ho", sketch: "plant" as const, alt: "Sketch of a plant" },
  { label: "Stay", href: "/stay", sketch: "farmhouse" as const, alt: "Sketch of a farm house" },
  { label: "Food", href: "/stay#experiences", sketch: "basket" as const, alt: "Sketch of a fruit basket" },
  { label: "Craft", href: "/our-work/bunkar", sketch: "loom" as const, alt: "Sketch of a loom" },
];

export const BEEJOM_JOURNEY = [
  { number: "01", label: "Farm", href: "/our-work/shreevanam" },
  { number: "02", label: "Stay", href: "/stay" },
  { number: "03", label: "Experience", href: "/stay#experiences" },
  { number: "04", label: "Food", href: "/store?category=farm-and-food" },
  { number: "05", label: "Craft", href: "/our-work/bunkar" },
  { number: "06", label: "Shop", href: "/store" },
  { number: "07", label: "Stories", href: "/stories" },
];

export const MARQUEE_DISPATCHES = [
  { tag: "Farm Note", text: "Morning milking & indigenous cattle care at the Preservation Centre", href: "/our-work/cattle-preservation-centre" },
  { tag: "Shreevanam", text: "Food forest walks through fruit trees & birdlife", href: "/stay#shreevanam" },
  { tag: "Bunkar", text: "Handloom cloth woven on wooden pit looms", href: "/our-work/bunkar" },
  { tag: "Potternama", text: "Wood-fired earthen vessels shaped by hand", href: "/our-work/potternama" },
  { tag: "Dung Ho!!", text: "Closing the loop from cow dung back to living soil", href: "/our-work/dung-ho" },
  { tag: "Strijan", text: "Women-led making & rural livelihoods", href: "/our-work/strijan" },
  { tag: "Stories", text: "Dispatches from the soil, the loom & the kitchen", href: "/stories" },
];

export const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/our-work" },
  { label: "Stay", href: "/stay" },
  { label: "Store", href: "/store" },
  { label: "Stories", href: "/stories" },
  { label: "About", href: "/about" },
  { label: "Visit", href: "/visit" },
];
