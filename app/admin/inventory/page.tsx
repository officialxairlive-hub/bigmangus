"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { SearchIcon } from "@/components/icons";
import {
  FAMILY_LABELS,
  STOCKED_FAMILIES,
  type Product,
  type ProductFamily,
  type ProductStatus,
} from "@/lib/products";
import {
  deleteProduct,
  exportProductsCsv,
  exportProductsJson,
  exportProductsTs,
  saveProduct,
  slugifyProductId,
  useProducts,
} from "@/lib/products-store";
import { supabaseConfigured } from "@/lib/supabase";
import {
  deleteProductDb,
  deleteProductImage,
  fetchAllProductsAdmin,
  saveProductDb,
  uploadProductImage,
} from "@/lib/supabase-data";
import s from "@/styles/admin/inventory.module.css";

type AdminProduct = Product & { featuredHot?: boolean };

type FilterMode =
  | "all"
  | "verify"
  | "missing-studio"
  | "studio"
  | "hot"
  | "draft"
  | "ready"
  | "published";

const CATEGORY_OPTIONS: { slug: string; label: string }[] = [
  { slug: "shooting", label: "Shooting" },
  { slug: "shooting-accessories", label: "Shooting Accessories" },
  { slug: "pistol-accessories", label: "Pistol Accessories" },
  { slug: "rifle-accessories", label: "Rifle Accessories" },
  { slug: "pistol-grips", label: "Pistol Grips" },
  { slug: "pistol-magazines", label: "Magazines & Pouches" },
  { slug: "speed-loaders", label: "Speed Loaders" },
  { slug: "sights", label: "Lights, Lasers & Sights" },
  { slug: "targets", label: "Targets" },
  { slug: "paper-targets", label: "Paper Targets" },
  { slug: "shooting-sticks", label: "Shooting Rests" },
  { slug: "gun-care-maintenance", label: "Gun Care & Tools" },
  { slug: "edc", label: "EDC" },
  { slug: "belts-pouches", label: "Belts & Pouches" },
  { slug: "tools-accessories", label: "Tools & Accessories" },
  { slug: "knives", label: "Knives" },
  { slug: "flashlights", label: "Flashlights" },
  { slug: "tactical-flashlights", label: "Tactical Flashlights" },
  { slug: "storage", label: "Storage" },
  { slug: "bags-cases", label: "Bags & Cases" },
  { slug: "gun-storage", label: "Gun Storage" },
  { slug: "storage-accessories", label: "Storage Accessories" },
  { slug: "merchandise", label: "Merchandise" },
  { slug: "branded-merchandise", label: "Branded Merchandise" },
];

function downloadFile(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function emptyDraft(): AdminProduct {
  return {
    id: "",
    sku: "BMG-NEW-001",
    brand: "Big Man Guns",
    name: "",
    spec: "",
    fitment: "",
    price: "",
    description: "",
    bulletSpecs: [],
    family: "shooting",
    type: "Accessories",
    cats: ["shooting", "shooting-accessories"],
    featuredHot: true,
    image: "",
    gallery: [],
    studioReady: false,
    needsVerification: false,
    verificationNote: "",
    status: "draft",
  };
}

export default function InventoryManager() {
  const localFallback = useProducts(true);
  const [dbProducts, setDbProducts] = useState<AdminProduct[] | null>(null);
  const [loadingDb, setLoadingDb] = useState(supabaseConfigured);
  const [dbError, setDbError] = useState<string | null>(null);

  const [filter, setFilter] = useState<FilterMode>("all");
  const [family, setFamily] = useState<ProductFamily | "all">("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "table">("grid");

  // Editor state
  const [editing, setEditing] = useState<AdminProduct | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [bulletsText, setBulletsText] = useState("");
  const [variantName, setVariantName] = useState("");
  const [variantOptionsText, setVariantOptionsText] = useState("");
  const [newImgUrl, setNewImgUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3000);
  };

  // Load live catalog from Supabase
  const refreshDb = async () => {
    if (!supabaseConfigured) return;
    setLoadingDb(true);
    setDbError(null);
    try {
      const list = await fetchAllProductsAdmin();
      setDbProducts(list as AdminProduct[]);
    } catch (err) {
      setDbError(err instanceof Error ? err.message : "Could not load Supabase products.");
    } finally {
      setLoadingDb(false);
    }
  };

  useEffect(() => {
    refreshDb();
    const f = new URLSearchParams(window.location.search).get("filter") as FilterMode | null;
    if (
      f &&
      ["all", "verify", "missing-studio", "studio", "hot", "draft", "ready", "published"].includes(f)
    ) {
      setFilter(f);
    }
  }, []);

  useEffect(() => {
    if (!editing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditing(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editing]);

  const products: AdminProduct[] =
    supabaseConfigured && dbProducts !== null ? dbProducts : (localFallback as AdminProduct[]);

  const counts = useMemo(() => {
    const studio = products.filter((p) => p.studioReady).length;
    const verify = products.filter((p) => p.needsVerification).length;
    const hot = products.filter((p) => p.featuredHot !== false).length;
    const readyCount = products.filter(
      (p) => p.status === "ready" || p.status === "published"
    ).length;
    const draftCount = products.filter((p) => (p.status ?? "draft") === "draft").length;
    return {
      total: products.length,
      studio,
      missingStudio: products.length - studio,
      verify,
      hot,
      ready: readyCount,
      draft: draftCount,
    };
  }, [products]);

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((p) => {
      if (filter === "verify" && !p.needsVerification) return false;
      if (filter === "studio" && !p.studioReady) return false;
      if (filter === "missing-studio" && p.studioReady) return false;
      if (filter === "hot" && p.featuredHot === false) return false;
      if (filter === "draft" && (p.status ?? "draft") !== "draft") return false;
      if (filter === "ready" && p.status !== "ready") return false;
      if (filter === "published" && p.status !== "published") return false;
      if (family !== "all" && p.family !== family) return false;
      if (!needle) return true;
      return `${p.name} ${p.brand} ${p.sku ?? ""} ${p.id} ${p.spec} ${p.fitment ?? ""} ${p.type} ${p.cats.join(" ")}`
        .toLowerCase()
        .includes(needle);
    });
  }, [products, filter, family, query]);

  function openEditor(p: AdminProduct) {
    const clone: AdminProduct = {
      ...p,
      featuredHot: p.featuredHot !== false,
      cats: [...(p.cats || [])],
      gallery: p.gallery?.length ? [...p.gallery] : p.image ? [p.image] : [],
      bulletSpecs: [...(p.bulletSpecs || [])],
    };
    setEditing(clone);
    setBulletsText((clone.bulletSpecs || []).join("\n"));
    const firstVar = clone.variants?.[0];
    setVariantName(firstVar?.name || "");
    setVariantOptionsText(
      firstVar ? firstVar.options.map((o) => o.label).join(", ") : ""
    );
    setActivePhotoIdx(Math.max(0, clone.gallery!.indexOf(clone.image)));
    setNewImgUrl("");
    setIsNew(false);
  }

  function openNewProduct() {
    setEditing(emptyDraft());
    setBulletsText("");
    setVariantName("");
    setVariantOptionsText("");
    setActivePhotoIdx(0);
    setNewImgUrl("");
    setIsNew(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    if (!editing.name.trim()) {
      flash("Please enter a product name.");
      return;
    }

    const id = editing.id.trim() || slugifyProductId(editing.name);
    const gallery = (editing.gallery || []).filter(Boolean);
    const primary =
      editing.image && gallery.includes(editing.image)
        ? editing.image
        : gallery[0] || editing.image || "";

    const existingSwatches = new Map<string, string>();
    (editing.variants?.[0]?.options || []).forEach((o) => {
      if (o.swatch) existingSwatches.set(o.label.toLowerCase(), o.swatch);
    });
    const parsedOpts = variantOptionsText
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean)
      .map((label) => {
        const swatch = existingSwatches.get(label.toLowerCase());
        return swatch ? { label, swatch } : { label };
      });
    const variants =
      variantName.trim() && parsedOpts.length > 0
        ? [{ name: variantName.trim(), options: parsedOpts }]
        : undefined;

    const finalProd: AdminProduct = {
      ...editing,
      id,
      image: primary,
      gallery: gallery.length ? gallery : primary ? [primary] : [],
      variants,
      bulletSpecs: bulletsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    };

    setSaving(true);
    try {
      if (supabaseConfigured) {
        const saved = (await saveProductDb(finalProd)) as AdminProduct;
        setDbProducts((prev) => {
          const list = prev ? [...prev] : [];
          const i = list.findIndex((x) => x.id === saved.id);
          if (i === -1) list.unshift(saved);
          else list[i] = saved;
          return list;
        });
        flash(`Saved "${saved.name}" to Supabase`);
      } else {
        saveProduct(finalProd);
        flash(`Saved "${finalProd.name}" locally`);
      }
      setEditing(null);
    } catch (err) {
      flash(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleFileUpload(files: FileList | null) {
    if (!files || !files.length || !editing) return;
    setUploading(true);
    try {
      const pid = editing.id.trim() || slugifyProductId(editing.name || "product");
      const uploadedUrls: string[] = [];

      for (const file of Array.from(files)) {
        if (supabaseConfigured) {
          const url = await uploadProductImage(pid, file);
          uploadedUrls.push(url);
        } else {
          const url = await new Promise<string>((resolve) => {
            const r = new FileReader();
            r.onload = () => resolve(String(r.result));
            r.readAsDataURL(file);
          });
          uploadedUrls.push(url);
        }
      }

      setEditing((prev) => {
        if (!prev) return prev;
        const gallery = [...uploadedUrls, ...(prev.gallery || [])];
        return {
          ...prev,
          image: uploadedUrls[0],
          gallery,
          studioReady: true,
        };
      });
      setActivePhotoIdx(0);
      flash(
        supabaseConfigured
          ? `Uploaded ${uploadedUrls.length} WebP image(s) to Supabase Storage!`
          : `Added ${uploadedUrls.length} image(s) locally`
      );
    } catch (err) {
      flash(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  function addImageUrl() {
    if (!editing) return;
    const url = newImgUrl.trim();
    if (!url) return;
    setEditing((prev) => {
      if (!prev) return prev;
      const gallery = [url, ...(prev.gallery || []).filter((g) => g !== url)];
      return { ...prev, image: prev.image || url, gallery };
    });
    setNewImgUrl("");
    setActivePhotoIdx(0);
    flash("Added image URL to gallery");
  }

  async function removeGalleryItem(idx: number) {
    if (!editing) return;
    const gallery = [...(editing.gallery || [])];
    const removed = gallery[idx];
    gallery.splice(idx, 1);
    const nextImg = editing.image === removed ? gallery[0] || "" : editing.image;
    setEditing({ ...editing, gallery, image: nextImg });
    setActivePhotoIdx(Math.max(0, Math.min(idx, gallery.length - 1)));
    if (supabaseConfigured && removed?.includes("/product-images/")) {
      deleteProductImage(removed).catch(() => {});
    }
  }

  function toggleCategory(slug: string) {
    if (!editing) return;
    const exists = editing.cats.includes(slug);
    const cats = exists ? editing.cats.filter((c) => c !== slug) : [...editing.cats, slug];
    setEditing({ ...editing, cats });
  }

  function stepProduct(delta: number) {
    if (!editing || isNew || !shown.length) return;
    const idx = shown.findIndex((p) => p.id === editing.id);
    if (idx === -1) return;
    openEditor(shown[(idx + delta + shown.length) % shown.length]);
  }

  async function handleDelete(p: AdminProduct) {
    if (!window.confirm(`Delete "${p.name}" from the database permanently?`)) return;
    try {
      if (supabaseConfigured) {
        await deleteProductDb(p.id);
        setDbProducts((prev) => (prev ? prev.filter((x) => x.id !== p.id) : prev));
        flash(`Deleted "${p.name}" from Supabase`);
      } else {
        deleteProduct(p.id);
        flash(`Removed "${p.name}"`);
      }
      setEditing(null);
    } catch (err) {
      flash(err instanceof Error ? err.message : "Delete failed.");
    }
  }

  return (
    <div className={s.wrap}>
      <header className={s.head}>
        <div>
          <h1 className={s.title}>Products &amp; Photos</h1>
          <p className={s.lede}>
            {supabaseConfigured
              ? "Connected live to Supabase Database & Storage (Mumbai). Every edit and image upload saves immediately."
              : "Click any product to edit details, images, variants, and storefront sections."}
          </p>
        </div>
        <div className={s.headActions}>
          {supabaseConfigured && (
            <button type="button" className={s.btnOutline} onClick={refreshDb}>
              ↻ Refresh
            </button>
          )}
          <button
            type="button"
            className={s.btnOutline}
            onClick={() => {
              downloadFile(
                exportProductsCsv(products),
                "bigman-guns-products.csv",
                "text/csv;charset=utf-8"
              );
              flash("Downloaded CSV");
            }}
          >
            Export CSV
          </button>
          <button
            type="button"
            className={s.btnOutline}
            onClick={() => {
              downloadFile(
                exportProductsJson(products),
                "bigman-guns-products.json",
                "application/json"
              );
              flash("Downloaded JSON");
            }}
          >
            Export JSON
          </button>
          <button
            type="button"
            className={s.btnOutline}
            onClick={() => {
              downloadFile(
                exportProductsTs(products),
                "products.ts",
                "text/typescript;charset=utf-8"
              );
              flash("Downloaded products.ts");
            }}
          >
            Export .ts
          </button>
          <button type="button" className={s.btnGold} onClick={openNewProduct}>
            + Add Product
          </button>
        </div>
      </header>

      {dbError && (
        <div className={s.noteBar} style={{ borderLeftColor: "#ef4444" }}>
          <strong>Supabase error:</strong> {dbError}
        </div>
      )}

      {/* Clickable KPI Cards */}
      <section className={s.statsGrid} aria-label="Inventory summary">
        <button
          type="button"
          className={`${s.statBtn} ${filter === "all" ? s.statBtnActive : ""}`}
          onClick={() => setFilter("all")}
        >
          <span className={`${s.statVal} ${s.valGold}`}>{counts.total}</span>
          <span className={s.statLbl}>Total Products</span>
        </button>
        <button
          type="button"
          className={`${s.statBtn} ${filter === "studio" ? s.statBtnActive : ""}`}
          onClick={() => setFilter("studio")}
        >
          <span className={`${s.statVal} ${s.valGreen}`}>
            {counts.studio}/{counts.total}
          </span>
          <span className={s.statLbl}>Studio White-BG</span>
        </button>
        <button
          type="button"
          className={`${s.statBtn} ${filter === "missing-studio" ? s.statBtnActive : ""}`}
          onClick={() => setFilter("missing-studio")}
        >
          <span className={`${s.statVal} ${counts.missingStudio ? s.valAmber : s.valGreen}`}>
            {counts.missingStudio}
          </span>
          <span className={s.statLbl}>Needs Studio BG</span>
        </button>
        <button
          type="button"
          className={`${s.statBtn} ${filter === "hot" ? s.statBtnActive : ""}`}
          onClick={() => setFilter("hot")}
        >
          <span className={`${s.statVal} ${s.valBlue}`}>{counts.hot}</span>
          <span className={s.statLbl}>In Hot Today</span>
        </button>
        <button
          type="button"
          className={`${s.statBtn} ${filter === "verify" ? s.statBtnActive : ""}`}
          onClick={() => setFilter("verify")}
        >
          <span className={`${s.statVal} ${counts.verify ? s.valAmber : s.valGreen}`}>
            {counts.verify}
          </span>
          <span className={s.statLbl}>Needs Verify</span>
        </button>
      </section>

      {/* Search & Filter Toolbar */}
      <section className={s.toolbar}>
        <div className={s.toolbarTop}>
          <div className={s.searchWrap}>
            <SearchIcon className={s.searchIcon} />
            <input
              type="search"
              className={s.searchInput}
              placeholder="Search name, brand, SKU, caliber, or section…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className={s.select}
            value={family}
            onChange={(e) => setFamily(e.target.value as ProductFamily | "all")}
          >
            <option value="all">All Families</option>
            {STOCKED_FAMILIES.map((f) => (
              <option key={f} value={f}>
                {FAMILY_LABELS[f]}
              </option>
            ))}
          </select>
          <div className={s.viewSwitch}>
            <button
              type="button"
              className={`${s.viewBtn} ${view === "grid" ? s.viewBtnOn : ""}`}
              onClick={() => setView("grid")}
            >
              Cards
            </button>
            <button
              type="button"
              className={`${s.viewBtn} ${view === "table" ? s.viewBtnOn : ""}`}
              onClick={() => setView("table")}
            >
              Table
            </button>
          </div>
        </div>

        <div className={s.chips}>
          {(
            [
              ["all", "All", counts.total],
              ["verify", "Needs Verify", counts.verify],
              ["missing-studio", "Missing Studio BG", counts.missingStudio],
              ["studio", "Studio Ready", counts.studio],
              ["hot", "Hot Today", counts.hot],
              ["draft", "Draft", counts.draft],
              ["ready", "Ready", products.filter((p) => p.status === "ready").length],
              ["published", "Published", products.filter((p) => p.status === "published").length],
            ] as [FilterMode, string, number][]
          ).map(([key, label, num]) => (
            <button
              key={key}
              type="button"
              className={`${s.chip} ${filter === key ? s.chipOn : ""}`}
              onClick={() => setFilter(key)}
            >
              {label} <span className={s.chipNum}>{num}</span>
            </button>
          ))}
          <span className={s.tally}>
            {loadingDb ? "Loading from Supabase…" : `${shown.length} shown`}
          </span>
        </div>
      </section>

      {/* Product Grid or Table */}
      {shown.length === 0 ? (
        <div className={s.empty}>
          {loadingDb ? "Loading products…" : "No products match that filter or search."}
        </div>
      ) : view === "grid" ? (
        <section className={s.grid}>
          {shown.map((p) => {
            const st = p.status ?? "draft";
            const photoCount = p.gallery?.length || (p.image ? 1 : 0);
            return (
              <article key={p.id} className={s.card}>
                <div className={s.cardImgBox} onClick={() => openEditor(p)}>
                  <div className={s.cardTopBadges}>
                    <span className={`${s.badge} ${p.studioReady ? s.bStudio : s.bRaw}`}>
                      {p.studioReady ? "Studio BG" : "Pending"}
                    </span>
                    <div style={{ display: "flex", gap: 4 }}>
                      {p.featuredHot !== false && (
                        <span className={`${s.badge} ${s.bReady}`}>Hot</span>
                      )}
                      {p.needsVerification && (
                        <span className={`${s.badge} ${s.bVerify}`}>Verify</span>
                      )}
                    </div>
                  </div>
                  {p.image ? (
                    <img src={p.image} alt={p.name} className={s.cardImg} loading="lazy" />
                  ) : (
                    <span style={{ color: "#6b7280", fontSize: 12 }}>No image</span>
                  )}
                  <span className={s.cardPhotoPill}>
                    {photoCount} {photoCount === 1 ? "photo" : "photos"}
                  </span>
                </div>

                <div className={s.cardBody}>
                  <div className={s.cardMeta}>
                    <span>{p.brand}</span>
                    <span>{p.sku || p.type}</span>
                  </div>
                  <h2 className={s.cardTitle} onClick={() => openEditor(p)}>
                    {p.name}
                  </h2>
                  <p className={s.cardSpec}>{p.spec}</p>

                  <div className={s.cardFoot}>
                    <span className={p.price ? s.cardPrice : s.cardPriceMute}>
                      {p.price || "On enquiry"}
                    </span>
                    <div className={s.cardActions}>
                      <span
                        className={`${s.badge} ${
                          st === "published" ? s.bPublished : st === "ready" ? s.bReady : s.bDraft
                        }`}
                      >
                        {st}
                      </span>
                      <button
                        type="button"
                        className={`${s.btnGold} ${s.btnSm}`}
                        onClick={() => openEditor(p)}
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Product</th>
                <th>Brand</th>
                <th>SKU</th>
                <th>Sections</th>
                <th>Status</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((p) => {
                const st = p.status ?? "draft";
                return (
                  <tr key={p.id}>
                    <td>
                      <div className={s.rowProd}>
                        {p.image && <img src={p.image} alt="" className={s.rowThumb} />}
                        <div>
                          <div style={{ fontWeight: 600, color: "#fff" }}>{p.name}</div>
                          <div style={{ fontSize: 11.5, color: "#9ca3af" }}>{p.type}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ color: "#cbd5e1" }}>{p.brand}</td>
                    <td>
                      <span className={s.skuCode}>{p.sku || p.id}</span>
                    </td>
                    <td style={{ color: "#9ca3af", fontSize: 12 }}>
                      {p.cats.slice(0, 3).join(", ")}
                      {p.cats.length > 3 ? ` +${p.cats.length - 3}` : ""}
                    </td>
                    <td>
                      <span
                        className={`${s.badge} ${
                          st === "published" ? s.bPublished : st === "ready" ? s.bReady : s.bDraft
                        }`}
                      >
                        {st}
                      </span>
                    </td>
                    <td style={{ color: p.price ? "#f5c842" : "#6b7280", fontWeight: 600 }}>
                      {p.price || "On enquiry"}
                    </td>
                    <td>
                      <button
                        type="button"
                        className={`${s.btnGold} ${s.btnSm}`}
                        onClick={() => openEditor(p)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Product Editor Modal */}
      {editing && (
        <div
          className={s.backdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Edit product"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditing(null);
          }}
        >
          <form className={s.modal} onSubmit={handleSave}>
            <div className={s.modalHead}>
              <div className={s.modalHeadLeft}>
                <h2 className={s.modalTitle}>
                  {isNew ? "Add New Product" : editing.name || "Edit Product"}
                </h2>
                {!isNew && <span className={s.skuCode}>{editing.sku || editing.id}</span>}
              </div>
              <div className={s.headActions}>
                {!isNew && (
                  <>
                    <button
                      type="button"
                      className={`${s.btnOutline} ${s.btnSm}`}
                      onClick={() => stepProduct(-1)}
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      className={`${s.btnOutline} ${s.btnSm}`}
                      onClick={() => stepProduct(1)}
                    >
                      Next →
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className={`${s.btnSubtle} ${s.btnSm}`}
                  onClick={() => setEditing(null)}
                >
                  ✕
                </button>
              </div>
            </div>

            <div className={s.modalBody}>
              {/* Left: Supabase Storage Photo Manager */}
              <div className={s.mediaCol}>
                <div className={s.mainPreview}>
                  <span className={s.previewLabel}>
                    {editing.gallery?.[activePhotoIdx] === editing.image
                      ? "Cover Photo"
                      : `Photo ${activePhotoIdx + 1}`}
                  </span>
                  {editing.gallery?.[activePhotoIdx] || editing.image ? (
                    <img
                      src={editing.gallery?.[activePhotoIdx] || editing.image}
                      alt={editing.name || "Product preview"}
                    />
                  ) : (
                    <span style={{ color: "#6b7280", fontSize: 13 }}>No photo yet</span>
                  )}
                </div>

                {editing.gallery && editing.gallery.length > 0 && (
                  <div className={s.galleryStrip}>
                    {editing.gallery.map((url, idx) => (
                      <div
                        key={`${idx}-${url.slice(-18)}`}
                        className={`${s.gItem} ${idx === activePhotoIdx ? s.gItemActive : ""}`}
                        onClick={() => setActivePhotoIdx(idx)}
                      >
                        <img src={url} alt={`Angle ${idx + 1}`} />
                        {url === editing.image && <span className={s.gBadge}>Cover</span>}
                        <button
                          type="button"
                          className={s.gDel}
                          title="Delete photo"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeGalleryItem(idx);
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className={s.photoActions}>
                  {editing.gallery?.[activePhotoIdx] &&
                    editing.gallery[activePhotoIdx] !== editing.image && (
                      <button
                        type="button"
                        className={`${s.btnGold} ${s.btnSm}`}
                        onClick={() => {
                          setEditing({ ...editing, image: editing.gallery![activePhotoIdx] });
                          flash("Cover updated — click Save");
                        }}
                      >
                        ★ Set as Cover Photo
                      </button>
                    )}
                  <label className={s.checkLabel} style={{ color: "#cbd5e1" }}>
                    <input
                      type="checkbox"
                      checked={Boolean(editing.studioReady)}
                      onChange={(e) =>
                        setEditing({ ...editing, studioReady: e.target.checked })
                      }
                    />
                    Show on live storefront (has clean studio photo)
                  </label>
                </div>

                <div
                  className={s.uploadBox}
                  onClick={() => fileRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleFileUpload(e.dataTransfer.files);
                  }}
                >
                  <strong>
                    {uploading
                      ? "Compressing & uploading to Supabase…"
                      : "Upload or drop new studio photo"}
                  </strong>
                  <small>
                    Auto-converts to fast WebP and uploads to Supabase Storage (`product-images`)
                  </small>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    multiple
                    hidden
                    onChange={(e) => {
                      handleFileUpload(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </div>

                <div className={s.urlAddRow}>
                  <input
                    type="text"
                    className={s.input}
                    placeholder="Or paste image URL…"
                    value={newImgUrl}
                    onChange={(e) => setNewImgUrl(e.target.value)}
                  />
                  <button
                    type="button"
                    className={`${s.btnOutline} ${s.btnSm}`}
                    onClick={addImageUrl}
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Right: Details, Section Placement & Variants */}
              <div className={s.formCol}>
                <section className={s.sectionCard}>
                  <h3 className={s.sectionTitle}>Basic Details</h3>
                  <div className={s.row2}>
                    <div className={s.field}>
                      <label htmlFor="prod-name">Product Name *</label>
                      <input
                        id="prod-name"
                        className={s.input}
                        value={editing.name}
                        onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className={s.field}>
                      <label htmlFor="prod-brand">Brand</label>
                      <input
                        id="prod-brand"
                        className={s.input}
                        value={editing.brand}
                        onChange={(e) => setEditing({ ...editing, brand: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className={s.row3}>
                    <div className={s.field}>
                      <label htmlFor="prod-sku">SKU / Ref</label>
                      <input
                        id="prod-sku"
                        className={s.input}
                        value={editing.sku ?? ""}
                        onChange={(e) => setEditing({ ...editing, sku: e.target.value })}
                      />
                    </div>
                    <div className={s.field}>
                      <label htmlFor="prod-price">Price (optional)</label>
                      <input
                        id="prod-price"
                        className={s.input}
                        placeholder="Blank = Quoted"
                        value={editing.price ?? ""}
                        onChange={(e) => setEditing({ ...editing, price: e.target.value })}
                      />
                    </div>
                    <div className={s.field}>
                      <label htmlFor="prod-status">Status</label>
                      <select
                        id="prod-status"
                        className={s.input}
                        value={editing.status ?? "draft"}
                        onChange={(e) =>
                          setEditing({ ...editing, status: e.target.value as ProductStatus })
                        }
                      >
                        <option value="draft">Draft</option>
                        <option value="ready">Ready</option>
                        <option value="published">Published</option>
                      </select>
                    </div>
                  </div>
                  <div className={s.row2}>
                    <div className={s.field}>
                      <label htmlFor="prod-family">Main Group</label>
                      <select
                        id="prod-family"
                        className={s.input}
                        value={editing.family}
                        onChange={(e) =>
                          setEditing({ ...editing, family: e.target.value as ProductFamily })
                        }
                      >
                        {(Object.keys(FAMILY_LABELS) as ProductFamily[]).map((f) => (
                          <option key={f} value={f}>
                            {FAMILY_LABELS[f]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className={s.field}>
                      <label htmlFor="prod-type">Sub-Type Label</label>
                      <input
                        id="prod-type"
                        className={s.input}
                        value={editing.type}
                        onChange={(e) => setEditing({ ...editing, type: e.target.value })}
                      />
                    </div>
                  </div>
                </section>

                <section className={s.sectionCard}>
                  <h3 className={s.sectionTitle}>Store Sections &amp; Homepage Placement</h3>
                  <label className={s.checkLabel} style={{ color: "#f5c842", marginBottom: 4 }}>
                    <input
                      type="checkbox"
                      checked={editing.featuredHot !== false}
                      onChange={(e) =>
                        setEditing({ ...editing, featuredHot: e.target.checked })
                      }
                    />
                    <span>Show in &ldquo;Hot Today&rdquo; scrolling section on Homepage</span>
                  </label>
                  <div className={s.catGrid}>
                    {CATEGORY_OPTIONS.map((c) => (
                      <label key={c.slug} className={s.catCheck}>
                        <input
                          type="checkbox"
                          checked={editing.cats.includes(c.slug)}
                          onChange={() => toggleCategory(c.slug)}
                        />
                        <span>{c.label}</span>
                      </label>
                    ))}
                  </div>
                </section>

                <div className={s.verifyBox}>
                  <label className={s.checkLabel}>
                    <input
                      type="checkbox"
                      checked={Boolean(editing.needsVerification)}
                      onChange={(e) =>
                        setEditing({ ...editing, needsVerification: e.target.checked })
                      }
                    />
                    <span>Flag for verification (caliber, model, or fitment)</span>
                  </label>
                  <input
                    className={s.input}
                    placeholder="Verification note…"
                    value={editing.verificationNote ?? ""}
                    onChange={(e) =>
                      setEditing({ ...editing, verificationNote: e.target.value })
                    }
                  />
                </div>

                <section className={s.sectionCard}>
                  <h3 className={s.sectionTitle}>Descriptions, Specs &amp; Sub-Options</h3>
                  <div className={s.field}>
                    <label htmlFor="prod-fitment">Fitment / Caliber</label>
                    <input
                      id="prod-fitment"
                      className={s.input}
                      value={editing.fitment ?? ""}
                      onChange={(e) => setEditing({ ...editing, fitment: e.target.value })}
                    />
                  </div>
                  <div className={s.field}>
                    <label htmlFor="prod-spec">Short Card Spec Line</label>
                    <input
                      id="prod-spec"
                      className={s.input}
                      value={editing.spec}
                      onChange={(e) => setEditing({ ...editing, spec: e.target.value })}
                    />
                  </div>
                  <div className={s.field}>
                    <label htmlFor="prod-desc">Full Product Description</label>
                    <textarea
                      id="prod-desc"
                      className={s.textarea}
                      rows={4}
                      value={editing.description ?? ""}
                      onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                    />
                  </div>
                  <div className={s.field}>
                    <label htmlFor="prod-bullets">Bullet Specs (one per line)</label>
                    <textarea
                      id="prod-bullets"
                      className={s.textarea}
                      rows={4}
                      value={bulletsText}
                      onChange={(e) => setBulletsText(e.target.value)}
                    />
                  </div>
                  <div className={s.row2}>
                    <div className={s.field}>
                      <label htmlFor="prod-var-name">Sub-Option Name</label>
                      <input
                        id="prod-var-name"
                        className={s.input}
                        placeholder="e.g. Caliber or Color"
                        value={variantName}
                        onChange={(e) => setVariantName(e.target.value)}
                      />
                    </div>
                    <div className={s.field}>
                      <label htmlFor="prod-var-opts">Choices (comma separated)</label>
                      <input
                        id="prod-var-opts"
                        className={s.input}
                        placeholder="e.g. .45, .32, .315, .380, .30, .22"
                        value={variantOptionsText}
                        onChange={(e) => setVariantOptionsText(e.target.value)}
                      />
                    </div>
                  </div>
                </section>
              </div>
            </div>

            <div className={s.modalFoot}>
              <div className={s.headActions}>
                {!isNew && (
                  <button
                    type="button"
                    className={`${s.btnRed} ${s.btnSm}`}
                    onClick={() => handleDelete(editing)}
                  >
                    Delete
                  </button>
                )}
                {!isNew && (
                  <Link
                    href={`/store/${editing.id}`}
                    target="_blank"
                    className={`${s.btnOutline} ${s.btnSm}`}
                  >
                    View Live Page ↗
                  </Link>
                )}
              </div>
              <div className={s.modalFootRight}>
                <button type="button" className={s.btnOutline} onClick={() => setEditing(null)}>
                  Cancel
                </button>
                <button type="submit" className={s.btnGold} disabled={saving || uploading}>
                  {saving ? "Saving…" : "Save to Supabase"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {toast && (
        <div className={s.toast} role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
