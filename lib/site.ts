import {
  TOP_LEVEL,
  categoryBySlug,
  categoryHref,
  childrenOf,
  type CategorySlug,
} from "./categories";

/**
 * Site-wide facts and the navigation model.
 *
 * Only operationally verified details live here. The brief calls for the store
 * address to show a "verified city, state and PIN code" — that has NOT been
 * supplied, so it stays out rather than being invented. Swap `addressLines`
 * over once it is confirmed and every surface updates at once.
 */

export const BRAND = {
  name: "Big Man Guns",
  phone: "9851900002",
  phoneHref: "tel:+919851900002",
  email: "biggmanguns@gmail.com",
  addressLine: "SCO 156–157, Sector 9C, Chandigarh",
} as const;

export type NavLink = { label: string; href: string };

/** Layer 1 — the primary row. The phone number and address sit in a compact
 *  block inside this bar, ahead of the search field. */
/* The bar's non-shop links. The five store categories are rendered straight
   from TOP_LEVEL (lib/categories) so the nav, the menus and the routes cannot
   drift apart — there is no second copy of the category list here. */
export const PRIMARY_NAV: NavLink[] = [
  { label: "Training", href: "/training" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export type RailItem = {
  key: string;
  label: string;
  href: string;
  image: string;
  /** Used by the hero's product stage, which changes image + title together. */
  stageTitle: string;
  stageLine: string;
};

/**
 * Layer 3 — the category rail, and the hero stage's selectable families.
 *
 * These five are the categories that have real, art-directed photography (and
 * stock behind them). Self Defence and Collectibles stay reachable through the
 * strip, the mega panel and the drawer rather than being given a rail slot
 * they have no picture for.
 */
export const CATEGORY_RAIL: RailItem[] = [
  {
    key: "shooting",
    label: "Shooting",
    href: "/store/shooting",
    image: "/categories/shooting.jpg",
    stageTitle: "Shooting",
    stageLine: "Airguns, air pistols, ammunition, gun care",
  },
  {
    key: "edc",
    label: "EDC",
    href: "/store/edc",
    image: "/categories/edc.jpg",
    stageTitle: "EDC",
    stageLine: "Belts, pouches, tools and pocket kit",
  },
  {
    key: "storage",
    label: "Storage",
    href: "/store/storage",
    image: "/categories/storage.jpg",
    stageTitle: "Storage",
    stageLine: "Hard cases, padded bags, storage boxes",
  },
  {
    key: "self-defence",
    label: "Self-Defence",
    href: "/store/self-defence",
    image: "/categories/self-defence.jpg",
    stageTitle: "Self-Defence",
    stageLine: "Personal safety, safe storage, responsible handling",
  },
  {
    key: "merchandise",
    label: "Merchandise",
    href: "/store/merchandise",
    image: "/categories/merchandise.jpg",
    stageTitle: "Merchandise",
    stageLine: "Apparel, stickers and branded kit",
  },
];

/** The mega panel — the whole catalogue, revealed only when asked for. */
export type MegaLink = { label: string; href: string; badge?: string };
export type MegaGroup = { heading: string; href: string; links: MegaLink[] };
/** A menu column. The heading names the column; `href` makes it a link too. */
export type MegaColumn = { heading: string; href?: string; groups: MegaGroup[] };

/**
 * One group per real category: the category itself, then its children.
 *
 * Derived from `lib/categories.ts` rather than hand-written, so a menu entry
 * cannot describe a destination that does not exist. A leaf gets a single link
 * to itself instead of an empty list.
 */
const megaGroup = (slug: CategorySlug): MegaGroup => {
  const cat = categoryBySlug(slug);
  if (!cat) return { heading: slug, href: "#", links: [] };
  const kids = childrenOf(slug);
  return {
    heading: cat.name,
    href: categoryHref(cat),
    links: kids.length
      ? [
          { label: `All ${cat.name}`, href: categoryHref(cat) },
          ...kids.map((k) => ({ label: k.name, href: categoryHref(k) })),
        ]
      : [{ label: cat.name, href: categoryHref(cat) }],
  };
};

/**
 * The Shop panel, laid out to the Phase 1 specification.
 *
 * Four columns for Shooting — Air Guns, Ammo & Spare Parts, Gun Accessories,
 * Shooting Accessories — plus a fifth for the other store departments, which
 * would otherwise have nowhere to live.
 *
 * The column headings are the spec's headings. Where a heading corresponds to a
 * real category page it is linked; where it is only a grouping ("Ammo & Spare
 * Parts") it is not, because there is no page behind it and a dead heading is
 * the broken-control problem this bar was rebuilt to remove.
 *
 * Groups are named one level BELOW the heading so the menu actually shows the
 * second level the reference has — Targets and Sights each open into their own
 * children rather than the column stopping at "Shooting Accessories".
 */
const MEGA_LAYOUT: { heading: string; href?: string; slugs: CategorySlug[] }[] = [
  {
    heading: "Air Guns",
    href: "/store/shooting/airguns",
    slugs: ["air-rifles", "air-pistols", "co2", "clay-target-machines"],
  },
  {
    heading: "Ammo & Spare Parts",
    slugs: ["air-pellets", "bbs", "ammunition-pellets", "spare-parts"],
  },
  {
    heading: "Gun Accessories",
    slugs: ["pistol-accessories", "rifle-accessories"],
  },
  {
    heading: "Shooting Accessories",
    href: "/store/shooting/shooting-accessories",
    slugs: [
      "targets",
      "sights",
      "hearing-protection",
      "shooting-frames",
      "gun-care-maintenance",
      "speed-loaders",
    ],
  },
  {
    heading: "Other Departments",
    slugs: ["edc", "storage", "self-defence", "merchandise"],
  },
];

export const MEGA_COLUMNS: MegaColumn[] = MEGA_LAYOUT.map((col) => ({
  heading: col.heading,
  href: col.href,
  groups: col.slugs.map(megaGroup),
}));

/**
 * The category panel, laid out per the client's Shooting reference.
 *
 * Only Shooting is curated, because only Shooting has a shape the client
 * specified: four columns — Air Guns, Ammo, Gun Accessories, Shooting
 * Accessories — with Air Guns holding Air Rifles, Air Pistols, CO₂ and Clay
 * Target Machines.
 *
 * Firearms is deliberately NOT here. The reference image shows a Firearms
 * column, but the client confirmed there is no firearm in the catalogue and
 * the airguns sold here sit outside the Arms Act. An empty Firearms heading in
 * the menu would be a claim about what the shop sells, so it stays out until
 * there is stock and a decision behind it.
 */
export type PanelItem = {
  label: string;
  href: string;
  /** Empty for a leaf. Built from lib/categories.ts, so a menu link cannot
   *  point at a category that does not exist. */
  children: PanelItem[];
};

export type PanelColumn = { heading?: string; items: PanelItem[] };

/** Build the menu subtree for one category, to the depth the menus use. */
const panelItem = (slug: CategorySlug, depth = 0): PanelItem => {
  const cat = categoryBySlug(slug);
  /* Two levels below a column is all the reference shows (SIGHTS > RIFLE
     SIGHTS > items). Stopping here also keeps the panel a menu rather than a
     sitemap. */
  const kids = depth >= 2 ? [] : childrenOf(slug);
  return {
    label: cat?.name ?? slug,
    href: cat ? categoryHref(cat) : "/store",
    children: kids.map((k) => panelItem(k.slug, depth + 1)),
  };
};

/**
 * The Shooting panel, laid out per the client's reference image.
 *
 * Firearms is deliberately NOT here. The reference shows a Firearms column,
 * but the client confirmed there is no firearm in the catalogue and the airguns
 * sold here sit outside the Arms Act. A Firearms heading in the menu would be a
 * claim about what the shop sells, so it stays out until there is stock and a
 * decision behind it.
 */
const PANEL_LAYOUT: Partial<
  Record<CategorySlug, { heading: string; slugs: CategorySlug[] }[]>
> = {
  edc: [
    {
      heading: "Carry",
      slugs: ["belts-pouches", "tools-accessories"],
    },
    {
      heading: "Light & Edge",
      slugs: ["flashlights", "knives"],
    },
    {
      heading: "Trauma & First Aid",
      slugs: ["trauma-care"],
    },
    {
      heading: "Roadside",
      slugs: ["tire-inflators"],
    },
  ],
  "self-defence": [
    {
      heading: "Personal Defence",
      slugs: ["pepper-spray", "expandable-batons"],
    },
  ],
  shooting: [
    {
      heading: "Air Guns",
      slugs: ["air-rifles", "air-pistols", "co2", "clay-target-machines"],
    },
    {
      heading: "Ammo",
      slugs: ["air-pellets", "bbs", "ammunition-pellets", "spare-parts"],
    },
    {
      heading: "Gun Accessories",
      slugs: ["pistol-accessories", "rifle-accessories"],
    },
    {
      heading: "Shooting Accessories",
      slugs: [
        "hearing-protection",
        "shooting-frames",
        "targets",
        "sights",
        "gun-care-maintenance",
        "speed-loaders",
      ],
    },
  ],
};

/**
 * The columns for a category's panel.
 *
 * Shooting uses its curated layout. Every other top-level category gets ONE
 * COLUMN PER SUBCATEGORY, with no column heading — the same grid, the same
 * heading weight, the same link treatment, just fewer of them. That is what
 * keeps the five panels the same component: the reference image is the
 * organisation for Shooting, not a different widget for Shooting.
 */
export const panelColumnsFor = (slug: CategorySlug): PanelColumn[] => {
  const curated = PANEL_LAYOUT[slug];
  if (curated) {
    return curated.map((col) => ({
      heading: col.heading,
      items: col.slugs.map((s) => panelItem(s)),
    }));
  }
  return childrenOf(slug).map((k) => ({ items: [panelItem(k.slug)] }));
};

/** Every group across every column, flattened — the footer wants one list. */
export const MEGA_GROUPS: MegaGroup[] = MEGA_COLUMNS.flatMap((c) => c.groups);

export type StripItem = {
  key: string;
  label: string;
  href: string;
  /** A cut from the Big Man Guns category art, on its black ground. */
  image: string;
  /** The subcategories this mark opens. */
  links: { label: string; href: string }[];
};

/**
 * The black category strip under the main bar.
 *
 * The marks are the client's own category artwork. A category only appears
 * here if it has a mark to draw, and each mark's children open that category's
 * page. Categories with no children (Self-Defence, Merchandise) are plain
 * links — a caret that opened an empty panel is the broken-control problem the
 * Shop Store button used to have.
 */
const STRIP_ICONS: Partial<Record<CategorySlug, string>> = {
  shooting: "/icons/shooting.png",
  edc: "/icons/knives-tools.png",
  storage: "/icons/bags-cases.png",
  "self-defence": "/icons/self-defence.png",
  merchandise: "/icons/clothing-shoes.png",
};

export const CATEGORY_STRIP: StripItem[] = TOP_LEVEL.filter(
  (cat) => STRIP_ICONS[cat.slug],
).map((cat) => ({
  key: cat.slug,
  label: cat.name,
  href: categoryHref(cat),
  image: STRIP_ICONS[cat.slug] as string,
  links: childrenOf(cat.slug).map((k) => ({
    label: k.name,
    href: categoryHref(k),
  })),
}));

export const HERO = {
  headline: ["The right gear.", "No guesswork."],
  body:
    "Explore shooting sports equipment, considered accessories and outdoor essentials. " +
    "Get the details you need, the guidance you want, and a better way to choose.",
  primary: { label: "Explore the Store", href: "/store" },
  secondary: { label: "Discover Training", href: "/training" },
  storeLine: `A physical store in Sector 9C · Product guidance available`,
} as const;

export const SECTIONS = {
  trust: {
    eyebrow: "Service",
    title: "A Real Team. Real Support.",
    body:
      "Have a question about a product? Need help understanding specifications? " +
      "Talk to our team before you decide.",
    cta: { label: "Contact Big Man Guns", href: "/contact" },
  },
  closing: {
    title: "Make Your Next Choice a Better One.",
    body: "Browse the collection. Explore the knowledge. Find what fits.",
    cta: { label: "Shop All Gear", href: "/store" },
  },
} as const;

