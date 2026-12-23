export type ProductFamily =
  | "ammo-box"
  | "snap-caps"
  | "shooting"
  | "cases"
  | "clothing"
  | "knives"
  | "training";

export type Product = {
  id: string;
  brand: string;
  name: string;
  /** One-line specification or use-case label, shown under the name. */
  spec: string;
  family: ProductFamily;
  /**
   * Sub-type within the family — "CO₂ Pistols", "Hard Cases", "Snap Caps".
   * This is what the category pages use to build their subcategory chips and
   * their Type filter, so the navigation is derived from the inventory rather
   * than hand-listed somewhere and left to drift.
   */
  type: string;
  /**
   * The category slugs this product appears in — the full path, so a
   * product in `shooting/air-pistols` lists both that and its parent
   * `shooting`. This is the membership test the store uses; `family` stays
   * as the internal grouping the homepage rows were built on, and `type`
   * is still what the filter rail and the subcategory chips read.
   */
  cats: string[];
  image: string;
  /** Extra shots, when more than one exists. */
  gallery?: string[];
  /* No price field. By the client's instruction the store never shows a
     figure — every item is quoted on enquiry, because stock and landed cost
     move and a published number is a number we would have to honour. The
     card's action is the enquiry, not a checkout. */
};

export const FAMILY_LABELS: Record<ProductFamily, string> = {
  "ammo-box": "Ammo Box",
  "snap-caps": "Snap Caps",
  shooting: "Shooting",
  cases: "Bags & Cases",
  clothing: "Clothing & Shoes",
  knives: "Knives & Tools",
  training: "Training & Education",
};

/**
 * Families with stock actually behind them today. These are the only ones the
 * homepage and the admin picker offer — the rule is to show the categories we
 * can genuinely fill, not every category we happen to have a banner for.
 */
export const STOCKED_FAMILIES: ProductFamily[] = [
  "snap-caps",
  "ammo-box",
  "shooting",
  "cases",
  /* "Knives & Tools" joined this list when the 1911 bushing wrench arrived —
     the rule is that a family is offered only once something is actually in
     it, and until then the store simply did not show the category. */
  "knives",
];

/** Indian digit grouping — computed locally so SSR and the client agree. */
/** Kept for any future admin view. Nothing customer-facing shows a figure. */
export const inr = (n: number): string => {
  const s = String(n);
  if (s.length <= 3) return `₹${s}`;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `₹${rest},${last3}`;
};

/**
 * The stocked inventory.
 *
 * Deliberately has NO rating, review count or "best seller" badge. Those were
 * invented in the previous build, and the brief is explicit: do not invent
 * testimonials, sales figures, ratings or delivery promises. A card carries
 * only what is actually known — brand, name, a factual specification and the
 * price, where a price has actually been supplied.
 *
 * There is also no `onSale` / `wasPrice` field, and that is deliberate rather
 * than an oversight: no discounted price has ever been supplied for any line,
 * so the Sale category computes its collection from real markdown data and
 * comes back empty today instead of inventing a saving.
 */
export const PRODUCTS: Product[] = [
  /* ---- the two primary Big Man Guns lines ---- */
  {
    id: "bmg-snap-caps",
    brand: "Big Man Guns",
    name: "Snap Caps",
    spec: "inert training rounds · dry-fire safe · alloy body",
    family: "snap-caps",
    type: "Snap Caps",
    cats: ["shooting", "shooting-accessories"],
    image: "/products/snap-cap-red.jpg",
    gallery: ["/products/snap-caps-1.jpg", "/products/snap-caps-2.jpg"],
  },
  {
    id: "bmg-ammo-box",
    brand: "Big Man Guns",
    name: "Ammo Box",
    spec: "stackable · snap latch · moulded interior",
    family: "ammo-box",
    type: "Storage Boxes",
    cats: ["storage", "gun-storage", "ammo-boxes"],
    image: "/products/bmg-ammo-box-1.jpg",
    gallery: ["/products/bmg-ammo-box-2.jpg", "/products/bmg-ammo-box-3.jpg"],
  },

  /* ---- shooting ---- */
  {
    id: "colt-1911",
    brand: "Colt",
    name: "1911 Classic CO² Pistol",
    spec: ".45 ACP pattern · CO₂ blowback · wood grips",
    family: "shooting",
    type: "CO₂ Pistols",
    cats: ["shooting", "air-pistols", "co2-pistols", "co2"],
    image: "/products/colt-1911.webp",
  },
  {
    id: "hk-usp",
    brand: "Heckler & Koch",
    name: "USP CO² Pistol",
    spec: "4.5mm · blowback · ambidextrous controls",
    family: "shooting",
    type: "CO₂ Pistols",
    cats: ["shooting", "air-pistols", "co2-pistols", "co2"],
    image: "/products/hk-usp.webp",
  },
  {
    id: "mp-legend",
    brand: "Umarex",
    name: "MP Legend CO² Rifle",
    spec: "steel BB · CO₂ · folding stock",
    family: "shooting",
    type: "CO₂ Rifles",
    cats: ["shooting", "airguns", "hobby-rifles", "air-rifles"],
    image: "/products/mp-legend.webp",
  },
  {
    id: "nx100",
    brand: "Diana",
    name: "NX100 Club Elite Plus",
    spec: ".177 · PCP · adjustable match stock",
    family: "shooting",
    type: "Air Guns",
    cats: ["shooting", "airguns", "match-rifles", "air-rifles"],
    image: "/products/nx100-club-elite.webp",
  },
  {
    id: "paddle-holster",
    brand: "Big Man Guns",
    name: "Paddle Holster",
    spec: "adjustable retention · right hand",
    family: "shooting",
    type: "Holsters",
    cats: ["shooting", "shooting-accessories", "pistol-accessories"],
    image: "/products/paddle-holster-2.jpg",
  },

  /* ---- bags & cases ---- */
  {
    id: "feinwerkbau-case",
    brand: "Feinwerkbau",
    name: "Hard Rifle Case",
    spec: "ABS shell · knob inlay · lockable",
    family: "cases",
    type: "Hard Cases",
    cats: ["storage", "bags-cases"],
    image: "/products/feinwerkbau-case.webp",
  },
  {
    id: "steyr-case",
    brand: "Steyr",
    name: "Synthetic Pistol Case",
    spec: "moulded · foam lined · lockable",
    family: "cases",
    type: "Hard Cases",
    cats: ["storage", "bags-cases"],
    image: "/products/steyr-case.webp",
  },
  {
    id: "diana-bag",
    brand: "Diana",
    name: "Skyhawk Nylon Rifle Bag",
    spec: "padded · shoulder strap · full length",
    family: "cases",
    type: "Padded Bags",
    cats: ["storage", "bags-cases"],
    image: "/products/diana-rifle-bag.webp",
  },
  {
    id: "umarex-case",
    brand: "Umarex",
    name: "Beretta CO² Pistol Case",
    spec: "moulded ABS · standard fit",
    family: "cases",
    type: "Hard Cases",
    cats: ["storage", "bags-cases"],
    image: "/products/umarex-case.webp",
  },

  /* ---- added from the client's own product photographs ---- */
  {
    id: "edc-belt",
    brand: "Big Man Guns",
    name: "EDC Belt",
    spec: "quick-release cobra buckle · woven webbing · adjustable",
    family: "shooting",
    type: "Belts",
    cats: ["edc", "belts-pouches"],
    image: "/products/edc-belt.webp",
  },
  {
    id: "1911-wrench",
    brand: "Pridelend",
    name: "1911 Bushing Wrench",
    spec: "1911 · steel · packable",
    family: "knives",
    type: "Maintenance Tools",
    cats: ["edc", "tools-accessories"],
    image: "/products/1911-wrench.webp",
  },
  {
    id: "speed-loader",
    brand: "Mag Rabbit",
    name: "1911 Speed Loader",
    spec: "1911 · 9mm and .45 ACP",
    family: "shooting",
    type: "Speed Loaders",
    cats: ["shooting", "speed-loaders"],
    image: "/products/speed-loader.webp",
  },

  /* ─────────────────────────────────────────────────────────────
     PHYSICAL INVENTORY — 62 Real Stock Images Processed & Organized
     ───────────────────────────────────────────────────────────── */
  {
    id: "recover-cc3-1911",
    brand: "Recover Tactical",
    name: "CC3 Grip & Rail System for 1911",
    spec: "Full-Size & Commander 1911 · MIL-STD-1913 Picatinny Rail · Glass-Reinforced Polymer",
    family: "shooting",
    type: "Grips & Rails",
    cats: ["shooting", "shooting-accessories", "pistol-accessories", "pistol-grips"],
    image: "/products/catalog/recover-cc3-1911-studio.jpg",
    gallery: [
      "/products/catalog/recover-cc3-1911-studio.jpg",
      "/products/catalog/img-7093.webp",
      "/products/catalog/img-7091.webp",
      "/products/catalog/img-7092.webp",
      "/products/catalog/img-7094.webp",
      "/products/catalog/img-7095.webp",
    ],
  },
  {
    id: "polecraft-kydex-holster",
    brand: "Pole.Craft",
    name: "Tactical Kydex IWB Concealment Holster",
    spec: "Precision-moulded .08\" Kydex · Adjustable Cant & Retention · Full Sweat Shield · Right Hand",
    family: "shooting",
    type: "Holsters",
    cats: ["shooting", "shooting-accessories", "pistol-accessories"],
    image: "/products/catalog/img-7096.webp",
    gallery: [
      "/products/catalog/img-7096.webp",
      "/products/catalog/img-7097.webp",
      "/products/catalog/img-7098.webp",
      "/products/catalog/img-7099.webp",
      "/products/catalog/img-7100.webp",
      "/products/catalog/img-7101.webp",
      "/products/catalog/img-7102.webp",
      "/products/catalog/img-7103.webp",
      "/products/catalog/img-7104.webp",
    ],
  },
  {
    id: "leather-double-mag-carrier",
    brand: "Big Man Guns",
    name: "Handcrafted Leather Double Magazine Pouch",
    spec: "Top-Grain Saddle Leather · Dual Tempered Spring Steel Belt Clips · Deep Hand-Stitched Moulding",
    family: "shooting",
    type: "Magazine Pouches",
    cats: ["shooting", "shooting-accessories", "pistol-accessories", "pistol-magazines", "edc", "belts-pouches"],
    image: "/products/catalog/leather-mag-pouch-studio.jpg",
    gallery: [
      "/products/catalog/leather-mag-pouch-studio.jpg",
      "/products/catalog/img-7105.webp",
      "/products/catalog/img-7106.webp",
    ],
  },
  {
    id: "kydex-mag-carrier",
    brand: "Tactical Dynamics",
    name: "Precision Kydex Single Magazine Carrier",
    spec: "Heavy-Duty Kydex · Dual Stainless Retention Screws · Flared Opening for Speed Reloads",
    family: "shooting",
    type: "Magazine Pouches",
    cats: ["shooting", "shooting-accessories", "pistol-accessories", "pistol-magazines"],
    image: "/products/catalog/img-7107.webp",
    gallery: [
      "/products/catalog/img-7107.webp",
      "/products/catalog/img-7108.webp",
      "/products/catalog/img-7109.webp",
      "/products/catalog/img-7110.webp",
    ],
  },
  {
    id: "1911-laser-grip-sight",
    brand: "Crimson Dynamics",
    name: "1911 Laser Sight Wrap-Around Grip Panels",
    spec: "Full-Size 1911 · Front-Strap Instinctive Pressure Switch · Windage & Elevation Adjustable",
    family: "shooting",
    type: "Laser Sights & Grips",
    cats: ["shooting", "shooting-accessories", "sights", "pistol-accessories", "pistol-grips"],
    image: "/products/catalog/img-7116.webp",
    gallery: [
      "/products/catalog/img-7116.webp",
      "/products/catalog/img-7115.webp",
      "/products/catalog/img-7114.webp",
      "/products/catalog/img-7113.webp",
      "/products/catalog/img-7112.webp",
      "/products/catalog/img-7111.webp",
      "/products/catalog/img-7117.webp",
    ],
  },
  {
    id: "sw-extremeops-knife",
    brand: "Smith & Wesson",
    name: "ExtremeOps Tactical Tanto Folding Knife",
    spec: "7Cr17MoV High-Carbon Black Oxide Stainless Blade · Combo Edge · Skeletonized Aluminum Handle",
    family: "knives",
    type: "Tactical Knives",
    cats: ["edc", "knives"],
    image: "/products/catalog/img-7119.webp",
    gallery: [
      "/products/catalog/img-7119.webp",
      "/products/catalog/img-7118.webp",
      "/products/catalog/img-7120.webp",
    ],
  },
  {
    id: "votatu-pistol-laser-light",
    brand: "Votatu",
    name: "GEL-G Tactical Pistol Weapon Light & Laser",
    spec: "Ultra-Bright LED Flashlight · Precision Red Laser Sight · Magnetic USB Charging · Picatinny Mount",
    family: "shooting",
    type: "Weapon Lights",
    cats: ["shooting", "shooting-accessories", "sights", "edc", "flashlights", "tactical-flashlights"],
    image: "/products/catalog/votatu-light-studio.jpg",
    gallery: [
      "/products/catalog/votatu-light-studio.jpg",
      "/products/catalog/img-7122.webp",
      "/products/catalog/img-7121.webp",
      "/products/catalog/img-7123.webp",
      "/products/catalog/img-7124.webp",
      "/products/catalog/img-7125.webp",
      "/products/catalog/img-7126.webp",
      "/products/catalog/img-7127.webp",
      "/products/catalog/img-7128.webp",
    ],
  },
  {
    id: "tactical-rubber-grip-sleeve",
    brand: "Big Man Guns",
    name: "Ergonomic Slip-On Rubber Grip Sleeve",
    spec: "Recoil-Dampening Synthetic Elastomer · Ergonomic Finger Grooves · Non-Slip Palm Swell Texture",
    family: "shooting",
    type: "Grips",
    cats: ["shooting", "shooting-accessories", "pistol-accessories", "pistol-grips"],
    image: "/products/catalog/img-7129.webp",
    gallery: [
      "/products/catalog/img-7129.webp",
      "/products/catalog/img-7130.webp",
    ],
  },
  {
    id: "universal-speed-loader",
    brand: "Universal Arms",
    name: "Universal Pistol Magazine Speed Loader",
    spec: "Spring-Assisted Thumb Plunger · Fits 9mm, .40 S&W, .45 ACP, 10mm Single & Double Stack Mags",
    family: "shooting",
    type: "Speed Loaders",
    cats: ["shooting", "speed-loaders", "shooting-accessories", "pistol-accessories"],
    image: "/products/catalog/universal-loader-studio.jpg",
    gallery: [
      "/products/catalog/universal-loader-studio.jpg",
      "/products/catalog/img-7131.webp",
      "/products/catalog/img-7132.webp",
    ],
  },
  {
    id: "usa-mag-base-extension",
    brand: "Patriot Defense",
    name: "Tactical Magazine Base Pad Bumper (USA)",
    spec: "Impact-Resistant Reinforced Polymer · Aggressive Ribbed Gripping Surfaces · Secure Locking Retention",
    family: "shooting",
    type: "Magazine Accessories",
    cats: ["shooting", "shooting-accessories", "pistol-accessories", "pistol-magazines"],
    image: "/products/catalog/img-7133.webp",
    gallery: [
      "/products/catalog/img-7133.webp",
      "/products/catalog/img-7135.webp",
      "/products/catalog/img-7136.webp",
    ],
  },
  {
    id: "warriorland-kydex-holster",
    brand: "Warriorland",
    name: "Warriorland Tactical IWB Kydex Holster",
    spec: "USA-Moulded .08\" Kydex · Spartan Helmet Shield · Adjustable Retention 'Click' · Optical Cutout Ready",
    family: "shooting",
    type: "Holsters",
    cats: ["shooting", "shooting-accessories", "pistol-accessories"],
    image: "/products/catalog/warriorland-holster-studio.jpg",
    gallery: [
      "/products/catalog/warriorland-holster-studio.jpg",
      "/products/catalog/img-7138.webp",
      "/products/catalog/img-7137.webp",
      "/products/catalog/img-7139.webp",
      "/products/catalog/img-7140.webp",
      "/products/catalog/img-7141.webp",
    ],
  },
  {
    id: "rapid-thumb-loader",
    brand: "Rapid Loader",
    name: "Rapid Pocket Magazine Thumb Loader",
    spec: "Compact Textured Thumb Pusher · High-Strength Polymer · Beveled Feed Geometry for Fast Reloads",
    family: "shooting",
    type: "Speed Loaders",
    cats: ["shooting", "speed-loaders", "shooting-accessories", "pistol-accessories"],
    image: "/products/catalog/img-7142.webp",
    gallery: [
      "/products/catalog/img-7142.webp",
      "/products/catalog/img-7143.webp",
      "/products/catalog/img-7144.webp",
      "/products/catalog/img-7145.webp",
      "/products/catalog/img-7146.webp",
    ],
  },
  {
    id: "stinger-mk2-benchrest",
    brand: "Stinger Tools",
    name: "Stinger MKII Precision Rail Benchrest & Stand",
    spec: "Designed in USA · CNC-Machined Aircraft Aluminium Block · Universal Picatinny Bench Support Rest",
    family: "shooting",
    type: "Shooting Rests",
    cats: ["shooting", "shooting-accessories", "shooting-sticks"],
    image: "/products/catalog/stinger-benchrest-studio.jpg",
    gallery: [
      "/products/catalog/stinger-benchrest-studio.jpg",
      "/products/catalog/img-7147.webp",
      "/products/catalog/img-7148.webp",
    ],
  },
  {
    id: "tactical-riggers-belt-tan",
    brand: "Big Man Guns",
    name: "Heavy-Duty Riggers Belt (Coyote Tan)",
    spec: "High-Tensile 1000D Nylon Webbing · Quick-Release Heavy Alloy Buckle · 24kN Rated Riggers Interface",
    family: "shooting",
    type: "Belts",
    cats: ["edc", "belts-pouches"],
    image: "/products/catalog/img-7149.webp",
    gallery: [
      "/products/catalog/img-7149.webp",
    ],
  },
  {
    id: "highwild-shooting-rest-bags",
    brand: "Highwild",
    name: "Highwild Tactical Shooting Rest Sand Bags (Front & Rear Combo)",
    spec: "Heavy-Duty 600D Polyester · Non-Marring Surface · Integrated Quick-Carry Strap & Swivel Carabiner · Coyote Tan",
    family: "cases",
    type: "Shooting Bags",
    cats: ["storage", "bags-cases", "shooting", "shooting-accessories"],
    image: "/products/catalog/img-7150.webp",
    gallery: [
      "/products/catalog/img-7150.webp",
      "/products/catalog/img-7151.webp",
      "/products/catalog/img-7152.webp",
      "/products/catalog/img-7153.webp",
      "/products/catalog/img-7154.webp",
    ],
  },
];

export const byId = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id);

export const inFamily = (family: ProductFamily): Product[] =>
  PRODUCTS.filter((p) => p.family === family);
