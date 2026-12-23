export type ProductFamily =
  | "ammo-box"
  | "snap-caps"
  | "shooting"
  | "cases"
  | "clothing"
  | "knives"
  | "training";

export type ProductStatus = "draft" | "ready" | "published";

export type ProductVariantOption = {
  label: string;
  /** Optional hex swatch shown on color selectors. */
  swatch?: string;
};

export type ProductVariantGroup = {
  name: string;
  options: ProductVariantOption[];
};

export type Product = {
  id: string;
  sku?: string;
  brand: string;
  name: string;
  /** One-line specification or use-case label, shown under the name. */
  spec: string;
  /** Optional fitment / caliber summary. */
  fitment?: string;
  /** Optional price string (blank keeps "Quoted on enquiry" on the storefront). */
  price?: string;
  /** Full product description shown on the product detail page. */
  description?: string;
  /** Bullet-point specifications shown on the product detail page. */
  bulletSpecs?: string[];
  /** Selectable sub-options such as caliber or color. */
  variants?: ProductVariantGroup[];
  family: ProductFamily;
  /** Sub-type within the family — drives subcategory chips and Type filters. */
  type: string;
  /** Category slugs this product belongs to (parent and child both). */
  cats: string[];
  image: string;
  /** Studio white-background images shown publicly on the storefront. */
  gallery?: string[];
  /** Raw source/reference photos kept for admin panel reference only. */
  sourceGallery?: string[];
  /** Whether the hero image has a clean studio white background. */
  studioReady?: boolean;
  /** Flagged in the admin panel when caliber/model needs owner confirmation. */
  needsVerification?: boolean;
  verificationNote?: string;
  /** Admin workflow status. */
  status?: ProductStatus;
};

export const FAMILY_LABELS: Record<ProductFamily, string> = {
  "ammo-box": "Ammo & Storage",
  "snap-caps": "Snap Caps",
  shooting: "Shooting",
  cases: "Bags, Cases & Rests",
  clothing: "Clothing & Shoes",
  knives: "Knives & Tools",
  training: "Training & Education",
};

/** Families currently stocked in the catalog. */
export const STOCKED_FAMILIES: ProductFamily[] = [
  "shooting",
  "snap-caps",
  "cases",
  "knives",
  "ammo-box",
];

/** Indian digit grouping — computed locally so SSR and client agree. */
export const inr = (n: number): string => {
  const s = String(n);
  if (s.length <= 3) return `₹${s}`;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `₹${rest},${last3}`;
};

/**
 * Full inventory (all 29 lines, including items still awaiting studio photos).
 * Used by /admin/inventory so the owner can manage and upload studio shots.
 */
export const ALL_PRODUCTS: Product[] = [
  {
    "id": "silhouette-target-sheet",
    "sku": "BMG-TGT-001",
    "brand": "Generic / Range Supply",
    "name": "Paper Shooting Silhouette Target (Full Body)",
    "spec": "Full-body paper silhouette target · Head & center-mass rings · Black ink on white paper",
    "fitment": "Indoor & Outdoor Shooting Ranges",
    "description": "High-contrast paper shooting silhouette target printed on matte stock for clear sight picture and easy shot spotting. Ideal for pistol, rifle, and tactical marksmanship practice at indoor or outdoor ranges.",
    "bulletSpecs": [
      "Type: Full-body paper silhouette target",
      "Scoring Zones: Head & center-mass rings",
      "Color: Black ink on white paper",
      "Use: Range training & zeroing"
    ],
    "family": "shooting",
    "type": "Targets",
    "cats": [
      "shooting",
      "shooting-accessories",
      "targets",
      "paper-targets"
    ],
    "image": "/products/catalog/silhouette-target-sheet/img_1780.jpg",
    "gallery": [],
    "studioReady": false,
    "needsVerification": false,
    "verificationNote": "",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/silhouette-target-sheet/img_1780.jpg"
    ]
  },
  {
    "id": "bullseye-silhouette-target",
    "sku": "BMG-TGT-002",
    "brand": "Generic / Range Supply",
    "name": "Numbered Scoring Silhouette Paper Target (7–X Ring)",
    "spec": "Numbered scoring silhouette target · 7, 8, 9 & X ring · Black ink on white paper",
    "fitment": "Indoor & Outdoor Shooting Ranges",
    "description": "Precision training silhouette target featuring bold numbered scoring zones (7, 8, 9, and central X ring) for tracking grouping consistency and accuracy drills. Clean high-contrast black print on white paper stock.",
    "bulletSpecs": [
      "Type: Numbered scoring silhouette target",
      "Scoring Zones: 7, 8, 9 & X ring",
      "Color: Black ink on white paper",
      "Use: Accuracy & qualification drills"
    ],
    "family": "shooting",
    "type": "Targets",
    "cats": [
      "shooting",
      "shooting-accessories",
      "targets",
      "paper-targets"
    ],
    "image": "/products/catalog/bullseye-silhouette-target/img_1781.jpg",
    "gallery": [],
    "studioReady": false,
    "needsVerification": false,
    "verificationNote": "",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/bullseye-silhouette-target/img_1781.jpg"
    ]
  },
  {
    "id": "real-avid-smart-wrench-1911",
    "sku": "BMG-TL-001",
    "brand": "Real Avid",
    "name": "Real Avid Smart Wrench 1911 Barrel Bushing Wrench",
    "spec": "1911 Government & Officer models · Rubberized ergonomic outer ring & non-marring core · Recoil spring plug capture design",
    "fitment": "1911 Government & Officer Models",
    "description": "The Real Avid Smart Wrench 1911 makes disassembling and reassembling your 1911 faster and safer. Its ergonomic, rubberized ring grip fits both Government and Officer model barrel bushings while helping capture the spring-loaded recoil plug so it never launches across the room. Non-marring polymer inner core protects your pistol finish.",
    "bulletSpecs": [
      "Compatibility: 1911 Government & Officer models",
      "Material: Rubberized ergonomic outer ring & non-marring core",
      "Feature: Recoil spring plug capture design",
      "Packaging: Retail blister card"
    ],
    "family": "knives",
    "type": "Maintenance Tools",
    "cats": [
      "shooting",
      "gun-care-maintenance",
      "edc",
      "tools-accessories"
    ],
    "image": "/products/catalog/real-avid-smart-wrench-1911/real-avid-smart-wrench-1911_hero_white.jpg",
    "gallery": [
      "/products/catalog/real-avid-smart-wrench-1911/real-avid-smart-wrench-1911_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/real-avid-smart-wrench-1911/img_6992.jpg"
    ]
  },
  {
    "id": "pridefend-1911-bushing-wrench",
    "sku": "BMG-TL-002",
    "brand": "Pridefend",
    "name": "Pridefend 1911 Metal Barrel Bushing Wrench",
    "spec": "Pridefend · Matte black · Dual-ended (Government & Officer)",
    "fitment": "1911 Government & Officer Models",
    "description": "Slim, durable dual-ended bushing wrench engineered for 1911 pistol field stripping and maintenance. Fits both full-size Government and compact Officer barrel bushings cleanly without bulk, making it easy to stow inside a range bag or pistol case.",
    "bulletSpecs": [
      "Brand: Pridefend",
      "Finish: Matte black",
      "Design: Dual-ended (Government & Officer)",
      "Profile: Compact flat carry tool"
    ],
    "family": "knives",
    "type": "Maintenance Tools",
    "cats": [
      "shooting",
      "gun-care-maintenance",
      "edc",
      "tools-accessories"
    ],
    "image": "/products/catalog/pridefend-1911-bushing-wrench/pridefend-1911-bushing-wrench_hero_white.jpg",
    "gallery": [
      "/products/catalog/pridefend-1911-bushing-wrench/pridefend-1911-bushing-wrench_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/pridefend-1911-bushing-wrench/img_6994.jpg"
    ]
  },
  {
    "id": "mag-rabbit-1911-loader",
    "sku": "BMG-LDR-001",
    "brand": "Mag Rabbit",
    "name": "Mag Rabbit 1911 Magazine Speed Loader (9mm / .45 ACP)",
    "spec": "1911 9mm & .45 ACP magazines · Durable black polymer · USA molded marking",
    "fitment": "1911 Single-Stack Magazines (9mm & .45 ACP)",
    "description": "Load your 1911 magazines effortlessly and save your thumbs at the range with the Mag Rabbit 1911 speed loader. Precision-shaped for 9mm and .45 ACP 1911 magazines with wide finger wings for solid leverage and rapid reloading.",
    "bulletSpecs": [
      "Compatibility: 1911 9mm & .45 ACP magazines",
      "Material: Durable black polymer",
      "Origin: USA molded marking",
      "Design: Ergonomic wide-wing thumb pusher"
    ],
    "family": "shooting",
    "type": "Speed Loaders",
    "cats": [
      "shooting",
      "speed-loaders",
      "shooting-accessories",
      "pistol-accessories"
    ],
    "image": "/products/catalog/mag-rabbit-1911-loader/mag-rabbit-1911-loader_hero_white.jpg",
    "gallery": [
      "/products/catalog/mag-rabbit-1911-loader/mag-rabbit-1911-loader_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/mag-rabbit-1911-loader/img_6996.jpg",
      "/products/catalog/mag-rabbit-1911-loader/img_6997.jpg"
    ]
  },
  {
    "id": "big-man-gunz-puck-container",
    "sku": "BMG-MRC-001",
    "brand": "Big Man Guns",
    "name": "Big Man Guns Branded Knurled Puck / Parts Container",
    "spec": "Calibers: .45 · .32 · .315 · .380 · .30 · .22 · Big Man Guns",
    "fitment": "Ammo Box Available in all calibers",
    "description": "Signature Big Man Gunz branded matte black knurled round container featuring the full-color Big Man Gunz mascot emblem on the lid. Grippy machined/textured rim makes opening easy for storing small firearm parts, screws, pins, earplugs, or range essentials.",
    "bulletSpecs": [
      "Caliber Options: .45, .32, .315, .380, .30, .22",
      "Brand: Big Man Gunz Custom",
      "Color: Matte black with full-color top graphic",
      "Rim: Knurled textured grip",
      "Construction: Multi-piece threaded puck"
    ],
    "family": "ammo-box",
    "type": "Branded Storage & Merch",
    "cats": [
      "storage",
      "storage-accessories",
      "merchandise",
      "branded-merchandise"
    ],
    "image": "/products/catalog/big-man-gunz-puck-container/big-man-gunz-puck-container_hero_white.jpg",
    "gallery": [
      "/products/catalog/big-man-gunz-puck-container/big-man-gunz-puck-container_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "Confirm exact product type/function (e.g., gunsmithing parts puck, cleaning mat tin, or coaster/storage case) and material.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/big-man-gunz-puck-container/img_6998.jpg",
      "/products/catalog/big-man-gunz-puck-container/img_6999.jpg"
    ],
    "variants": [
      {
        "name": "Caliber",
        "options": [
          {
            "label": ".45"
          },
          {
            "label": ".32"
          },
          {
            "label": ".315"
          },
          {
            "label": ".380"
          },
          {
            "label": ".30"
          },
          {
            "label": ".22"
          }
        ]
      }
    ]
  },
  {
    "id": "snap-caps-315-bore-rifle",
    "sku": "BMG-SNP-315",
    "brand": "Kaiser Sports & Craft",
    "name": ".315 Bore Rifle Snap Caps — 5-Pack (Red)",
    "spec": ".315 Bore Rifle · 5 rounds · Red anodized / translucent red",
    "fitment": "removeable",
    "description": "Essential dry-fire training and firing-pin protection snap caps for .315 Bore rifles. Allows shooters to safely practice trigger control, cycling, and firearm functionality checks without live ammunition. Comes in a 5-round clear blister pack.",
    "bulletSpecs": [
      "Caliber: .315 Bore Rifle",
      "Pack Size: 5 rounds",
      "Color: Red anodized / translucent red",
      "Purpose: Dry firing, training & firing pin protection"
    ],
    "family": "snap-caps",
    "type": "Snap Caps",
    "cats": [
      "shooting",
      "shooting-accessories",
      "rifle-accessories"
    ],
    "image": "/products/catalog/snap-caps-315-bore-rifle/IMG_7001.HEIC_0ac8b395_2K.png",
    "gallery": [
      "/products/catalog/snap-caps-315-bore-rifle/IMG_7001.HEIC_0ac8b395_2K.png"
    ],
    "studioReady": true,
    "needsVerification": true,
    "verificationNote": "Confirm MRP/pricing and whether single-round photo IMG_7005/7006 belongs to .315 Bore.",
    "status": "draft",
    "sourceGallery": [
      "/products/catalog/snap-caps-315-bore-rifle/img_7001.jpg",
      "/products/catalog/snap-caps-315-bore-rifle/img_7002.jpg",
      "/products/catalog/snap-caps-315-bore-rifle/img_7003.jpg",
      "/products/catalog/snap-caps-315-bore-rifle/img_7004.jpg",
      "/products/catalog/snap-caps-315-bore-rifle/img_7005.jpg",
      "/products/catalog/snap-caps-315-bore-rifle/img_7006.jpg"
    ]
  },
  {
    "id": "snap-caps-12-bore-shotgun",
    "sku": "BMG-SNP-12B",
    "brand": "Kaiser / Generic",
    "name": "12 Bore Shotgun Snap Caps — 5-Pack (Red / Silver Base)",
    "spec": "12 Bore (verify) · 5 shells · Red body with silver base",
    "fitment": "12 Bore / 12 Gauge Shotguns",
    "description": "Durable shotgun snap caps built to absorb firing-pin impact during dry firing, unloading drills, and function checks. Features high-visibility red shells with machined silver bases, supplied in a 5-shell clear storage tray.",
    "bulletSpecs": [
      "Gauge: 12 Bore (verify)",
      "Pack Size: 5 shells",
      "Color: Red body with silver base",
      "Purpose: Firing-pin protection & dry-fire training"
    ],
    "family": "snap-caps",
    "type": "Snap Caps",
    "cats": [
      "shooting",
      "shooting-accessories",
      "rifle-accessories"
    ],
    "image": "/products/catalog/snap-caps-12-bore-shotgun/IMG_7007.HEIC_fbdb5087_2K.png",
    "gallery": [
      "/products/catalog/snap-caps-12-bore-shotgun/IMG_7007.HEIC_fbdb5087_2K.png"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "Verify exact shotgun gauge (12 Bore vs 20 Bore) before publishing.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/snap-caps-12-bore-shotgun/img_7007.jpg",
      "/products/catalog/snap-caps-12-bore-shotgun/img_7008.jpg",
      "/products/catalog/snap-caps-12-bore-shotgun/img_7009.jpg"
    ]
  },
  {
    "id": "snap-caps-spitzer-rifle",
    "sku": "BMG-SNP-RFL-A",
    "brand": "Kaiser / Generic",
    "name": "Rifle Snap Caps — Spitzer Tip, 5-Pack (Red)",
    "spec": "Verify exact stamp (.30-06 / .308 / .223 etc.) · 5 rounds · Red",
    "fitment": ".380 Snap Caps",
    "description": "Precision-formed red rifle snap caps for safe dry-fire practice, bolt-action cycling drills, and firing-pin protection without live ammunition. Please confirm exact caliber stamped on the base prior to publishing.",
    "bulletSpecs": [
      "Caliber: Verify exact stamp (.30-06 / .308 / .223 etc.)",
      "Pack Size: 5 rounds",
      "Color: Red",
      "Profile: Pointed spitzer bottleneck"
    ],
    "family": "snap-caps",
    "type": "Snap Caps",
    "cats": [
      "shooting",
      "shooting-accessories",
      "rifle-accessories"
    ],
    "image": "/products/catalog/snap-caps-spitzer-rifle/IMG_7010.HEIC_8501707b_2K.png",
    "gallery": [
      "/products/catalog/snap-caps-spitzer-rifle/IMG_7010.HEIC_8501707b_2K.png"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "VERIFY EXACT CALIBER (e.g., .30-06, .308 Win, .270, or .223 Rem) from physical pack before listing.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/snap-caps-spitzer-rifle/img_7010.jpg",
      "/products/catalog/snap-caps-spitzer-rifle/img_7011.jpg",
      "/products/catalog/snap-caps-spitzer-rifle/img_7012.jpg"
    ]
  },
  {
    "id": "snap-caps-pistol-red",
    "sku": "BMG-SNP-PST-A",
    "brand": "Kaiser / Generic",
    "name": "Pistol Snap Caps — All Red, 5-Pack",
    "spec": "Verify exact stamp (.32 / 9mm / .45 ACP etc.) · 5 rounds · Solid red",
    "fitment": "Pistol .45 ACP",
    "description": "All-red pistol snap caps designed for safe dry-fire training, malfunction clearing drills, and protecting the firing pin during storage. Supplied in a 5-round clear blister tray. Confirm exact caliber before publishing.",
    "bulletSpecs": [
      "Caliber: Verify exact stamp (.32 / 9mm / .45 ACP etc.)",
      "Pack Size: 5 rounds",
      "Color: Solid red",
      "Purpose: Dry firing & malfunction drills"
    ],
    "family": "snap-caps",
    "type": "Snap Caps",
    "cats": [
      "shooting",
      "shooting-accessories",
      "pistol-accessories"
    ],
    "image": "/products/catalog/snap-caps-pistol-red/IMG_7013.HEIC_e2ad130c_2K.png",
    "gallery": [
      "/products/catalog/snap-caps-pistol-red/IMG_7013.HEIC_e2ad130c_2K.png"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "VERIFY EXACT CALIBER (e.g., .32 ACP, 9mm, .380, or .45 ACP) from physical pack before listing.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/snap-caps-pistol-red/img_7013.jpg",
      "/products/catalog/snap-caps-pistol-red/img_7014.jpg",
      "/products/catalog/snap-caps-pistol-red/img_7015.jpg"
    ]
  },
  {
    "id": "snap-caps-pistol-brass-base",
    "sku": "BMG-SNP-PST-B",
    "brand": "Kaiser / Generic",
    "name": "Pistol Snap Caps — Brass Base / Red Tip, 5-Pack",
    "spec": "Verify exact stamp · 5 rounds · Brass base with red body",
    "fitment": "Pistol .32 ACP",
    "description": "Realistic weight and profile pistol snap caps featuring brass-colored rims/bases paired with high-visibility red dummy tips. Ideal for dry-fire practice, feeding checks, and protecting your firearm's firing pin.",
    "bulletSpecs": [
      "Caliber: Verify exact stamp",
      "Pack Size: 5 rounds",
      "Color: Brass base with red body",
      "Purpose: Dry firing & function checks"
    ],
    "family": "snap-caps",
    "type": "Snap Caps",
    "cats": [
      "shooting",
      "shooting-accessories",
      "pistol-accessories"
    ],
    "image": "/products/catalog/snap-caps-pistol-brass-base/IMG_7016.HEIC_ded36269_2K.png",
    "gallery": [
      "/products/catalog/snap-caps-pistol-brass-base/IMG_7016.HEIC_ded36269_2K.png"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "VERIFY EXACT CALIBER (e.g., 9mm / .32 ACP / .380 / .38 Special) from physical pack before listing.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/snap-caps-pistol-brass-base/img_7016.jpg",
      "/products/catalog/snap-caps-pistol-brass-base/img_7017.jpg"
    ]
  },
  {
    "id": "snap-caps-bottleneck-rifle-b",
    "sku": "BMG-SNP-RFL-B",
    "brand": "Kaiser / Generic",
    "name": "Rifle Snap Caps — Bottleneck Set B, 5-Pack (Red)",
    "spec": "Verify exact stamp · 5 rounds · Red",
    "fitment": ".315 Snap Caps",
    "description": "Durable red dummy training cartridges for bottleneck rifle calibers. Protects firing pins during dry-fire trigger practice and allows safe cycling checks. Please confirm exact caliber stamp before publishing.",
    "bulletSpecs": [
      "Caliber: Verify exact stamp",
      "Pack Size: 5 rounds",
      "Color: Red",
      "Profile: Bottleneck rifle"
    ],
    "family": "snap-caps",
    "type": "Snap Caps",
    "cats": [
      "shooting",
      "shooting-accessories",
      "rifle-accessories"
    ],
    "image": "/products/catalog/snap-caps-bottleneck-rifle-b/IMG_7020.HEIC_197ec305_2K.png",
    "gallery": [
      "/products/catalog/snap-caps-bottleneck-rifle-b/IMG_7020.HEIC_197ec305_2K.png"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "VERIFY EXACT CALIBER (differs in profile from IMG_7010; possibly .30-06, .315, or .375/.243) before listing.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/snap-caps-bottleneck-rifle-b/img_7020.jpg",
      "/products/catalog/snap-caps-bottleneck-rifle-b/img_7021.jpg"
    ]
  },
  {
    "id": "recover-cc3-1911-grip-rail",
    "sku": "BMG-GRP-001",
    "brand": "Recover Tactical",
    "name": "Recover Tactical CC3 Grip & Rail System for 1911",
    "spec": "Recover Tactical (US Pat. No. 9777983B2) · CC3 Series (CC3H / CC3P / CC3C) · MIL-STD-1913 Picatinny",
    "fitment": "Full-Size / Commander 1911 (without existing rail)",
    "description": "Upgrade any standard 1911 with a rock-solid Picatinny rail in under 3 minutes — no gunsmithing or permanent modifications required. The Recover Tactical CC3 Grip & Rail System wraps cleanly around your frame, replacing existing grip panels with high-grade glass-reinforced polymer and includes all mounting hardware and hex wrench.",
    "bulletSpecs": [
      "Brand: Recover Tactical (US Pat. No. 9777983B2)",
      "Model: CC3 Series (CC3H / CC3P / CC3C)",
      "Rail: MIL-STD-1913 Picatinny",
      "Material: Glass-reinforced polymer",
      "Includes: Left & right halves, hardware & hex key"
    ],
    "family": "shooting",
    "type": "Grips & Rails",
    "cats": [
      "shooting",
      "shooting-accessories",
      "pistol-accessories",
      "pistol-grips"
    ],
    "image": "/products/catalog/recover-cc3-1911-grip-rail/IMG_7093.HEIC_3de7da3e_2K.png",
    "gallery": [
      "/products/catalog/recover-cc3-1911-grip-rail/IMG_7093.HEIC_3de7da3e_2K.png",
      "/products/catalog/recover-cc3-1911-grip-rail/recover-cc3-1911-grip-rail_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "Confirm exact variant inside box: CC3H (Full-Size w/ Hammer), CC3P, or CC3C (Compact).",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/recover-cc3-1911-grip-rail/img_7091.jpg",
      "/products/catalog/recover-cc3-1911-grip-rail/img_7092.jpg",
      "/products/catalog/recover-cc3-1911-grip-rail/img_7093.jpg",
      "/products/catalog/recover-cc3-1911-grip-rail/img_7094.jpg",
      "/products/catalog/recover-cc3-1911-grip-rail/img_7095.jpg"
    ]
  },
  {
    "id": "polecraft-kydex-iwb-holster-compact",
    "sku": "BMG-HLS-001",
    "brand": "Pole.Craft",
    "name": "Pole.Craft IWB Kydex Holster — Black (Right Hand)",
    "spec": "Pole.Craft · Inside the Waistband (IWB) · Right Hand",
    "fitment": "Verify Handgun Model (Right Hand, IWB)",
    "description": "Precision-molded Pole.Craft Kydex IWB holster built for comfortable, reliable concealed carry. Features adjustable retention screws, a full-length sweat guard, smooth rounded edges, and a heavy-duty polymer belt clip for secure everyday carry.",
    "bulletSpecs": [
      "Brand: Pole.Craft",
      "Carry Style: Inside the Waistband (IWB)",
      "Draw Hand: Right Hand",
      "Material: Matte Black Kydex",
      "Retention: Screw-adjustable"
    ],
    "family": "shooting",
    "type": "Holsters",
    "cats": [
      "shooting",
      "shooting-accessories",
      "pistol-accessories"
    ],
    "image": "/products/catalog/polecraft-kydex-iwb-holster-compact/polecraft-kydex-iwb-holster-compact_hero_white.jpg",
    "gallery": [
      "/products/catalog/polecraft-kydex-iwb-holster-compact/polecraft-kydex-iwb-holster-compact_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "CONFIRM EXACT FIREARM FITMENT (check molded shape/bag — no barcode label photographed for this unit).",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/polecraft-kydex-iwb-holster-compact/img_7096.jpg",
      "/products/catalog/polecraft-kydex-iwb-holster-compact/img_7097.jpg",
      "/products/catalog/polecraft-kydex-iwb-holster-compact/img_7098.jpg"
    ]
  },
  {
    "id": "polecraft-beretta-92a1-iwb-holster",
    "sku": "BMG-HLS-002",
    "brand": "Pole.Craft",
    "name": "Pole.Craft Beretta 92 A1 IWB Kydex Holster (Black, Right Hand)",
    "spec": "Pole.Craft · Beretta 92 A1 · Right Hand",
    "fitment": "Beretta 92 A1 (Right Hand, IWB)",
    "description": "Engineered specifically for the Beretta 92 A1, this Pole.Craft IWB Kydex holster offers a crisp audible click, adjustable retention pressure, protective sweat guard, and a reinforced belt clip stamped with the Pole.Craft emblem. Label SKU: Beretta 92 A1-IBR-3 (X003PYEL59).",
    "bulletSpecs": [
      "Brand: Pole.Craft",
      "Fitment: Beretta 92 A1",
      "Draw Hand: Right Hand",
      "Carry Style: IWB (Inside the Waistband)",
      "Material: Matte Black Kydex",
      "Label Code: X003PYEL59 / Beretta 92 A1-IBR-3"
    ],
    "family": "shooting",
    "type": "Holsters",
    "cats": [
      "shooting",
      "shooting-accessories",
      "pistol-accessories"
    ],
    "image": "/products/catalog/polecraft-beretta-92a1-iwb-holster/polecraft-beretta-92a1-iwb-holster_hero_white.jpg",
    "gallery": [
      "/products/catalog/polecraft-beretta-92a1-iwb-holster/polecraft-beretta-92a1-iwb-holster_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "Verified from label IMG_7104: X003PYEL59 / Beretta 92 A1-IBR-3.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/polecraft-beretta-92a1-iwb-holster/img_7100.jpg",
      "/products/catalog/polecraft-beretta-92a1-iwb-holster/img_7101.jpg",
      "/products/catalog/polecraft-beretta-92a1-iwb-holster/img_7102.jpg",
      "/products/catalog/polecraft-beretta-92a1-iwb-holster/img_7103.jpg",
      "/products/catalog/polecraft-beretta-92a1-iwb-holster/img_7104.jpg"
    ]
  },
  {
    "id": "double-leather-mag-pouch-brown",
    "sku": "BMG-MAG-001",
    "brand": "Generic / Leather Craft",
    "name": "Double Leather Magazine Pouch — Brown (Dual Belt Clips)",
    "spec": "2 Pistol Magazines · Molded Brown Leather with Contrast Stitching · Dual metal belt clips",
    "fitment": "2x Pistol Magazines (Verify Single/Double Stack)",
    "description": "Rugged dark brown stitched leather double magazine pouch designed for everyday or range carry. Molded dual pockets keep two spare pistol magazines secure and accessible, anchored by twin matte black steel spring belt clips on the reverse.",
    "bulletSpecs": [
      "Capacity: 2 Pistol Magazines",
      "Material: Molded Brown Leather with Contrast Stitching",
      "Attachment: Dual metal belt clips",
      "Orientation: Vertical open-top carry"
    ],
    "family": "shooting",
    "type": "Magazine Pouches",
    "cats": [
      "shooting",
      "shooting-accessories",
      "pistol-accessories",
      "pistol-magazines",
      "edc",
      "belts-pouches"
    ],
    "image": "/products/catalog/double-leather-mag-pouch-brown/double-leather-mag-pouch-brown_hero_white.jpg",
    "gallery": [
      "/products/catalog/double-leather-mag-pouch-brown/double-leather-mag-pouch-brown_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "Confirm compatible magazine type (single-stack 1911 / .32 vs double-stack 9mm).",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/double-leather-mag-pouch-brown/img_7105.jpg",
      "/products/catalog/double-leather-mag-pouch-brown/img_7106.jpg"
    ]
  },
  {
    "id": "universal-kydex-mag-pouch",
    "sku": "BMG-MAG-002",
    "brand": "Generic / Tactical",
    "name": "Universal Single Kydex Magazine Pouch (Adjustable)",
    "spec": "1 Pistol Magazine · Matte Black Kydex / Polymer · Adjustable side tension screws",
    "fitment": "Universal Single/Double-Stack Pistol Magazine",
    "description": "Low-profile single magazine carrier molded from durable matte black Kydex/polymer with side tension-adjustment screws to dial in retention for your preferred pistol magazine. Ships complete with a sturdy belt clip and hex adjustment wrench.",
    "bulletSpecs": [
      "Capacity: 1 Pistol Magazine",
      "Material: Matte Black Kydex / Polymer",
      "Retention: Adjustable side tension screws",
      "Includes: Hex adjustment Allen key"
    ],
    "family": "shooting",
    "type": "Magazine Pouches",
    "cats": [
      "shooting",
      "shooting-accessories",
      "pistol-accessories",
      "pistol-magazines",
      "edc",
      "belts-pouches"
    ],
    "image": "/products/catalog/universal-kydex-mag-pouch/universal-kydex-mag-pouch_hero_white.jpg",
    "gallery": [
      "/products/catalog/universal-kydex-mag-pouch/universal-kydex-mag-pouch_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": true,
    "verificationNote": "Confirm compatible magazine size (single vs double-stack 9mm/.40/.45).",
    "status": "draft",
    "sourceGallery": [
      "/products/catalog/universal-kydex-mag-pouch/img_7107.jpg",
      "/products/catalog/universal-kydex-mag-pouch/img_7108.jpg",
      "/products/catalog/universal-kydex-mag-pouch/img_7109.jpg",
      "/products/catalog/universal-kydex-mag-pouch/img_7110.jpg",
      "/products/catalog/universal-kydex-mag-pouch/img_7111.jpg"
    ]
  },
  {
    "id": "darkfang-1911-g10-laser-grips",
    "sku": "BMG-LSR-001",
    "brand": "Darkfang",
    "name": "Darkfang 1911 G10 Green Laser Grips (Gray/Black)",
    "spec": "Darkfang · Green (515–545nm, <5mW) · Textured Gray/Black G10",
    "fitment": "Full-Size 1911 Pistols",
    "description": "Combine aggressive, slip-resistant G10 grip texture with instant target acquisition. The Darkfang 1911 Green Laser Grip system mounts cleanly using the included screws and hex wrench, putting a crisp green laser emitter directly along the right grip frame without adding front-rail bulk.",
    "bulletSpecs": [
      "Brand: Darkfang",
      "Laser Color: Green (515–545nm, <5mW)",
      "Grip Material: Textured Gray/Black G10",
      "Fitment: Full-size 1911 frames",
      "Includes: Grip pair, mounting screws & hex wrench"
    ],
    "family": "shooting",
    "type": "Laser Sights & Grips",
    "cats": [
      "shooting",
      "shooting-accessories",
      "sights",
      "pistol-accessories",
      "pistol-grips"
    ],
    "image": "/products/catalog/darkfang-1911-g10-laser-grips/darkfang-1911-g10-laser-grips_hero_white.jpg",
    "gallery": [
      "/products/catalog/darkfang-1911-g10-laser-grips/darkfang-1911-g10-laser-grips_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "Verified from label IMG_7115: Darkfang logo, Class IIIa laser (515-545nm Green).",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/darkfang-1911-g10-laser-grips/img_7116.jpg",
      "/products/catalog/darkfang-1911-g10-laser-grips/img_7115.jpg",
      "/products/catalog/darkfang-1911-g10-laser-grips/img_7113.jpg",
      "/products/catalog/darkfang-1911-g10-laser-grips/img_7117.jpg"
    ]
  },
  {
    "id": "smith-wesson-extreme-ops-knife",
    "sku": "BMG-KNF-001",
    "brand": "Smith & Wesson",
    "name": "Smith & Wesson Extreme Ops Folding Knife (Black Serrated)",
    "spec": "Smith & Wesson · Extreme Ops · Clip point, partially serrated",
    "fitment": "Everyday Carry / Tactical",
    "description": "Compact, dependable everyday-carry folding knife from Smith & Wesson Extreme Ops. Features a black-coated partially serrated clip-point blade, dual thumb studs for quick deployment, sculpted lightweight black handle with grip cutouts, and pocket clip. Includes original retail box.",
    "bulletSpecs": [
      "Brand: Smith & Wesson",
      "Series: Extreme Ops",
      "Blade Style: Clip point, partially serrated",
      "Finish: Black oxide / tactical black",
      "Packaging: Original retail box"
    ],
    "family": "knives",
    "type": "Tactical Knives",
    "cats": [
      "edc",
      "knives"
    ],
    "image": "/products/catalog/smith-wesson-extreme-ops-knife/smith-wesson-extreme-ops-knife_hero_white.jpg",
    "gallery": [
      "/products/catalog/smith-wesson-extreme-ops-knife/smith-wesson-extreme-ops-knife_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "Verified from box IMG_7120: Extreme Ops Clip Point Serrated.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/smith-wesson-extreme-ops-knife/img_7119.jpg",
      "/products/catalog/smith-wesson-extreme-ops-knife/img_7118.jpg",
      "/products/catalog/smith-wesson-extreme-ops-knife/img_7120.jpg"
    ]
  },
  {
    "id": "votatu-g2l-g-light-laser",
    "sku": "BMG-LSR-002",
    "brand": "Votatu",
    "name": "Votatu G2L-G Pistol Tactical Light & Green Laser Combo",
    "spec": "Votatu · G2L-G (Green Laser + LED Light) · Picatinny / Tactical Rail",
    "fitment": "Standard Picatinny / Weaver Pistol Rails",
    "description": "The Votatu G2L-G packs a bright LED weapon light and crisp green aiming laser into a low-profile rail-mounted housing. Features windage and elevation adjustments (marked L/R), ambidextrous rear activation switches, and sleek anodized black construction. Ships in original Votatu box.",
    "bulletSpecs": [
      "Brand: Votatu",
      "Model: G2L-G (Green Laser + LED Light)",
      "Mount: Picatinny / Tactical Rail",
      "Adjustments: Windage & Elevation",
      "Switches: Ambidextrous rear paddle switches"
    ],
    "family": "shooting",
    "type": "Weapon Lights & Lasers",
    "cats": [
      "shooting",
      "shooting-accessories",
      "sights",
      "pistol-accessories",
      "edc",
      "flashlights",
      "tactical-flashlights"
    ],
    "image": "/products/catalog/votatu-g2l-g-light-laser/IMG_7128.HEIC_3d3b1167_2K.png",
    "gallery": [
      "/products/catalog/votatu-g2l-g-light-laser/IMG_7128.HEIC_3d3b1167_2K.png",
      "/products/catalog/votatu-g2l-g-light-laser/votatu-g2l-g-light-laser_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "Verified from unit & box: Votatu G2L-G, Serial V08111/26AP30, Green Laser sticker.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/votatu-g2l-g-light-laser/img_7127.jpg",
      "/products/catalog/votatu-g2l-g-light-laser/img_7128.jpg",
      "/products/catalog/votatu-g2l-g-light-laser/img_7124.jpg",
      "/products/catalog/votatu-g2l-g-light-laser/img_7122.jpg",
      "/products/catalog/votatu-g2l-g-light-laser/img_7125.jpg",
      "/products/catalog/votatu-g2l-g-light-laser/img_7126.jpg",
      "/products/catalog/votatu-g2l-g-light-laser/img_7121.jpg"
    ]
  },
  {
    "id": "pearce-grip-1911-finger-groove",
    "sku": "BMG-GRP-002",
    "brand": "Pearce Grip",
    "name": "Pearce Grip PG-1911-1 Rubber Finger-Groove Insert",
    "spec": "Pearce Grip Inc. · PG-1911-1 · Colt 1911 & equivalent full-size frames",
    "fitment": "Colt 1911 & Equivalents",
    "description": "Enhance control and ergonomics on your classic 1911 without replacing your favorite wood or G10 side grips. The Pearce Grip PG-1911-1 adds cushioned, contoured finger grooves along the front strap while maintaining a thin side profile.",
    "bulletSpecs": [
      "Brand: Pearce Grip Inc.",
      "Model: PG-1911-1",
      "Fitment: Colt 1911 & equivalent full-size frames",
      "Material: Soft textured black rubber"
    ],
    "family": "shooting",
    "type": "Grips & Rails",
    "cats": [
      "shooting",
      "shooting-accessories",
      "pistol-accessories",
      "pistol-grips"
    ],
    "image": "/products/catalog/pearce-grip-1911-finger-groove/pearce-grip-1911-finger-groove_hero_white.jpg",
    "gallery": [
      "/products/catalog/pearce-grip-1911-finger-groove/pearce-grip-1911-finger-groove_hero_white.jpg"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "Verified from embossed marking: PEARCE GRIP INC. / MODEL PG-1911-1 / FITS COLT 1911 AND EQUIVALENTS.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/pearce-grip-1911-finger-groove/img_7129.jpg"
    ]
  },
  {
    "id": "tactical-folding-plate-adapter",
    "sku": "BMG-MNT-001",
    "brand": "Verify Brand",
    "name": "Black Tactical Folding Plate / Holster Adapter",
    "spec": "Matte Black · Hinged folding plate with locking pins · Confirm brand & exact usage",
    "fitment": "Universal / Verify Model",
    "description": "Black matte tactical folding plate/adapter with hinged spring bar and side pins. Please confirm exact product title, brand, and compatible firearm/holster system prior to publishing.",
    "bulletSpecs": [
      "Color: Matte Black",
      "Design: Hinged folding plate with locking pins",
      "Status: Confirm brand & exact usage"
    ],
    "family": "shooting",
    "type": "Mounts & Adapters",
    "cats": [
      "shooting",
      "shooting-accessories",
      "pistol-accessories"
    ],
    "image": "/products/catalog/tactical-folding-plate-adapter/IMG_7131.HEIC_09e62703_2K.png",
    "gallery": [
      "/products/catalog/tactical-folding-plate-adapter/IMG_7131.HEIC_09e62703_2K.png"
    ],
    "studioReady": true,
    "needsVerification": true,
    "verificationNote": "CONFIRM EXACT PRODUCT NAME & FUNCTION (looks like a folding display stand, paddle, or adjustable mount adapter).",
    "status": "draft",
    "sourceGallery": [
      "/products/catalog/tactical-folding-plate-adapter/img_7131.jpg",
      "/products/catalog/tactical-folding-plate-adapter/img_7132.jpg"
    ]
  },
  {
    "id": "hilljak-quickie-loader",
    "sku": "BMG-LDR-002",
    "brand": "Hilljak",
    "name": "Hilljak Quickie Loader Universal Magazine Speed Loader",
    "spec": "Hilljak · Matte Black · Ribbed side grips & lanyard hole",
    "fitment": "Pistol Magazines (Verify Model)",
    "description": "Made in the USA by Hilljak, the Quickie Loader features textured ribbed grip wings and a compact U-frame design with lanyard slot so you can load magazines smoothly and comfortably at the range.",
    "bulletSpecs": [
      "Brand: Hilljak",
      "Color: Matte Black",
      "Features: Ribbed side grips & lanyard hole",
      "Design: Compact U-channel thumb loader"
    ],
    "family": "shooting",
    "type": "Speed Loaders",
    "cats": [
      "shooting",
      "speed-loaders",
      "shooting-accessories",
      "pistol-accessories"
    ],
    "image": "/products/catalog/hilljak-quickie-loader/IMG_7134.HEIC_b35bf195_2K.png",
    "gallery": [
      "/products/catalog/hilljak-quickie-loader/IMG_7134.HEIC_b35bf195_2K.png"
    ],
    "studioReady": true,
    "needsVerification": true,
    "verificationNote": "Confirm exact Hilljak model/caliber size (e.g., QL9 / QL1911 / QL22).",
    "status": "draft",
    "sourceGallery": [
      "/products/catalog/hilljak-quickie-loader/img_7134.jpg",
      "/products/catalog/hilljak-quickie-loader/img_7133.jpg",
      "/products/catalog/hilljak-quickie-loader/img_7136.jpg"
    ]
  },
  {
    "id": "warriorland-1911-iwb-holster",
    "sku": "BMG-HLS-003",
    "brand": "Warriorland Tactical",
    "name": "Warriorland Tactical Colt 1911 IWB Kydex Holster (Right Hand)",
    "spec": "Warriorland Tactical · Colt 1911 · Right Hand",
    "fitment": "Colt 1911 (Right Hand, IWB)",
    "description": "Warriorland Tactical inside-the-waistband Kydex holster molded specifically for the Colt 1911. Offers adjustable cant and retention screws, protective full-length sweat guard, precision trigger coverage, and a signature Spartan-emblem belt clip. Ships in original Warriorland zip pouch (SKU: X0030Z2MW7).",
    "bulletSpecs": [
      "Brand: Warriorland Tactical",
      "Fitment: Colt 1911",
      "Draw Hand: Right Hand",
      "Carry Style: IWB (Inside the Waistband)",
      "Adjustability: Cant & Retention",
      "Label Code: X0030Z2MW7"
    ],
    "family": "shooting",
    "type": "Holsters",
    "cats": [
      "shooting",
      "shooting-accessories",
      "pistol-accessories"
    ],
    "image": "/products/catalog/warriorland-1911-iwb-holster/IMG_7138.HEIC_a0968679_2K.png",
    "gallery": [
      "/products/catalog/warriorland-1911-iwb-holster/IMG_7138.HEIC_a0968679_2K.png"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "Verified from packaging label IMG_7141: X0030Z2MW7 / Colt 1911 Holster, IWB, Right Hand.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/warriorland-1911-iwb-holster/img_7138.jpg",
      "/products/catalog/warriorland-1911-iwb-holster/img_7139.jpg",
      "/products/catalog/warriorland-1911-iwb-holster/img_7141.jpg"
    ]
  },
  {
    "id": "rapid-loaders-rl1911",
    "sku": "BMG-LDR-003",
    "brand": "Rapid Loaders",
    "name": "Rapid Loaders RL1911 Magazine Speed Loader",
    "spec": "Rapid Loaders (RapidLoaders.com) · RL1911 · Matte Black",
    "fitment": "1911 Single-Stack Magazines",
    "description": "Simple, pocket-sized RL1911 magazine speed loader from RapidLoaders.com engineered to drop smoothly over 1911 magazines and depress cartridges without straining your thumbs.",
    "bulletSpecs": [
      "Brand: Rapid Loaders (RapidLoaders.com)",
      "Model: RL1911",
      "Color: Matte Black",
      "Fitment: 1911 magazines"
    ],
    "family": "shooting",
    "type": "Speed Loaders",
    "cats": [
      "shooting",
      "speed-loaders",
      "shooting-accessories",
      "pistol-accessories"
    ],
    "image": "/products/catalog/rapid-loaders-rl1911/img_7143.jpg",
    "gallery": [],
    "studioReady": false,
    "needsVerification": false,
    "verificationNote": "Verified from embossed text: RL1911 / RAPIDLOADERS.COM.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/rapid-loaders-rl1911/img_7143.jpg"
    ]
  },
  {
    "id": "stinger-mk2-magnetic-gun-mount",
    "sku": "BMG-MNT-002",
    "brand": "Stinger Tools",
    "name": "Stinger Tools MK II Magnetic Gun Mount",
    "spec": "Stinger Tools (U.S. Business Est. 2016) · MK II · Screw-in with metal backing plate",
    "fitment": "Handguns & Steel Firearms (Safe / Vehicle / Desk)",
    "description": "Securely stage your firearm inside a vehicle, bedside, desk, or gun safe with the Stinger Tools MK II Magnetic Gun Mount. Features an integrated lower trigger-guard housing for safe staging, protective soft-touch rubber coating to prevent scratches, and a heavy-duty metal backing plate.",
    "bulletSpecs": [
      "Brand: Stinger Tools (U.S. Business Est. 2016)",
      "Model: MK II",
      "Mounting: Screw-in with metal backing plate",
      "Coating: Protective matte black rubberized finish",
      "Feature: Built-in trigger guard cover"
    ],
    "family": "cases",
    "type": "Mounts & Storage",
    "cats": [
      "storage",
      "gun-storage",
      "storage-accessories",
      "shooting",
      "shooting-accessories"
    ],
    "image": "/products/catalog/stinger-mk2-magnetic-gun-mount/IMG_7148.HEIC_62c2bc5d_2K.png",
    "gallery": [
      "/products/catalog/stinger-mk2-magnetic-gun-mount/IMG_7148.HEIC_62c2bc5d_2K.png"
    ],
    "studioReady": true,
    "needsVerification": false,
    "verificationNote": "Verified from unit: STINGER MKII / www.TheStingerTools.com.",
    "status": "ready",
    "sourceGallery": [
      "/products/catalog/stinger-mk2-magnetic-gun-mount/img_7148.jpg",
      "/products/catalog/stinger-mk2-magnetic-gun-mount/img_7147.jpg"
    ]
  },
  {
    "id": "tactical-cobra-belt-coyote",
    "sku": "BMG-BLT-001",
    "brand": "Generic / Tactical",
    "name": "Tactical Quick-Release Webbing Belt — Coyote Tan",
    "spec": "Colors: Coyote Tan · Black · Green · Quick-release tactical buckle",
    "fitment": "Adjustable Tactical / Range & EDC Belt",
    "description": "Stiff, load-bearing coyote tan nylon webbing belt built to support holsters, magazine pouches, and range gear without sagging. Equipped with a rapid-release black Cobra-style dual-tab metal buckle for fast on/off security.",
    "bulletSpecs": [
      "Color Options: Coyote Tan, Black, Green",
      "Material: Heavy-duty stiffened nylon webbing",
      "Buckle: Quick-release metal tactical buckle",
      "Use: Holster carry, range & everyday duty"
    ],
    "family": "shooting",
    "type": "Belts & Gear",
    "cats": [
      "edc",
      "belts-pouches"
    ],
    "image": "/products/catalog/tactical-cobra-belt-coyote/IMG_7149.HEIC_0c9042e5_2K.png",
    "gallery": [
      "/products/catalog/tactical-cobra-belt-coyote/IMG_7149.HEIC_0c9042e5_2K.png"
    ],
    "studioReady": true,
    "needsVerification": true,
    "verificationNote": "Confirm belt width (1.5\" vs 1.75\") and waist sizing/length options.",
    "status": "draft",
    "sourceGallery": [
      "/products/catalog/tactical-cobra-belt-coyote/img_7149.jpg"
    ],
    "variants": [
      {
        "name": "Color",
        "options": [
          {
            "label": "Coyote Tan",
            "swatch": "#b5956b"
          },
          {
            "label": "Black",
            "swatch": "#1a1a1c"
          },
          {
            "label": "Green",
            "swatch": "#4a5d3f"
          }
        ]
      }
    ]
  },
  {
    "id": "highwild-shooting-rest-bag-front",
    "sku": "BMG-RST-001",
    "brand": "Highwild",
    "name": "Highwild Front Shooting Rest Bag — Coyote Brown",
    "spec": "Highwild · Coyote Brown · Front shooting rest / benchrest bag",
    "fitment": "Rifles & Benchrest Shooting",
    "description": "Stabilize your rifle for tighter groups at the range or in the field with the Highwild Front Shooting Rest Bag. Crafted from tough coyote-brown fabric with reinforced stitching, side webbing handle/strap, and signature antler emblem.",
    "bulletSpecs": [
      "Brand: Highwild",
      "Color: Coyote Brown",
      "Type: Front shooting rest / benchrest bag",
      "Material: Abrasion-resistant nylon/polyester canvas"
    ],
    "family": "cases",
    "type": "Shooting Rests & Bags",
    "cats": [
      "storage",
      "bags-cases",
      "shooting",
      "shooting-accessories",
      "rifle-accessories",
      "shooting-sticks"
    ],
    "image": "/products/catalog/highwild-shooting-rest-bag-front/IMG_7150.HEIC_db7ce673_2K.png",
    "gallery": [
      "/products/catalog/highwild-shooting-rest-bag-front/IMG_7150.HEIC_db7ce673_2K.png"
    ],
    "studioReady": true,
    "needsVerification": true,
    "verificationNote": "Confirm whether sold unfilled/filled and whether bundled as a 2-piece set with IMG_7152/7153 rear bag.",
    "status": "draft",
    "sourceGallery": [
      "/products/catalog/highwild-shooting-rest-bag-front/img_7150.jpg"
    ]
  },
  {
    "id": "highwild-shooting-rest-bag-rear",
    "sku": "BMG-RST-002",
    "brand": "Highwild",
    "name": "Highwild Rear Shooting Rest / Clip-On Support Bag — Coyote Brown",
    "spec": "Highwild · Coyote Brown · Rear squeeze / support bag",
    "fitment": "Rifles & Benchrest Shooting",
    "description": "Compact Highwild rear support shooting bag designed to cradle the buttstock for fine elevation control. Equipped with a Velcro retaining band and top quick-clip hook so you can attach it straight to a range bag or shooting pack.",
    "bulletSpecs": [
      "Brand: Highwild",
      "Color: Coyote Brown",
      "Type: Rear squeeze / support bag",
      "Attachment: Hook-and-loop flap & top carabiner clip"
    ],
    "family": "cases",
    "type": "Shooting Rests & Bags",
    "cats": [
      "storage",
      "bags-cases",
      "shooting",
      "shooting-accessories",
      "rifle-accessories",
      "shooting-sticks"
    ],
    "image": "/products/catalog/highwild-shooting-rest-bag-rear/img_7152.jpg",
    "gallery": [],
    "studioReady": false,
    "needsVerification": true,
    "verificationNote": "Confirm whether sold separately or bundled as a 2-piece set with IMG_7150 front bag.",
    "status": "draft",
    "sourceGallery": [
      "/products/catalog/highwild-shooting-rest-bag-rear/img_7152.jpg",
      "/products/catalog/highwild-shooting-rest-bag-rear/img_7153.jpg"
    ]
  }
];

/**
 * Public storefront catalog — ONLY products with clean studio white-BG photos.
 * Raw countertop photos are kept in `sourceGallery` for admin reference only.
 */
export const PRODUCTS: Product[] = ALL_PRODUCTS.filter((p) => p.studioReady);

export const byId = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id);

export const inFamily = (family: ProductFamily): Product[] =>
  PRODUCTS.filter((p) => p.family === family);
