import {
  PRODUCTS,
  STOCKED_FAMILIES,
  inFamily,
  type Product,
  type ProductFamily,
} from "./products";

/**
 * The homepage is data, not markup.
 *
 * Everything the admin is meant to control lives in one `HomeContent` object:
 * the hero slideshow (including which slide carries a video, and any offer
 * line) and the category rows (their heading, which category seeds them, how
 * many products, and whether they show at all). The homepage renders whatever
 * this describes — there is no hard-coded section order to fight.
 */

/**
 * The hero: one looping studio film, the brand emblem over it, the slogan and
 * two calls to action.
 *
 * There is no slideshow. There is one hero, so there is nothing to rotate —
 * and the emblem, not a caption, is what carries the brand over the footage.
 */
export type HeroContent = {
  /**
   * The background films, played one after another and then round again.
   *
   * A list rather than a single file because the hero now shows a sequence of
   * product commercials. They play in order, each one on `ended` handing over
   * to the next — and only the current film is ever fetched, so the first
   * paint still costs one video's worth of bytes rather than the whole run.
   *
   * Always muted: every clip is encoded with its audio track stripped.
   */
  videos: string[];
  /** Shown before the first frame decodes, and instead of the film entirely
   *  for reduced-motion visitors — so it is the hero, not a fallback. */
  poster: string;
  /** The emblem that sits under the navigation, centred. */
  emblem: string;
  emblemAlt: string;
  /**
   * Overall black overlay over the film, 0–1.
   *
   * This is not decoration. The source footage is a white studio (measured
   * 0.93 relative luminance in the top fifth, with a pure-white pixel in
   * every band), so at 0 the backdrop is ~1.0 and white type on it measures
   * 1.0:1 — invisible. The measured working value lives in the README.
   */
  overlay: number;
  slogan: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

export type HomeRow = {
  id: string;
  /** Admin-editable heading — "Hot Today", "Ammo Box", … */
  title: string;
  subtitle?: string;
  /** Which category seeds the row, or `all` for a cross-category pick. */
  family: ProductFamily | "all";
  count: number;
  /**
   * Explicit product ids, in order. When set this wins outright — the admin
   * named these products, so nothing is filled in from elsewhere and no
   * "from <category>" tag appears. `count` is ignored.
   */
  pick?: string[];
  /**
   * Continuous right-to-left scroll instead of a grid. A marquee is a loop,
   * not a shortlist, so it shows the whole family (or the whole catalogue)
   * rather than the first `count` — `count` and `pick` are both ignored.
   */
  marquee?: boolean;
  visible: boolean;
};

export type PhotoTileItem = {
  href: string;
  img: string;
  focus: string;
  title: string;
  sub: string;
  cta: string;
};

export type TilesSectionContent = {
  visible: boolean;
  tiles: PhotoTileItem[];
};

export type JournalSectionContent = {
  visible: boolean;
  title: string;
  lead: string;
  ctaLabel: string;
};

export type SocialReelItem = {
  id: string;
  platform: "instagram" | "youtube";
  label: string;
  title: string;
  href: string;
  video: string;
  poster: string;
};

export type SocialReelsContent = {
  visible: boolean;
  eyebrow: string;
  title: string;
  instagramHandle: string;
  instagramUrl: string;
  youtubeHandle: string;
  youtubeUrl: string;
  reels: SocialReelItem[];
};

export type ClosingContent = {
  visible: boolean;
  title: string;
  body: string;
  trustTitle: string;
  trustBody: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  videos: string[];
};

export type BrandContent = {
  name: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  addressLine: string;
  tagline: string;
  footerNote: string;
};

export type HomeContent = {
  hero: HeroContent;
  rows: HomeRow[];
  tilesSection: TilesSectionContent;
  journalSection: JournalSectionContent;
  socialReels: SocialReelsContent;
  closing: ClosingContent;
  brand: BrandContent;
};

export const DEFAULT_HOME_CONTENT: HomeContent = {
  hero: {
    videos: [
      "/media/hero-seq-1.mp4",
      "/media/hero-seq-2.mp4",
      "/media/hero-seq-3.mp4",
      "/media/hero-seq-4.mp4",
    ],
    poster: "/media/hero-seq-poster.jpg",
    emblem: "/brand/bmg-emblem.webp",
    emblemAlt: "Big Man Guns",
    /*
     * Measured, not chosen by eye — and re-measured when the footage changed.
     *
     * The previous film was a white studio at 0.97 mean luminance, which is
     * why the overlay was 0.30: without it white type on a white backdrop
     * measures 1.0:1. These product commercials are the opposite — dark sets,
     * 0.06 to 0.29 mean luminance — so the same 0.30 would put the footage
     * under a black blanket and the hero would read as an empty rectangle.
     *
     * The films are already dark enough to carry white type, and the centre
     * pool is what guarantees it where the picture is brightest. The measured
     * result is in the README.
     */
    overlay: 0.12,
    slogan: "The Right Gear. No Guesswork.",
    primary: { label: "Explore Store", href: "/store" },
    secondary: { label: "Enquire for Training", href: "/training#specialized-training" },
  },
  rows: [
    {
      id: "hot",
      title: "Hot Today",
      subtitle: "What people are looking at right now",
      family: "all",
      count: 4,
      marquee: true,
      // Every line in the shop, drifting right to left. No `pick` — the row
      // follows the catalogue, so adding a product adds it here too.
      visible: true,
    },
    {
      id: "ammo-box",
      visible: false,
      title: "Ammo Box",
      subtitle: "Big Man Guns storage",
      family: "ammo-box",
      count: 4,
    },
    {
      id: "shooting",
      visible: false,
      title: "Shooting",
      subtitle: "Airguns, CO₂, holsters and kit",
      family: "shooting",
      count: 4,
    },
    {
      id: "cases",
      visible: false,
      title: "Bags & Cases",
      subtitle: "Carry it, store it, lock it up",
      family: "cases",
      count: 4,
    },
  ],
  tilesSection: {
    visible: true,
    tiles: [
      {
        href: "/store/shooting",
        img: "/categories/shooting.jpg",
        focus: "50% 45%",
        title: "Shooting",
        sub: "Air pistols, rifles, pellets and gun care.",
        cta: "Shop Shooting",
      },
      {
        href: "/store/edc",
        img: "/categories/edc.jpg",
        focus: "50% 50%",
        title: "EDC",
        sub: "Belts, pouches and the kit that earns its place.",
        cta: "Shop EDC",
      },
      {
        href: "/store/storage",
        img: "/categories/storage.jpg",
        focus: "50% 50%",
        title: "Storage",
        sub: "Hard cases, padded bags and boxes.",
        cta: "Shop Storage",
      },
      {
        href: "/store/self-defence",
        img: "/categories/self-defence.jpg",
        focus: "50% 50%",
        title: "Self-Defence",
        sub: "Personal safety and responsible handling.",
        cta: "Shop Self-Defence",
      },
    ],
  },
  journalSection: {
    visible: true,
    title: "THE JOURNAL: SAFETY, CARE & PRACTICE.",
    lead: "Owning sporting arms and precision equipment in India carries deep technical and legal discipline. Our quarterly dispatches cover range handling protocols, seasonal preservation, and statutory Arms Act compliance — authored by certified armourers for Indian shooters.",
    ctaLabel: "Explore All Articles",
  },
  socialReels: {
    visible: true,
    eyebrow: "Social & Range",
    title: "Watch & Follow",
    instagramHandle: "@biggmanguns",
    instagramUrl: "https://www.instagram.com/biggmanguns",
    youtubeHandle: "@Bigmanguns",
    youtubeUrl: "https://www.youtube.com/@Bigmanguns",
    reels: [
      {
        id: "reel-1",
        platform: "instagram",
        label: "Instagram Reel",
        title: "IWB Kydex Holster Fit & Draw",
        href: "https://www.instagram.com/biggmanguns",
        video: "/media/reel-1.mp4",
        poster: "/media/reel-1-poster.jpg",
      },
      {
        id: "reel-2",
        platform: "youtube",
        label: "YouTube Short",
        title: "Compact Revolver Breakdown",
        href: "https://www.youtube.com/@Bigmanguns",
        video: "/media/reel-2.mp4",
        poster: "/media/reel-2-poster.jpg",
      },
      {
        id: "reel-3",
        platform: "instagram",
        label: "Instagram Reel",
        title: "Pistol Handling & Grip Drill",
        href: "https://www.instagram.com/biggmanguns",
        video: "/media/reel-3.mp4",
        poster: "/media/reel-3-poster.jpg",
      },
      {
        id: "reel-4",
        platform: "youtube",
        label: "YouTube Short",
        title: "Big Man Guns — Behind the Gear",
        href: "https://www.youtube.com/@Bigmanguns",
        video: "/media/reel-4.mp4",
        poster: "/media/reel-4-poster.jpg",
      },
    ],
  },
  closing: {
    visible: true,
    title: "Make Your Next Choice a Better One.",
    body: "Browse the collection. Explore the knowledge. Find what fits.",
    trustTitle: "A Real Team. Real Support.",
    trustBody:
      "Have a question about a product? Need help understanding specifications? Talk to our team before you decide.",
    primaryLabel: "Shop All Gear",
    primaryHref: "/store",
    secondaryLabel: "Visit Training & Education",
    secondaryHref: "/training",
    videos: [
      "/media/hero-seq-1.mp4",
      "/media/hero-seq-2.mp4",
      "/media/hero-seq-3.mp4",
      "/media/hero-seq-4.mp4",
    ],
  },
  brand: {
    name: "Big Man Guns",
    phone: "9851900002",
    whatsappNumber: "919851900002",
    email: "biggmanguns@gmail.com",
    addressLine: "SCO 156–157, Sector 9C, Chandigarh",
    tagline: "The Right Gear. No Guesswork.",
    footerNote:
      "Shooting sports equipment, considered accessories and outdoor essentials — with the product detail and guidance to choose well.",
  },
};

export const ROW_COUNT_MIN = 2;
export const ROW_COUNT_MAX = 8;

/**
 * Categories the admin may seed a row from — only families that actually have
 * stock behind them, plus a cross-category option. Offering a category we
 * cannot fill would just produce a row that is entirely "from other".
 */
export const ROW_FAMILY_OPTIONS: (ProductFamily | "all")[] = [
  ...STOCKED_FAMILIES,
  "all",
];

/** Stable, non-random hash — so a "mixed" row is shuffled the same way on the
 *  server and in the browser, and never trips a hydration mismatch. */
function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100000;
  return h;
}

export type RowEntry = {
  product: Product & { featuredHot?: boolean };
  fromOther: boolean;
};

/**
 * Build a row from its category.
 *
 * A category that cannot fill the row is topped up from the rest of the
 * inventory, and those picks carry `fromOther` so the card can say which
 * category it actually belongs to. The order of the top-up is derived from the
 * row id, so it looks varied across rows but is identical on every render.
 */
export function buildRow(
  row: HomeRow,
  sourceProducts: (Product & { featuredHot?: boolean })[] = PRODUCTS,
): RowEntry[] {
  const inRowFamily = (family: ProductFamily) =>
    sourceProducts.filter((p) => p.family === family);

  // A marquee loops through everything it is given.
  //
  // This is checked BEFORE `pick`, deliberately. `pick` is a shortlist and a
  // marquee is a loop over the whole family, so the two are contradictory — and
  // a row that arrived from an older build carrying a four-id `pick` and no
  // `marquee` flag would otherwise resolve to four cards in a grid, which is
  // exactly the failure that had "Hot Today" showing four products and no
  // movement.
  if (row.marquee) {
    const base =
      row.family === "all" ? sourceProducts : inRowFamily(row.family);
    const list =
      row.id === "hot"
        ? base.filter((p) => p.featuredHot !== false)
        : base;
    return list.map((product) => ({ product, fromOther: false }));
  }

  // An explicit pick is the whole row. No filling, no rotation, no tags.
  if (row.pick?.length) {
    return row.pick
      .map((id) => sourceProducts.find((p) => p.id === id))
      .filter((p): p is Product & { featuredHot?: boolean } => Boolean(p))
      .map((product) => ({ product, fromOther: false }));
  }

  const count = Math.max(ROW_COUNT_MIN, Math.min(ROW_COUNT_MAX, row.count));
  const seed = row.family === "all" ? sourceProducts : inRowFamily(row.family);
  const picked: RowEntry[] = seed
    .slice(0, count)
    .map((product) => ({ product, fromOther: false }));

  if (picked.length < count) {
    const used = new Set(picked.map((e) => e.product.id));
    const rest = sourceProducts.filter((p) => !used.has(p.id));
    const offset = rest.length ? hash(row.id) % rest.length : 0;
    const rotated = [...rest.slice(offset), ...rest.slice(0, offset)];
    for (const product of rotated) {
      if (picked.length >= count) break;
      picked.push({ product, fromOther: true });
    }
  }

  return picked;
}


