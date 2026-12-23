import { PRODUCTS, type Product, type ProductFamily } from "./products";

/**
 * The single source of truth for the storefront's category architecture.
 *
 * FIVE top-level store categories — Shooting, EDC, Storage, Self-Defence,
 * Merchandise — plus a nested tree beneath Shooting. Training is deliberately
 * NOT here: it is a service, not a product line, and it lives at /training
 * with its own navigation entry.
 *
 * Membership is explicit. Every product carries a `cats: string[]` listing the
 * slugs it belongs to (parent and child both, e.g. ["shooting","air-pistols"]),
 * and `productsInCategory` is a plain membership test. The alternative —
 * deriving membership from family/type selectors — needs an exclusion rule the
 * moment one product should sit in a different branch from its siblings, and
 * that rule is where category models go wrong. `family` remains as the
 * internal grouping the homepage rows were built on; `type` is still what the
 * filter rail and the subcategory chips read.
 *
 * A category with no stock still gets a page. It says so plainly rather than
 * being hidden, because a nav item that 404s is worse than one that tells the
 * truth.
 */

export type CategorySlug =
  /* ---- top level ---- */
  | "shooting"
  | "edc"
  | "storage"
  | "self-defence"
  | "merchandise"
  /* ---- under Shooting ---- */
  | "airguns"
  | "air-pistols"
  | "shooting-accessories"
  | "rifle-accessories"
  | "pistol-accessories"
  | "ammunition-pellets"
  | "gun-care-maintenance"
  | "speed-loaders"
  /* ---- under EDC ---- */
  | "belts-pouches"
  | "tools-accessories"
  /* ---- under Storage ---- */
  | "bags-cases"
  | "gun-storage"
  /* ---- Phase 1 deepening, inventory-backed only ---- */
  | "match-rifles"
  | "hobby-rifles"
  | "co2-pistols"
  | "air-rifles"
  | "co2"
  | "co2-capsules"
  | "clay-target-machines"
  | "match-pistols"
  | "air-pellets"
  | "match-pellets"
  | "hobby-pellets"
  | "bbs"
  | "spare-parts"
  | "co2-pistol-spares"
  | "rifle-spares"
  | "pistol-spares"
  | "pistol-grips"
  | "pistol-magazines"
  | "butt-plates"
  | "barrel-weights"
  | "rifle-magazines"
  | "prism-blocks"
  | "gun-slings"
  | "shooting-sticks"
  | "rifle-tools"
  | "hearing-protection"
  | "shooting-frames"
  | "targets"
  | "paper-targets"
  | "field-targets"
  | "other-targets"
  | "sights"
  | "rifle-sights"
  | "rear-sights"
  | "front-sights"
  | "sight-sets"
  | "colour-filters"
  | "cleaning-kits"
  | "cleaning-oils"
  | "cleaning-accessories"
  | "flashlights"
  | "knives"
  | "ammo-boxes"
  | "storage-accessories"
  | "apparel"
  | "stickers"
  | "branded-merchandise"
  | "rifle-grips"
  | "tactical-flashlights"
  | "pepper-spray"
  | "expandable-batons"
  | "trauma-care"
  | "tourniquets"
  | "ifak-kits"
  | "trauma-bandages"
  | "tire-inflators"
;

export type Category = {
  slug: CategorySlug;
  /** Absent on the five top-level categories. */
  parent?: CategorySlug;
  /** Display name — the <h1> and the label in every menu. */
  name: string;
  /** One-line summary for cards and meta descriptions. */
  short: string;
  headline: string;
  description: string;
  /** Hero and card background. Real photography only. */
  hero: string;
  heroFocal: string;
  /** High-resolution AI commercial studio thumbnail */
  thumbnail?: string;
  /** Technical specification pillars shown in category hero */
  specPillars?: { label: string; value: string }[];
  cta: { label: string; href: string };
  seoTitle: string;
  seoDescription: string;
  order: number;
  /** Shown in the empty state when nothing is in stock here yet. */
  note?: string;
};

/* Authentic studio photography used across sub-stores */
const SHOOTING_HERO = "/categories/shooting.jpg";
const EDC_HERO = "/categories/edc.jpg";
const STORAGE_HERO = "/categories/storage.jpg";
const MERCH_HERO = "/categories/merchandise.jpg";
const DEFENCE_HERO = "/categories/self-defence.jpg";

export const CATEGORIES: Category[] = [
  /* ============================ TOP LEVEL ============================ */
  {
    slug: "shooting",
    name: "Shooting",
    short: "Airguns, air pistols, ammunition, gun care and range accessories.",
    headline: "The Shooting Arsenal.",
    description:
      "Airguns and air pistols, pellets and ammunition, gun care, and the accessories that go with them — with clear specifications and practical guidance.",
    hero: SHOOTING_HERO,
    thumbnail: "/categories/shooting.jpg",
    heroFocal: "50% 45%",
    specPillars: [
      { label: "Calibres", value: ".177 (4.5mm) Match" },
      { label: "Powerplants", value: "PCP & 12g CO₂" },
      { label: "Regulation", value: "100% License-Free" },
    ],
    cta: { label: "Explore Shooting", href: "/store/shooting" },
    seoTitle: "Shooting — Airguns, Air Pistols, Ammunition & Gun Care",
    seoDescription:
      "Airguns, air pistols, ammunition and pellets, gun cleaning and maintenance, speed loaders and shooting accessories. Every line quoted on enquiry.",
    order: 1,
  },
  {
    slug: "edc",
    name: "EDC",
    short: "Everyday carry — belts, pouches, tools and pocket kit.",
    headline: "Carry It Every Day.",
    description:
      "Belts, pouches and the tools that earn a place in a pocket — built to be used, not to sit in a drawer.",
    hero: EDC_HERO,
    thumbnail: "/categories/edc.jpg",
    heroFocal: "50% 50%",
    specPillars: [
      { label: "Materials", value: "Titanium & Mil-Spec Nylon" },
      { label: "Hardware", value: "AustriAlpin Cobra Buckle" },
      { label: "Standard", value: "Tactical Field-Tested" },
    ],
    cta: { label: "Explore EDC", href: "/store/edc" },
    seoTitle: "EDC — Everyday Carry Belts, Pouches & Tools",
    seoDescription:
      "Everyday carry belts, pouches and tools. Practical kit quoted on enquiry, with the reference carried in the message.",
    order: 2,
  },
  {
    slug: "storage",
    name: "Storage",
    short: "Cases, bags and storage that protect what you have bought.",
    headline: "Carry. Protect. Store.",
    description:
      "Hard cases, padded bags and storage for the equipment you carry — so it arrives the way it left.",
    hero: STORAGE_HERO,
    thumbnail: "/categories/storage.jpg",
    heroFocal: "50% 50%",
    specPillars: [
      { label: "Shell Build", value: "High-Impact ABS & Ballistic Nylon" },
      { label: "Protection", value: "Knobbed & Custom Foam Interior" },
      { label: "Security", value: "Lockable & Water-Resistant" },
    ],
    cta: { label: "Explore Storage", href: "/store/storage" },
    seoTitle: "Storage — Gun Cases, Bags & Storage Boxes",
    seoDescription:
      "Hard rifle and pistol cases, padded bags and storage boxes for airguns and range equipment. Quoted on enquiry.",
    order: 3,
  },
  {
    slug: "self-defence",
    name: "Self-Defence",
    short: "Personal safety and responsible handling.",
    headline: "Safety Starts with Knowledge.",
    description:
      "Personal safety, safe storage and responsible handling guidance.",
    hero: DEFENCE_HERO,
    thumbnail: "/categories/self-defence.jpg",
    heroFocal: "50% 50%",
    specPillars: [
      { label: "Classification", value: "Non-Lethal Safety Gear" },
      { label: "Deployment", value: "Instant-Access Flip Top" },
      { label: "Compliance", value: "Arms Act Excluded" },
    ],
    cta: { label: "Explore Self-Defence", href: "/store/self-defence" },
    seoTitle: "Self-Defence — Personal Safety & Responsible Handling",
    seoDescription:
      "Personal safety, safe storage and responsible handling. Nothing requiring a licence under the Arms Act, 1959 is sold here.",
    order: 4,
    note: "Procurement on request. We source certified non-lethal pepper sprays and tactical safety batons on enquiry.",
  },
  {
    slug: "merchandise",
    name: "Merchandise",
    short: "Apparel, stickers and branded kit.",
    headline: "Wear the Brand.",
    description:
      "Apparel, stickers and branded merchandise from Big Man Guns.",
    hero: MERCH_HERO,
    thumbnail: "/categories/merchandise.jpg",
    heroFocal: "50% 40%",
    specPillars: [
      { label: "Garment Fabric", value: "Heavyweight 400 GSM Fleece" },
      { label: "Finishing", value: "Stealth Tonal Embroidery" },
      { label: "Hardware", value: "Matte Black Carabiners" },
    ],
    cta: { label: "Explore Merchandise", href: "/store/merchandise" },
    seoTitle: "Merchandise — Apparel, Stickers & Branded Kit",
    seoDescription:
      "Big Man Guns apparel, stickers and branded merchandise. Lines are added as they arrive.",
    order: 5,
    note: "Custom apparel orders open. Contact us on WhatsApp for size allocation and custom club patches.",
  },

  /* ========================= SHOOTING TREE ========================= */
  {
    slug: "airguns",
    parent: "shooting",
    name: "Air Guns",
    short: "Long guns — PCP and CO₂ rifles.",
    headline: "Airguns.",
    description:
      "PCP and CO₂ air rifles, with the powerplant, calibre and stock details that actually decide the purchase.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 45%",
    cta: { label: "Explore Airguns", href: "/store/shooting/airguns" },
    seoTitle: "Airguns — PCP & CO₂ Air Rifles",
    seoDescription:
      "PCP and CO₂ air rifles with clear specifications. Every line quoted on enquiry.",
    order: 1,
  },
  {
    slug: "air-pistols",
    parent: "shooting",
    name: "Air Pistols",
    short: "CO₂ and air pistols, kept separate from the rifles.",
    headline: "Air Pistols.",
    description:
      "CO₂ and air pistols — blowback, calibre and control layout, with nothing conflated with the rifles.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 55%",
    cta: { label: "Explore Air Pistols", href: "/store/shooting/air-pistols" },
    seoTitle: "Air Pistols — CO₂ & Air Pistols",
    seoDescription:
      "CO₂ and air pistols with calibre, blowback and control details. Quoted on enquiry.",
    order: 2,
  },
  {
    slug: "shooting-accessories",
    parent: "shooting",
    name: "Shooting Accessories",
    short: "Rifle and pistol accessories, kept in separate branches.",
    headline: "Shooting Accessories.",
    description:
      "The parts that make the gun work for you — split by whether they belong to a rifle or a pistol.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: {
      label: "Explore Accessories",
      href: "/store/shooting/shooting-accessories",
    },
    seoTitle: "Shooting Accessories — Rifle & Pistol",
    seoDescription:
      "Rifle accessories and pistol accessories, browsable separately. Quoted on enquiry.",
    order: 3,
  },
  {
    slug: "rifle-accessories",
    parent: "shooting-accessories",
    name: "Rifle Accessories",
    short: "Everything that fits a rifle, on its own page.",
    headline: "Rifle Accessories.",
    description:
      "Accessories for rifles — separate from the pistol branch, never merged into one listing.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 45%",
    cta: {
      label: "Explore Rifle Accessories",
      href: "/store/shooting/rifle-accessories",
    },
    seoTitle: "Rifle Accessories — Slings, Scopes & Rifle Kit",
    seoDescription:
      "Accessories for rifles, browsable separately from pistol accessories. Quoted on enquiry.",
    order: 1,
    note: "No rifle accessories are catalogued yet. Ask us what is available for the rifle you have.",
  },
  {
    slug: "pistol-accessories",
    parent: "shooting-accessories",
    name: "Pistol Accessories",
    short: "Holsters and pistol kit, on its own page.",
    headline: "Pistol Accessories.",
    description:
      "Holsters and pistol kit — separate from the rifle branch, never merged into one listing.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 55%",
    cta: {
      label: "Explore Pistol Accessories",
      href: "/store/shooting/pistol-accessories",
    },
    seoTitle: "Pistol Accessories — Holsters & Pistol Kit",
    seoDescription:
      "Holsters and pistol accessories, browsable separately from rifle accessories. Quoted on enquiry.",
    order: 2,
  },
  {
    slug: "ammunition-pellets",
    parent: "shooting",
    name: "Ammunition & Pellets",
    short: "Pellets, BBs and CO₂ capsules.",
    headline: "Ammunition & Pellets.",
    description:
      "Pellets, BBs and CO₂ capsules for the airguns and air pistols we stock.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: {
      label: "Explore Ammunition",
      href: "/store/shooting/ammunition-pellets",
    },
    seoTitle: "Ammunition & Pellets — Pellets, BBs & CO₂",
    seoDescription:
      "Pellets, BBs and CO₂ capsules. No live ammunition of any kind is sold. Quoted on enquiry.",
    order: 4,
    note: "No pellets or CO₂ are catalogued yet. Enquire and we will tell you what we can get — no live ammunition of any kind is sold here.",
  },
  {
    slug: "gun-care-maintenance",
    parent: "shooting",
    name: "Gun Care & Maintenance",
    short: "Cleaning kits, oils and maintenance tools.",
    headline: "Look After It.",
    description:
      "Cleaning kits, oils and the maintenance tools that keep a gun working the way it did on day one.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: {
      label: "Explore Gun Care",
      href: "/store/shooting/gun-care-maintenance",
    },
    seoTitle: "Gun Care & Maintenance — Cleaning Kits & Oils",
    seoDescription:
      "Cleaning kits, cleaning oils and maintenance tools for airguns and air pistols. Quoted on enquiry.",
    order: 5,
    note: "No cleaning kits or oils are catalogued yet. Enquire and we will tell you what we stock.",
  },
  {
    slug: "speed-loaders",
    parent: "shooting",
    name: "Speed Loaders",
    short: "Load magazines faster, without fumbling.",
    headline: "Speed Loaders.",
    description:
      "Speed loaders that cut the time spent pushing rounds into a magazine.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Speed Loaders", href: "/store/shooting/speed-loaders" },
    seoTitle: "Speed Loaders — Magazine Loading Tools",
    seoDescription:
      "Speed loaders for 1911 and similar magazines. Quoted on enquiry.",
    order: 6,
  },

  /* ============================ EDC TREE ============================ */
  {
    slug: "belts-pouches",
    parent: "edc",
    name: "Belts & Pouches",
    short: "Belts and pouches built to be worn all day.",
    headline: "Belts & Pouches.",
    description:
      "Belts and pouches that hold their shape and stay put through a full day of wear.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Belts & Pouches", href: "/store/edc/belts-pouches" },
    seoTitle: "Belts & Pouches — Everyday Carry",
    seoDescription:
      "Everyday carry belts and pouches. Quoted on enquiry.",
    order: 1,
  },
  {
    slug: "tools-accessories",
    parent: "edc",
    name: "Tools & Accessories",
    short: "Pocket tools and the small kit that gets used.",
    headline: "Tools & Accessories.",
    description:
      "Pocket tools and small accessories that earn their place in a pocket.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: {
      label: "Explore Tools & Accessories",
      href: "/store/edc/tools-accessories",
    },
    seoTitle: "Tools & Accessories — Everyday Carry",
    seoDescription:
      "Everyday carry tools and accessories. Quoted on enquiry.",
    order: 2,
  },

  /* ---- self-defence, first aid and roadside — added as EDC carry ---- */
  {
    slug: "pepper-spray",
    parent: "self-defence",
    name: "Pepper Spray & OC Spray",
    short: "Pepper spray and OC spray for personal defence.",
    headline: "Pepper Spray & OC Spray.",
    description:
      "Pepper spray and OC spray carried for personal defence, with guidance on the lawful limits of use.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Pepper Spray", href: "/store/self-defence/pepper-spray" },
    seoTitle: "Pepper Spray & OC Spray — Everyday Carry",
    seoDescription: "Pepper spray and OC spray. Quoted on enquiry.",
    order: 3,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "expandable-batons",
    parent: "self-defence",
    name: "Expandable Batons",
    short: "Expandable batons for personal defence.",
    headline: "Expandable Batons.",
    description:
      "Expandable batons carried for personal defence, with guidance on the lawful limits of use.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Expandable Batons", href: "/store/self-defence/expandable-batons" },
    seoTitle: "Expandable Batons — Everyday Carry",
    seoDescription: "Expandable batons. Quoted on enquiry.",
    order: 4,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "trauma-care",
    parent: "edc",
    name: "Trauma & First Aid",
    short: "Tourniquets, IFAK kits and trauma bandages.",
    headline: "Trauma & First Aid.",
    description:
      "Tourniquets, IFAK kits and trauma bandages — the kit that stops bleeding before help arrives.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Trauma & First Aid", href: "/store/edc/trauma-care" },
    seoTitle: "Trauma & First Aid — Everyday Carry",
    seoDescription: "Tourniquets, IFAK kits and trauma bandages. Quoted on enquiry.",
    order: 5,
  },
  {
    slug: "tourniquets",
    parent: "trauma-care",
    name: "Tourniquets",
    short: "Combat application tourniquets.",
    headline: "Tourniquets.",
    description:
      "Combat application tourniquets. Every line is quoted on enquiry, with specifications rather than guesswork.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Tourniquets", href: "/store/edc/trauma-care/tourniquets" },
    seoTitle: "Tourniquets — Trauma & First Aid",
    seoDescription: "Combat application tourniquets. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "ifak-kits",
    parent: "trauma-care",
    name: "IFAK Kits",
    short: "Individual first aid kits.",
    headline: "IFAK Kits.",
    description:
      "Individual first aid kits built for trauma, not for a paper cut. Quoted on enquiry.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore IFAK Kits", href: "/store/edc/trauma-care/ifak-kits" },
    seoTitle: "IFAK Kits — Trauma & First Aid",
    seoDescription: "Individual first aid kits. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "trauma-bandages",
    parent: "trauma-care",
    name: "Trauma Bandages",
    short: "Haemostatic and pressure bandages.",
    headline: "Trauma Bandages.",
    description:
      "Haemostatic gauze and pressure bandages. Every line is quoted on enquiry.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Trauma Bandages", href: "/store/edc/trauma-care/trauma-bandages" },
    seoTitle: "Trauma Bandages — Trauma & First Aid",
    seoDescription: "Haemostatic gauze and pressure bandages. Quoted on enquiry.",
    order: 3,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "tire-inflators",
    parent: "edc",
    name: "Tire Inflators & Power Banks",
    short: "Multi-purpose inflators with a power bank.",
    headline: "Tire Inflators & Power Banks.",
    description:
      "Multi-purpose tire inflators with a built-in power bank — one unit for the road and the range bag.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Tire Inflators", href: "/store/edc/tire-inflators" },
    seoTitle: "Tire Inflators & Power Banks — Everyday Carry",
    seoDescription: "Multi-purpose tire inflators with a power bank. Quoted on enquiry.",
    order: 6,
    note: "Nothing in this category yet — ask us what is coming.",
  },

  /* ========================== STORAGE TREE ========================== */
  {
    slug: "bags-cases",
    parent: "storage",
    name: "Bags & Cases",
    short: "Hard cases and padded bags for rifles and pistols.",
    headline: "Bags & Cases.",
    description:
      "Hard cases and padded bags that protect a rifle or pistol in transit.",
    hero: STORAGE_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Bags & Cases", href: "/store/storage/bags-cases" },
    seoTitle: "Bags & Cases — Hard Cases & Padded Bags",
    seoDescription:
      "Hard rifle and pistol cases and padded bags. Quoted on enquiry.",
    order: 1,
  },
  {
    slug: "gun-storage",
    parent: "storage",
    name: "Gun Storage",
    short: "Storage boxes and lockable storage.",
    headline: "Gun Storage.",
    description:
      "Storage boxes and lockable storage for equipment and consumables.",
    hero: STORAGE_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Gun Storage", href: "/store/storage/gun-storage" },
    seoTitle: "Gun Storage — Storage Boxes & Lockable Storage",
    seoDescription:
      "Storage boxes and lockable storage for airguns and range equipment. Quoted on enquiry.",
    order: 2,
  },

  /* ---- Phase 1 deepening: only what the catalogue can fill ----
     The spec's Shooting column asks for Air Rifles (Match / Hobby), CO₂
     (Pistols / Capsules), Firearms, Clay Target Machines and more. These three
     are the branches with real stock behind them. Everything else the spec
     lists has no product, and an empty category in a menu is a promise the
     shop cannot keep — the spec says as much itself. */
  {
    slug: "match-rifles",
    parent: "air-rifles",
    name: "Match Rifles",
    short: "Precision air rifles built for competition and disciplined practice.",
    headline: "Match Rifles.",
    description:
      "Precision air rifles with adjustable match stocks, built for competition cards and repeatable practice.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 42%",
    cta: { label: "Explore Match Rifles", href: "/store/shooting/airguns/match-rifles" },
    seoTitle: "Match Rifles — Precision Air Rifles",
    seoDescription:
      "Precision match air rifles with adjustable stocks. Specifications and guidance. Quoted on enquiry.",
    order: 1,
  },
  {
    slug: "hobby-rifles",
    parent: "air-rifles",
    name: "Hobby Rifles",
    short: "Plinking and recreational air rifles for practice at home.",
    headline: "Hobby Rifles.",
    description:
      "Recreational and plinking air rifles — the ones you shoot for fun, practice and repetition.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 48%",
    cta: { label: "Explore Hobby Rifles", href: "/store/shooting/airguns/hobby-rifles" },
    seoTitle: "Hobby Rifles — Recreational Air Rifles",
    seoDescription:
      "Recreational air rifles for plinking and practice. Specifications and guidance. Quoted on enquiry.",
    order: 2,
  },
  {
    slug: "co2-pistols",
    parent: "co2",
    name: "CO₂ Pistols",
    short: "CO₂-powered air pistols — blowback and non-blowback.",
    headline: "CO₂ Pistols.",
    description:
      "CO₂-powered air pistols. These are air pistols, not firearms — the distinction is kept explicit everywhere they appear.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 55%",
    cta: { label: "Explore CO₂ Pistols", href: "/store/shooting/air-pistols/co2-pistols" },
    seoTitle: "CO₂ Pistols — CO₂-Powered Air Pistols",
    seoDescription:
      "CO₂-powered air pistols with calibre, blowback and control details. Quoted on enquiry.",
    order: 1,
  },

  /* ---- Phase 1: the full Shooting tree, plus EDC / Storage / Merchandise.
     Firearms is deliberately absent — there is no firearm in the catalogue and
     the airguns here sit outside the Arms Act. ---- */
  {
    slug: "air-rifles",
    parent: "airguns",
    name: "Air Rifles",
    short: "Air rifles across match and recreational use.",
    headline: "Air Rifles.",
    description:
      "Air rifles across match and recreational use. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Air Rifles", href: "/store/shooting/airguns/air-rifles" },
    seoTitle: "Air Rifles — Big Man Guns",
    seoDescription:
      "Air rifles across match and recreational use. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "co2",
    parent: "shooting",
    name: "CO₂",
    short: "CO₂-powered airguns and the capsules that run them.",
    headline: "CO₂.",
    description:
      "CO₂-powered airguns and the capsules that run them. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore CO₂", href: "/store/shooting/co2" },
    seoTitle: "CO₂ — Big Man Guns",
    seoDescription:
      "CO₂-powered airguns and the capsules that run them. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "co2-capsules",
    parent: "co2",
    name: "CO₂ Capsules",
    short: "CO₂ capsules and cylinders for the pistols they fit.",
    headline: "CO₂ Capsules.",
    description:
      "CO₂ capsules and cylinders for the pistols they fit. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore CO₂ Capsules", href: "/store/shooting/co2/co2-capsules" },
    seoTitle: "CO₂ Capsules — Big Man Guns",
    seoDescription:
      "CO₂ capsules and cylinders for the pistols they fit. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "clay-target-machines",
    parent: "airguns",
    name: "Clay Target Machines",
    short: "Trap and thrower machines for clay target practice.",
    headline: "Clay Target Machines.",
    description:
      "Trap and thrower machines for clay target practice. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Clay Target Machines", href: "/store/shooting/airguns/clay-target-machines" },
    seoTitle: "Clay Target Machines — Big Man Guns",
    seoDescription:
      "Trap and thrower machines for clay target practice. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "match-pistols",
    parent: "air-pistols",
    name: "Match Pistols",
    short: "Precision air pistols for competition cards.",
    headline: "Match Pistols.",
    description:
      "Precision air pistols for competition cards. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Match Pistols", href: "/store/shooting/air-pistols/match-pistols" },
    seoTitle: "Match Pistols — Big Man Guns",
    seoDescription:
      "Precision air pistols for competition cards. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "air-pellets",
    parent: "shooting",
    name: "Air Pellets",
    short: "Pellets by calibre and intended use.",
    headline: "Air Pellets.",
    description:
      "Pellets by calibre and intended use. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Air Pellets", href: "/store/shooting/air-pellets" },
    seoTitle: "Air Pellets — Big Man Guns",
    seoDescription:
      "Pellets by calibre and intended use. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "match-pellets",
    parent: "air-pellets",
    name: "Match Pellets",
    short: "Selected pellets for consistent grouping.",
    headline: "Match Pellets.",
    description:
      "Selected pellets for consistent grouping. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Match Pellets", href: "/store/shooting/air-pellets/match-pellets" },
    seoTitle: "Match Pellets — Big Man Guns",
    seoDescription:
      "Selected pellets for consistent grouping. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "hobby-pellets",
    parent: "air-pellets",
    name: "Hobby Pellets",
    short: "Pellets for practice and plinking.",
    headline: "Hobby Pellets.",
    description:
      "Pellets for practice and plinking. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Hobby Pellets", href: "/store/shooting/air-pellets/hobby-pellets" },
    seoTitle: "Hobby Pellets — Big Man Guns",
    seoDescription:
      "Pellets for practice and plinking. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "bbs",
    parent: "shooting",
    name: "BBs & BB Pellets",
    short: "Steel and lead BBs for the airguns they suit.",
    headline: "BBs & BB Pellets.",
    description:
      "Steel and lead BBs for the airguns they suit. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore BBs & BB Pellets", href: "/store/shooting/bbs" },
    seoTitle: "BBs & BB Pellets — Big Man Guns",
    seoDescription:
      "Steel and lead BBs for the airguns they suit. Quoted on enquiry.",
    order: 3,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "spare-parts",
    parent: "shooting",
    name: "Spare Parts",
    short: "Replacement parts kept for the lines we stock.",
    headline: "Spare Parts.",
    description:
      "Replacement parts kept for the lines we stock. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Spare Parts", href: "/store/shooting/spare-parts" },
    seoTitle: "Spare Parts — Big Man Guns",
    seoDescription:
      "Replacement parts kept for the lines we stock. Quoted on enquiry.",
    order: 4,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "co2-pistol-spares",
    parent: "spare-parts",
    name: "CO₂ Pistol Spares",
    short: "Seals, valves and parts for CO₂ pistols.",
    headline: "CO₂ Pistol Spares.",
    description:
      "Seals, valves and parts for CO₂ pistols. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore CO₂ Pistol Spares", href: "/store/shooting/spare-parts/co2-pistol-spares" },
    seoTitle: "CO₂ Pistol Spares — Big Man Guns",
    seoDescription:
      "Seals, valves and parts for CO₂ pistols. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "rifle-spares",
    parent: "spare-parts",
    name: "Rifle Spares",
    short: "Replacement parts for the rifles we stock.",
    headline: "Rifle Spares.",
    description:
      "Replacement parts for the rifles we stock. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Rifle Spares", href: "/store/shooting/spare-parts/rifle-spares" },
    seoTitle: "Rifle Spares — Big Man Guns",
    seoDescription:
      "Replacement parts for the rifles we stock. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "pistol-spares",
    parent: "spare-parts",
    name: "Pistol Spares",
    short: "Replacement parts for the pistols we stock.",
    headline: "Pistol Spares.",
    description:
      "Replacement parts for the pistols we stock. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Pistol Spares", href: "/store/shooting/spare-parts/pistol-spares" },
    seoTitle: "Pistol Spares — Big Man Guns",
    seoDescription:
      "Replacement parts for the pistols we stock. Quoted on enquiry.",
    order: 3,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "pistol-grips",
    parent: "pistol-accessories",
    name: "Grips",
    short: "Replacement and upgrade grips.",
    headline: "Grips.",
    description:
      "Replacement and upgrade grips. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Grips", href: "/store/shooting/shooting-accessories/pistol-accessories/pistol-grips" },
    seoTitle: "Grips — Big Man Guns",
    seoDescription:
      "Replacement and upgrade grips. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "pistol-magazines",
    parent: "pistol-accessories",
    name: "Magazines",
    short: "Spare magazines for the pistols we stock.",
    headline: "Magazines.",
    description:
      "Spare magazines for the pistols we stock. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Magazines", href: "/store/shooting/shooting-accessories/pistol-accessories/pistol-magazines" },
    seoTitle: "Magazines — Big Man Guns",
    seoDescription:
      "Spare magazines for the pistols we stock. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "rifle-grips",
    parent: "rifle-accessories",
    name: "Grips",
    short: "Rifle grips and grip upgrades.",
    headline: "Grips.",
    description:
      "Rifle grips and grip upgrades. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Grips", href: "/store/shooting/shooting-accessories/rifle-accessories/rifle-grips" },
    seoTitle: "Grips — Big Man Guns",
    seoDescription: "Rifle grips and grip upgrades. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "butt-plates",
    parent: "rifle-accessories",
    name: "Butt Plates",
    short: "Adjustable and replacement butt plates.",
    headline: "Butt Plates.",
    description:
      "Adjustable and replacement butt plates. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Butt Plates", href: "/store/shooting/shooting-accessories/rifle-accessories/butt-plates" },
    seoTitle: "Butt Plates — Big Man Guns",
    seoDescription:
      "Adjustable and replacement butt plates. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "barrel-weights",
    parent: "rifle-accessories",
    name: "Barrel Weights",
    short: "Barrel weights for balance and hold.",
    headline: "Barrel Weights.",
    description:
      "Barrel weights for balance and hold. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Barrel Weights", href: "/store/shooting/shooting-accessories/rifle-accessories/barrel-weights" },
    seoTitle: "Barrel Weights — Big Man Guns",
    seoDescription:
      "Barrel weights for balance and hold. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "rifle-magazines",
    parent: "rifle-accessories",
    name: "Magazines",
    short: "Spare magazines for the rifles we stock.",
    headline: "Magazines.",
    description:
      "Spare magazines for the rifles we stock. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Magazines", href: "/store/shooting/shooting-accessories/rifle-accessories/rifle-magazines" },
    seoTitle: "Magazines — Big Man Guns",
    seoDescription:
      "Spare magazines for the rifles we stock. Quoted on enquiry.",
    order: 3,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "prism-blocks",
    parent: "rifle-accessories",
    name: "Prism Blocks",
    short: "Prism blocks and sight risers.",
    headline: "Prism Blocks.",
    description:
      "Prism blocks and sight risers. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Prism Blocks", href: "/store/shooting/shooting-accessories/rifle-accessories/prism-blocks" },
    seoTitle: "Prism Blocks — Big Man Guns",
    seoDescription:
      "Prism blocks and sight risers. Quoted on enquiry.",
    order: 4,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "gun-slings",
    parent: "rifle-accessories",
    name: "Gun Slings",
    short: "Slings for carry and position support.",
    headline: "Gun Slings.",
    description:
      "Slings for carry and position support. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Gun Slings", href: "/store/shooting/shooting-accessories/rifle-accessories/gun-slings" },
    seoTitle: "Gun Slings — Big Man Guns",
    seoDescription:
      "Slings for carry and position support. Quoted on enquiry.",
    order: 5,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "shooting-sticks",
    parent: "rifle-accessories",
    name: "Shooting Sticks, Tripods & Bipods",
    short: "Support for standing and field positions.",
    headline: "Shooting Sticks, Tripods & Bipods.",
    description:
      "Support for standing and field positions. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Shooting Sticks, Tripods & Bipods", href: "/store/shooting/shooting-accessories/rifle-accessories/shooting-sticks" },
    seoTitle: "Shooting Sticks, Tripods & Bipods — Big Man Guns",
    seoDescription:
      "Support for standing and field positions. Quoted on enquiry.",
    order: 6,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "rifle-tools",
    parent: "rifle-accessories",
    name: "Tools & Equipment",
    short: "Tools for fitting, adjusting and maintaining.",
    headline: "Tools & Equipment.",
    description:
      "Tools for fitting, adjusting and maintaining. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Tools & Equipment", href: "/store/shooting/shooting-accessories/rifle-accessories/rifle-tools" },
    seoTitle: "Tools & Equipment — Big Man Guns",
    seoDescription:
      "Tools for fitting, adjusting and maintaining. Quoted on enquiry.",
    order: 7,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "hearing-protection",
    parent: "shooting-accessories",
    name: "Hearing Protection",
    short: "Ear defenders and plugs for range use.",
    headline: "Hearing Protection.",
    description:
      "Ear defenders and plugs for range use. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Hearing Protection", href: "/store/shooting/shooting-accessories/hearing-protection" },
    seoTitle: "Hearing Protection — Big Man Guns",
    seoDescription:
      "Ear defenders and plugs for range use. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "shooting-frames",
    parent: "shooting-accessories",
    name: "Shooting Frames & Accessories",
    short: "Target frames and the fittings that go with them.",
    headline: "Shooting Frames & Accessories.",
    description:
      "Target frames and the fittings that go with them. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Shooting Frames & Accessories", href: "/store/shooting/shooting-accessories/shooting-frames" },
    seoTitle: "Shooting Frames & Accessories — Big Man Guns",
    seoDescription:
      "Target frames and the fittings that go with them. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "targets",
    parent: "shooting-accessories",
    name: "Targets",
    short: "Paper, field and reactive targets.",
    headline: "Targets.",
    description:
      "Paper, field and reactive targets. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Targets", href: "/store/shooting/shooting-accessories/targets" },
    seoTitle: "Targets — Big Man Guns",
    seoDescription:
      "Paper, field and reactive targets. Quoted on enquiry.",
    order: 3,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "paper-targets",
    parent: "targets",
    name: "Paper Targets",
    short: "Competition and practice cards.",
    headline: "Paper Targets.",
    description:
      "Competition and practice cards. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Paper Targets", href: "/store/shooting/shooting-accessories/targets/paper-targets" },
    seoTitle: "Paper Targets — Big Man Guns",
    seoDescription:
      "Competition and practice cards. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "field-targets",
    parent: "targets",
    name: "Field Targets",
    short: "Knock-down and field targets.",
    headline: "Field Targets.",
    description:
      "Knock-down and field targets. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Field Targets", href: "/store/shooting/shooting-accessories/targets/field-targets" },
    seoTitle: "Field Targets — Big Man Guns",
    seoDescription:
      "Knock-down and field targets. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "other-targets",
    parent: "targets",
    name: "Other Targets",
    short: "Reactive, spinner and novelty targets.",
    headline: "Other Targets.",
    description:
      "Reactive, spinner and novelty targets. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Other Targets", href: "/store/shooting/shooting-accessories/targets/other-targets" },
    seoTitle: "Other Targets — Big Man Guns",
    seoDescription:
      "Reactive, spinner and novelty targets. Quoted on enquiry.",
    order: 3,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "sights",
    parent: "shooting-accessories",
    name: "Sights",
    short: "Sights and the parts that make them work.",
    headline: "Sights.",
    description:
      "Sights and the parts that make them work. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Sights", href: "/store/shooting/shooting-accessories/sights" },
    seoTitle: "Sights — Big Man Guns",
    seoDescription:
      "Sights and the parts that make them work. Quoted on enquiry.",
    order: 4,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "rifle-sights",
    parent: "sights",
    name: "Rifle Sights",
    short: "Sights built for rifles.",
    headline: "Rifle Sights.",
    description:
      "Sights built for rifles. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Rifle Sights", href: "/store/shooting/shooting-accessories/sights/rifle-sights" },
    seoTitle: "Rifle Sights — Big Man Guns",
    seoDescription:
      "Sights built for rifles. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "rear-sights",
    parent: "rifle-sights",
    name: "Rear Sights",
    short: "Aperture and notch rear sights.",
    headline: "Rear Sights.",
    description:
      "Aperture and notch rear sights. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Rear Sights", href: "/store/shooting/shooting-accessories/sights/rear-sights" },
    seoTitle: "Rear Sights — Big Man Guns",
    seoDescription:
      "Aperture and notch rear sights. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "front-sights",
    parent: "rifle-sights",
    name: "Front Sights",
    short: "Front sight elements and tunnels.",
    headline: "Front Sights.",
    description:
      "Front sight elements and tunnels. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Front Sights", href: "/store/shooting/shooting-accessories/sights/front-sights" },
    seoTitle: "Front Sights — Big Man Guns",
    seoDescription:
      "Front sight elements and tunnels. Quoted on enquiry.",
    order: 3,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "sight-sets",
    parent: "rifle-sights",
    name: "Sight Sets",
    short: "Matched front and rear sight sets.",
    headline: "Sight Sets.",
    description:
      "Matched front and rear sight sets. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Sight Sets", href: "/store/shooting/shooting-accessories/sights/sight-sets" },
    seoTitle: "Sight Sets — Big Man Guns",
    seoDescription:
      "Matched front and rear sight sets. Quoted on enquiry.",
    order: 4,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "colour-filters",
    parent: "rifle-sights",
    name: "Colour Filters",
    short: "Coloured filters for sight picture and light.",
    headline: "Colour Filters.",
    description:
      "Coloured filters for sight picture and light. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Colour Filters", href: "/store/shooting/shooting-accessories/sights/colour-filters" },
    seoTitle: "Colour Filters — Big Man Guns",
    seoDescription:
      "Coloured filters for sight picture and light. Quoted on enquiry.",
    order: 5,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "cleaning-kits",
    parent: "gun-care-maintenance",
    name: "Cleaning Kits",
    short: "Rod, brush and jag kits for routine cleaning.",
    headline: "Cleaning Kits.",
    description:
      "Rod, brush and jag kits for routine cleaning. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Cleaning Kits", href: "/store/shooting/gun-care-maintenance/cleaning-kits" },
    seoTitle: "Cleaning Kits — Big Man Guns",
    seoDescription:
      "Rod, brush and jag kits for routine cleaning. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "cleaning-oils",
    parent: "gun-care-maintenance",
    name: "Cleaning Oils",
    short: "Oils and solvents for barrels and actions.",
    headline: "Cleaning Oils.",
    description:
      "Oils and solvents for barrels and actions. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Cleaning Oils", href: "/store/shooting/gun-care-maintenance/cleaning-oils" },
    seoTitle: "Cleaning Oils — Big Man Guns",
    seoDescription:
      "Oils and solvents for barrels and actions. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "cleaning-accessories",
    parent: "gun-care-maintenance",
    name: "Cleaning Accessories",
    short: "Patches, mops, mats and the rest of the bench.",
    headline: "Cleaning Accessories.",
    description:
      "Patches, mops, mats and the rest of the bench. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: SHOOTING_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Cleaning Accessories", href: "/store/shooting/gun-care-maintenance/cleaning-accessories" },
    seoTitle: "Cleaning Accessories — Big Man Guns",
    seoDescription:
      "Patches, mops, mats and the rest of the bench. Quoted on enquiry.",
    order: 3,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "flashlights",
    parent: "edc",
    name: "Flashlights",
    short: "Everyday carry lights and their batteries.",
    headline: "Flashlights.",
    description:
      "Everyday carry lights and their batteries. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Flashlights", href: "/store/edc/flashlights" },
    seoTitle: "Flashlights — Big Man Guns",
    seoDescription:
      "Everyday carry lights and their batteries. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "tactical-flashlights",
    parent: "flashlights",
    name: "Tactical Flashlights",
    short: "High-output lights built for a handgun or a rifle.",
    headline: "Tactical Flashlights.",
    description:
      "High-output tactical lights for weapon mounting or handheld use. Quoted on enquiry.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Tactical Flashlights", href: "/store/edc/flashlights/tactical-flashlights" },
    seoTitle: "Tactical Flashlights — Everyday Carry",
    seoDescription: "High-output tactical flashlights. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "knives",
    parent: "edc",
    name: "Knives",
    short: "Folding and fixed knives for daily carry.",
    headline: "Knives.",
    description:
      "Folding and fixed knives for daily carry. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: EDC_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Knives", href: "/store/edc/knives" },
    seoTitle: "Knives — Big Man Guns",
    seoDescription:
      "Folding and fixed knives for daily carry. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "ammo-boxes",
    parent: "storage",
    name: "Ammo Boxes",
    short: "Stackable boxes for ammunition and pellets.",
    headline: "Ammo Boxes.",
    description:
      "Stackable boxes for ammunition and pellets. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: STORAGE_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Ammo Boxes", href: "/store/storage/ammo-boxes" },
    seoTitle: "Ammo Boxes — Big Man Guns",
    seoDescription:
      "Stackable boxes for ammunition and pellets. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "storage-accessories",
    parent: "storage",
    name: "Storage Accessories",
    short: "Locks, desiccant, foam and dividers.",
    headline: "Storage Accessories.",
    description:
      "Locks, desiccant, foam and dividers. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: STORAGE_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Storage Accessories", href: "/store/storage/storage-accessories" },
    seoTitle: "Storage Accessories — Big Man Guns",
    seoDescription:
      "Locks, desiccant, foam and dividers. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "apparel",
    parent: "merchandise",
    name: "Apparel",
    short: "Shirts, caps and range wear.",
    headline: "Apparel.",
    description:
      "Shirts, caps and range wear. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: MERCH_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Apparel", href: "/store/merchandise/apparel" },
    seoTitle: "Apparel — Big Man Guns",
    seoDescription:
      "Shirts, caps and range wear. Quoted on enquiry.",
    order: 1,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "stickers",
    parent: "merchandise",
    name: "Stickers",
    short: "Vinyl stickers and patches.",
    headline: "Stickers.",
    description:
      "Vinyl stickers and patches. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: MERCH_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Stickers", href: "/store/merchandise/stickers" },
    seoTitle: "Stickers — Big Man Guns",
    seoDescription:
      "Vinyl stickers and patches. Quoted on enquiry.",
    order: 2,
    note: "Nothing in this category yet — ask us what is coming.",
  },
  {
    slug: "branded-merchandise",
    parent: "merchandise",
    name: "Branded Merchandise",
    short: "Mugs, patches and branded kit.",
    headline: "Branded Merchandise.",
    description:
      "Mugs, patches and branded kit. Every line is quoted on enquiry, with specifications and guidance rather than guesswork.",
    hero: MERCH_HERO,
    heroFocal: "50% 50%",
    cta: { label: "Explore Branded Merchandise", href: "/store/merchandise/branded-merchandise" },
    seoTitle: "Branded Merchandise — Big Man Guns",
    seoDescription:
      "Mugs, patches and branded kit. Quoted on enquiry.",
    order: 3,
    note: "Nothing in this category yet — ask us what is coming.",
  },
];

export const TOP_LEVEL: Category[] = CATEGORIES.filter((c) => !c.parent).sort(
  (a, b) => a.order - b.order,
);

/** The five slugs the primary navigation and the store index show. */
export const TOP_LEVEL_SLUGS: CategorySlug[] = TOP_LEVEL.map((c) => c.slug);

/** Children of a category, in display order. Empty for a leaf. */
export const childrenOf = (slug: CategorySlug): Category[] =>
  CATEGORIES.filter((c) => c.parent === slug).sort((a, b) => a.order - b.order);

export const categoryBySlug = (slug: string): Category | undefined =>
  CATEGORIES.find((c) => c.slug === slug);

/** `shooting/air-pistols` — the URL path for a category. */
/**
 * The full URL path, to whatever depth the category sits.
 *
 * This used to be `${cat.parent}/${cat.slug}` — one level only. That was
 * invisible while every category was at most two deep, and wrong the moment a
 * third level existed: `air-rifles` (under `airguns`, under `shooting`) built
 * `/store/airguns/air-rifles` and 404ed. Walks the real ancestor chain.
 */
export const categoryPath = (cat: Category): string =>
  categoryTrail(cat)
    .map((c) => c.slug)
    .join("/");

export const categoryHref = (cat: Category): string =>
  `/store/${categoryPath(cat)}`;

/** The whole chain from the root down to this category, inclusive. */
export const categoryTrail = (cat: Category): Category[] => {
  const trail: Category[] = [];
  let cur: Category | undefined = cat;
  while (cur) {
    trail.unshift(cur);
    cur = cur.parent ? categoryBySlug(cur.parent) : undefined;
  }
  return trail;
};

export const productsInCategory = (cat: Category): Product[] =>
  PRODUCTS.filter((p) => p.cats.includes(cat.slug));

/** Distinct sub-types actually present — the filter rail and the chips. */
export const subcategoriesIn = (cat: Category): string[] => {
  const seen: string[] = [];
  for (const p of productsInCategory(cat)) {
    if (!seen.includes(p.type)) seen.push(p.type);
  }
  return seen;
};

/** Distinct brands actually present — the Brand filter's options. */
export const brandsIn = (cat: Category): string[] => {
  const seen: string[] = [];
  for (const p of productsInCategory(cat)) {
    if (!seen.includes(p.brand)) seen.push(p.brand);
  }
  return seen.sort((a, b) => a.localeCompare(b));
};

export const categoryCount = (cat: Category): number =>
  productsInCategory(cat).length;

/**
 * The top-level category a product family lands in.
 *
 * Used by the product page breadcrumb. A family is an internal grouping; a
 * category is a page. Two families now share a destination (cases and the ammo
 * box both live under Storage), so the link has to be resolved rather than
 * concatenated.
 */
export const categoryForFamily = (
  family: ProductFamily,
): Category | undefined => {
  const hit = PRODUCTS.find((p) => p.family === family);
  if (!hit) return undefined;
  const top = hit.cats.find((c) => TOP_LEVEL_SLUGS.includes(c as CategorySlug));
  return top ? categoryBySlug(top) : undefined;
};

export const categoryHrefForFamily = (family: ProductFamily): string => {
  const cat = categoryForFamily(family);
  return cat ? categoryHref(cat) : "/store";
};
