import { supabase } from "./supabase";
import type { Post, PostAttachment } from "./blog";
import type { Product, ProductFamily, ProductStatus, ProductVariantGroup } from "./products";

export type DbProductRow = {
  id: string;
  sku: string;
  brand: string;
  name: string;
  spec: string;
  fitment: string;
  price: string;
  description: string;
  bullet_specs: string[];
  variants: ProductVariantGroup[];
  family: string;
  type: string;
  cats: string[];
  featured_hot: boolean;
  image_url: string;
  gallery: string[];
  source_gallery: string[];
  studio_ready: boolean;
  needs_verification: boolean;
  verification_note: string;
  status: string;
  sort_order: number;
};

export function rowToProduct(r: DbProductRow): Product & { featuredHot?: boolean } {
  const gallery = Array.isArray(r.gallery) ? r.gallery : [];
  const sourceGallery = Array.isArray(r.source_gallery) ? r.source_gallery : [];
  return {
    id: r.id,
    sku: r.sku || "",
    brand: r.brand || "Big Man Guns",
    name: r.name,
    spec: r.spec || "",
    fitment: r.fitment || "",
    price: r.price || "",
    description: r.description || "",
    bulletSpecs: Array.isArray(r.bullet_specs) ? r.bullet_specs : [],
    variants: Array.isArray(r.variants) && r.variants.length ? r.variants : undefined,
    family: (r.family as ProductFamily) || "shooting",
    type: r.type || "Accessories",
    cats: Array.isArray(r.cats) ? r.cats : ["shooting"],
    featuredHot: r.featured_hot !== false,
    image: r.image_url || gallery[0] || sourceGallery[0] || "",
    gallery,
    sourceGallery,
    studioReady: Boolean(r.studio_ready),
    needsVerification: Boolean(r.needs_verification),
    verificationNote: r.verification_note || "",
    status: (r.status as ProductStatus) || "draft",
  };
}

export function productToRow(
  p: Product & { featuredHot?: boolean },
  sortOrder = 0
): Omit<DbProductRow, "sort_order"> & { sort_order?: number } {
  return {
    id: p.id.trim(),
    sku: (p.sku ?? "").trim(),
    brand: p.brand.trim() || "Big Man Guns",
    name: p.name.trim(),
    spec: p.spec.trim(),
    fitment: (p.fitment ?? "").trim(),
    price: (p.price ?? "").trim(),
    description: (p.description ?? "").trim(),
    bullet_specs: p.bulletSpecs ?? [],
    variants: p.variants ?? [],
    family: p.family,
    type: p.type.trim() || "Accessories",
    cats: p.cats.length ? p.cats : ["shooting"],
    featured_hot: p.featuredHot !== false,
    image_url: p.image,
    gallery: p.gallery ?? [],
    source_gallery: p.sourceGallery ?? [],
    studio_ready: Boolean(p.studioReady),
    needs_verification: Boolean(p.needsVerification),
    verification_note: (p.verificationNote ?? "").trim(),
    status: p.status ?? "draft",
    sort_order: sortOrder,
  };
}

export type LiveProduct = Product & { featuredHot?: boolean };

export async function fetchAllProductsAdmin(): Promise<LiveProduct[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data as DbProductRow[]).map(rowToProduct);
}

/** Public storefront fetch — returns studio-ready products from Supabase. */
export async function fetchPublicProducts(): Promise<LiveProduct[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("studio_ready", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error || !data) return null;
    return (data as DbProductRow[]).map(rowToProduct);
  } catch {
    return null;
  }
}

/** Public storefront single product fetch — supports newly created & edited products live. */
export async function fetchPublicProductById(id: string): Promise<LiveProduct | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .eq("studio_ready", true)
      .maybeSingle();
    if (error || !data) return null;
    return rowToProduct(data as DbProductRow);
  } catch {
    return null;
  }
}

export async function saveProductDb(p: Product & { featuredHot?: boolean }): Promise<Product> {
  if (!supabase) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase
    .from("products")
    .upsert(productToRow(p), { onConflict: "id" })
    .select("*")
    .single();
  if (error) throw error;
  return rowToProduct(data as DbProductRow);
}

export async function deleteProductDb(id: string): Promise<void> {
  if (!supabase) throw new Error("Supabase is not configured.");
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}

/** Compress image in-browser to lightweight WebP before uploading to Supabase Storage. */
async function compressToWebpBlob(file: File, maxDim = 1200): Promise<Blob> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve(file);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(file);
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const r = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * r);
          height = Math.round(height * r);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(file);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => resolve(blob || file),
          "image/webp",
          0.86
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadProductImage(
  productId: string,
  file: File
): Promise<string> {
  if (!supabase) throw new Error("Supabase is not configured.");
  const blob = await compressToWebpBlob(file, 1200);
  const safeBase = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "photo";
  const path = `studio/${productId}/${safeBase}-${Date.now()}.webp`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, blob, {
      contentType: "image/webp",
      upsert: true,
      cacheControl: "31536000",
    });
  if (error) throw error;

  const { data } = supabase.storage.from("product-images").getPublicUrl(path);
  return data.publicUrl;
}

export async function deleteProductImage(publicUrl: string): Promise<void> {
  if (!supabase) return;
  const marker = "/storage/v1/object/public/product-images/";
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return;
  const storagePath = decodeURIComponent(publicUrl.slice(idx + marker.length));
  await supabase.storage.from("product-images").remove([storagePath]);
}

// ---------------------------------------------------------------------------
// Blog / Journal posts
// ---------------------------------------------------------------------------

export type DbPostRow = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover: string;
  tag: string;
  author: string;
  tags: string[];
  attachments: PostAttachment[];
  built_in: boolean;
  published: boolean;
  published_at: string;
  updated_at?: string;
};

export function rowToPost(r: DbPostRow): Post {
  const tags = Array.isArray(r.tags) && r.tags.length > 0
    ? r.tags
    : r.tag
      ? [r.tag]
      : [];
  const dateStr = r.published_at ? r.published_at.slice(0, 10) : new Date().toISOString().slice(0, 10);
  return {
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt || "",
    body: r.body || "",
    cover: r.cover || undefined,
    author: r.author || "Big Man Guns",
    date: dateStr,
    tags,
    attachments: Array.isArray(r.attachments) ? r.attachments : [],
    published: Boolean(r.published),
    builtIn: Boolean(r.built_in),
  };
}

export function postToRow(p: Post): Omit<DbPostRow, "updated_at"> {
  const dateIso = /^\d{4}-\d{2}-\d{2}$/.test(p.date)
    ? `${p.date}T00:00:00.000Z`
    : p.date || new Date().toISOString();
  return {
    slug: p.slug.trim(),
    title: p.title.trim(),
    excerpt: (p.excerpt ?? "").trim(),
    body: p.body ?? "",
    cover: (p.cover ?? "").trim(),
    tag: p.tags[0] ?? "",
    author: (p.author ?? "").trim() || "Big Man Guns",
    tags: Array.isArray(p.tags) ? p.tags : [],
    attachments: Array.isArray(p.attachments) ? p.attachments : [],
    built_in: Boolean(p.builtIn),
    published: Boolean(p.published),
    published_at: dateIso,
  };
}

export async function fetchAllPostsAdmin(): Promise<Post[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("published_at", { ascending: false });
  if (error) throw error;
  return (data as DbPostRow[]).map(rowToPost);
}

export async function fetchPublicPosts(): Promise<Post[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("published", true)
      .order("published_at", { ascending: false });
    if (error || !data) return null;
    return (data as DbPostRow[]).map(rowToPost);
  } catch {
    return null;
  }
}

export async function fetchPublicPostBySlug(slug: string): Promise<Post | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();
    if (error || !data) return null;
    return rowToPost(data as DbPostRow);
  } catch {
    return null;
  }
}

export async function savePostDb(post: Post): Promise<Post> {
  if (!supabase) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase
    .from("blog_posts")
    .upsert(postToRow(post), { onConflict: "slug" })
    .select("*")
    .single();
  if (error) throw error;
  return rowToPost(data as DbPostRow);
}

export async function deletePostDb(slug: string): Promise<void> {
  if (!supabase) throw new Error("Supabase is not configured.");
  const { error } = await supabase.from("blog_posts").delete().eq("slug", slug);
  if (error) throw error;
}

export async function uploadBlogImage(slug: string, file: File): Promise<string> {
  if (!supabase) throw new Error("Supabase is not configured.");
  const blob = await compressToWebpBlob(file, 1400);
  const safeBase =
    file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "cover";
  const safeSlug = slug.trim() || "article";
  const path = `blog/${safeSlug}/${safeBase}-${Date.now()}.webp`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, blob, {
      contentType: "image/webp",
      upsert: true,
      cacheControl: "31536000",
    });
  if (error) throw error;

  const { data } = supabase.storage.from("product-images").getPublicUrl(path);
  return data.publicUrl;
}
