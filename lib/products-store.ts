"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ALL_PRODUCTS, type Product } from "./products";

/**
 * Browser-local overlay store for /admin/inventory — follows the exact same
 * pattern as lib/blog-store.ts and lib/home-store.ts so the admin panel works
 * immediately without waiting for Supabase credentials.
 *
 *   bmg:products:created  products added in the admin
 *   bmg:products:edited   shipped products replaced by admin edits (keyed by id)
 *   bmg:products:hidden   ids of shipped products hidden from the list
 *
 * Export "products.ts" from /admin/inventory to commit edits permanently to
 * the live site (or swap this store for Supabase once .env.local is wired).
 */

const CREATED = "bmg:products:created:v1";
const EDITED = "bmg:products:edited:v1";
const HIDDEN = "bmg:products:hidden:v1";
const EVENT = "bmg:products-change";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return (JSON.parse(raw) ?? fallback) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error(
      "Could not save — browser storage is full. Try removing large uploaded images or export products.ts."
    );
  }
  window.dispatchEvent(new Event(EVENT));
}

export function isShippedProduct(id: string): boolean {
  return ALL_PRODUCTS.some((p) => p.id === id);
}

export function isHiddenProduct(id: string): boolean {
  return read<string[]>(HIDDEN, []).includes(id);
}

export function isEditedProduct(id: string): boolean {
  const edited = read<Record<string, Product>>(EDITED, {});
  return Boolean(edited[id]);
}

export function hasProductEdits(): boolean {
  const created = read<Product[]>(CREATED, []);
  const edited = read<Record<string, Product>>(EDITED, {});
  const hidden = read<string[]>(HIDDEN, []);
  return created.length > 0 || Object.keys(edited).length > 0 || hidden.length > 0;
}

export function readProducts(includeHidden = false): Product[] {
  const created = read<Product[]>(CREATED, []);
  const edited = read<Record<string, Product>>(EDITED, {});
  const hidden = new Set(read<string[]>(HIDDEN, []));

  const built = ALL_PRODUCTS.filter((p) => includeHidden || !hidden.has(p.id)).map(
    (p) => edited[p.id] ?? p
  );

  const all = [...created, ...built];
  const seen = new Set<string>();
  return all.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}

export function saveProduct(product: Product): void {
  const clean: Product = {
    ...product,
    id: product.id.trim(),
    name: product.name.trim(),
    brand: product.brand.trim() || "Big Man Guns",
    spec: product.spec.trim(),
    type: product.type.trim() || "Accessories",
    cats: product.cats.length ? product.cats : ["shooting"],
    gallery: product.gallery?.length ? product.gallery : [product.image],
  };

  if (isShippedProduct(clean.id)) {
    const edited = read<Record<string, Product>>(EDITED, {});
    edited[clean.id] = clean;
    write(EDITED, edited);
    return;
  }

  const created = read<Product[]>(CREATED, []);
  const idx = created.findIndex((p) => p.id === clean.id);
  if (idx === -1) created.unshift(clean);
  else created[idx] = clean;
  write(CREATED, created);
}

export function deleteProduct(id: string): void {
  const created = read<Product[]>(CREATED, []);
  const next = created.filter((p) => p.id !== id);
  if (next.length !== created.length) {
    write(CREATED, next);
    return;
  }

  const hidden = new Set(read<string[]>(HIDDEN, []));
  hidden.add(id);
  write(HIDDEN, [...hidden]);
}

export function restoreProduct(id: string): void {
  const hidden = new Set(read<string[]>(HIDDEN, []));
  hidden.delete(id);
  write(HIDDEN, [...hidden]);
}

export function revertProductEdit(id: string): void {
  const edited = read<Record<string, Product>>(EDITED, {});
  delete edited[id];
  write(EDITED, edited);
}

export function resetAllProductEdits(): void {
  write(CREATED, []);
  write(EDITED, {});
  write(HIDDEN, []);
}

export function slugifyProductId(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 54) || `product-${Date.now()}`
  );
}

function subscribe(cb: () => void): () => void {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useProducts(includeHidden = false): Product[] {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => JSON.stringify(readProducts(includeHidden)),
    () => JSON.stringify(ALL_PRODUCTS)
  );
  return useMemo(() => JSON.parse(snapshot) as Product[], [snapshot]);
}

export function useProductsReady(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}

export function exportProductsJson(list: Product[]): string {
  return JSON.stringify(list, null, 2);
}

function csvCell(v: unknown): string {
  const s = String(v ?? "");
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function exportProductsCsv(list: Product[]): string {
  const headers = [
    "ID",
    "SKU",
    "Name",
    "Brand",
    "Family",
    "Sub-Type",
    "Categories",
    "Price",
    "Fitment",
    "Spec Line",
    "Description",
    "Bullet Specs",
    "Studio Ready",
    "Needs Verification",
    "Verification Note",
    "Status",
    "Primary Image",
    "Gallery Images",
  ];
  const rows = list.map((p) =>
    [
      p.id,
      p.sku ?? "",
      p.name,
      p.brand,
      p.family,
      p.type,
      p.cats.join(", "),
      p.price ?? "",
      p.fitment ?? "",
      p.spec,
      p.description ?? "",
      (p.bulletSpecs ?? []).join(" | "),
      p.studioReady ? "Yes" : "No",
      p.needsVerification ? "Yes" : "No",
      p.verificationNote ?? "",
      p.status ?? "draft",
      p.image,
      (p.gallery ?? []).join(" | "),
    ]
      .map(csvCell)
      .join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}

export function exportProductsTs(list: Product[]): string {
  return `export type ProductFamily =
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
  spec: string;
  fitment?: string;
  price?: string;
  description?: string;
  bulletSpecs?: string[];
  variants?: ProductVariantGroup[];
  family: ProductFamily;
  type: string;
  cats: string[];
  image: string;
  gallery?: string[];
  sourceGallery?: string[];
  studioReady?: boolean;
  needsVerification?: boolean;
  verificationNote?: string;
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

export const STOCKED_FAMILIES: ProductFamily[] = [
  "shooting",
  "snap-caps",
  "cases",
  "knives",
  "ammo-box",
];

export const inr = (n: number): string => {
  const s = String(n);
  if (s.length <= 3) return \`₹\${s}\`;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\\B(?=(\\d{2})+(?!\\d))/g, ",");
  return \`₹\${rest},\${last3}\`;
};

export const ALL_PRODUCTS: Product[] = ${JSON.stringify(list, null, 2)};

export const PRODUCTS: Product[] = ALL_PRODUCTS.filter((p) => p.studioReady);

export const byId = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id);

export const inFamily = (family: ProductFamily): Product[] =>
  PRODUCTS.filter((p) => p.family === family);
`;
}
