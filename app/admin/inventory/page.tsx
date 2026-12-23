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
  hasProductEdits,
  isEditedProduct,
  isHiddenProduct,
  resetAllProductEdits,
  restoreProduct,
  revertProductEdit,
  saveProduct,
  slugifyProductId,
  useProducts,
  useProductsReady,
} from "@/lib/products-store";
import s from "@/styles/admin/inventory.module.css";

type FilterMode =
  | "all"
  | "verify"
  | "missing-studio"
  | "studio"
  | "draft"
  | "ready"
  | "published"
  | "hidden";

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

function emptyDraft(): Product {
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
    image: "",
    gallery: [],
    studioReady: false,
    needsVerification: false,
    verificationNote: "",
    status: "draft",
  };
}

/** Compress uploaded local image to a lightweight JPEG data URL for browser storage. */
async function fileToCompressedDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const max = 960;
        let { width, height } = img;
        if (width > max || height > max) {
          const ratio = Math.min(max / width, max / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(String(reader.result));
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export default function InventoryManager() {
  const ready = useProductsReady();
  const allWithHidden = useProducts(true);
  const activeProducts = useMemo(
    () => allWithHidden.filter((p) => !ready || !isHiddenProduct(p.id)),
    [allWithHidden, ready]
  );

  const [filter, setFilter] = useState<FilterMode>("all");
  const [family, setFamily] = useState<ProductFamily | "all">("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "table">("grid");

  // Editor state
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [bulletsText, setBulletsText] = useState("");
  const [variantName, setVariantName] = useState("");
  const [variantOptionsText, setVariantOptionsText] = useState("");
  const [newImgUrl, setNewImgUrl] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2800);
  };

  // Support deep links like /admin/inventory?filter=verify
  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get("filter") as FilterMode | null;
    if (
      f &&
      ["all", "verify", "missing-studio", "studio", "draft", "ready", "published", "hidden"].includes(f)
    ) {
      setFilter(f);
    }
  }, []);

  // Close editor on Escape
  useEffect(() => {
    if (!editing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditing(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editing]);

  const counts = useMemo(() => {
    const hidden = ready ? allWithHidden.filter((p) => isHiddenProduct(p.id)).length : 0;
    const studio = activeProducts.filter((p) => p.studioReady).length;
    const verify = activeProducts.filter((p) => p.needsVerification).length;
    const readyCount = activeProducts.filter(
      (p) => p.status === "ready" || p.status === "published"
    ).length;
    const draftCount = activeProducts.filter((p) => (p.status ?? "draft") === "draft").length;
    return {
      total: activeProducts.length,
      studio,
      missingStudio: activeProducts.length - studio,
      verify,
      ready: readyCount,
      draft: draftCount,
      hidden,
    };
  }, [activeProducts, allWithHidden, ready]);

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const source = filter === "hidden" ? allWithHidden : activeProducts;
    return source.filter((p) => {
      const hidden = ready && isHiddenProduct(p.id);
      if (filter === "hidden" && !hidden) return false;
      if (filter === "verify" && !p.needsVerification) return false;
      if (filter === "studio" && !p.studioReady) return false;
      if (filter === "missing-studio" && p.studioReady) return false;
      if (filter === "draft" && (p.status ?? "draft") !== "draft") return false;
      if (filter === "ready" && p.status !== "ready") return false;
      if (filter === "published" && p.status !== "published") return false;
      if (family !== "all" && p.family !== family) return false;
      if (!needle) return true;
      return `${p.name} ${p.brand} ${p.sku ?? ""} ${p.id} ${p.spec} ${p.fitment ?? ""} ${p.type} ${p.cats.join(" ")}`
        .toLowerCase()
        .includes(needle);
    });
  }, [activeProducts, allWithHidden, filter, family, query, ready]);

  function openEditor(p: Product) {
    const clone: Product = {
      ...p,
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
    const d = emptyDraft();
    setEditing(d);
    setBulletsText("");
    setVariantName("");
    setVariantOptionsText("");
    setActivePhotoIdx(0);
    setNewImgUrl("");
    setIsNew(true);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    if (!editing.name.trim()) {
      flash("Please enter a product name.");
      return;
    }
    const id = (editing.id.trim() || slugifyProductId(editing.name));
    const gallery = (editing.gallery || []).filter(Boolean);
    const primary = editing.image && gallery.includes(editing.image)
      ? editing.image
      : gallery[0] || editing.image || "/products/catalog/placeholder.jpg";
    const existingSwatches = new Map<string, string>();
    (editing.variants?.[0]?.options || []).forEach((o) => {
      if (o.swatch) existingSwatches.set(o.label.toLowerCase(), o.swatch);
    });
    const parsedOpts = variantOptionsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((label) => {
        const swatch = existingSwatches.get(label.toLowerCase());
        return swatch ? { label, swatch } : { label };
      });
    const variants =
      variantName.trim() && parsedOpts.length > 0
        ? [{ name: variantName.trim(), options: parsedOpts }]
        : undefined;

    const finalProd: Product = {
      ...editing,
      id,
      image: primary,
      gallery: gallery.length ? gallery : [primary],
      variants,
      bulletSpecs: bulletsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    };
    try {
      saveProduct(finalProd);
      setEditing(null);
      flash(isNew ? `Added "${finalProd.name}"` : `Saved "${finalProd.name}"`);
    } catch (err) {
      flash(err instanceof Error ? err.message : "Save failed.");
    }
  }

  async function handleFileUpload(files: FileList | null) {
    if (!files || !files.length || !editing) return;
    try {
      const added: string[] = [];
      for (const file of Array.from(files)) {
        const dataUrl = await fileToCompressedDataUrl(file);
        added.push(dataUrl);
      }
      setEditing((prev) => {
        if (!prev) return prev;
        const gallery = [...added, ...(prev.gallery || [])];
        return {
          ...prev,
          image: added[0],
          gallery,
          studioReady: true,
        };
      });
      setActivePhotoIdx(0);
      flash(`Added ${added.length} photo${added.length === 1 ? "" : "s"} & set as cover`);
    } catch (err) {
      flash(err instanceof Error ? err.message : "Could not upload image.");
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
    flash("Added image path to gallery");
  }

  function removeGalleryItem(idx: number) {
    if (!editing) return;
    const gallery = [...(editing.gallery || [])];
    const removed = gallery[idx];
    gallery.splice(idx, 1);
    const nextImg = editing.image === removed ? gallery[0] || "" : editing.image;
    setEditing({ ...editing, gallery, image: nextImg });
    setActivePhotoIdx(Math.max(0, Math.min(idx, gallery.length - 1)));
  }

  function setCoverImage(url: string, idx: number) {
    if (!editing) return;
    setEditing({ ...editing, image: url });
    setActivePhotoIdx(idx);
    flash("Updated cover image — remember to Save");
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
    const next = shown[(idx + delta + shown.length) % shown.length];
    openEditor(next);
  }

  function handleHideOrDelete(p: Product) {
    if (!window.confirm(`Hide / remove "${p.name}" from the catalog? You can restore shipped items anytime.`)) {
      return;
    }
    deleteProduct(p.id);
    setEditing(null);
    flash(`Removed "${p.name}"`);
  }

  const localChanges = ready && hasProductEdits();

  return (
    <div className={s.wrap}>
      {/* Header */}
      <header className={s.head}>
        <div>
          <h1 className={s.title}>Products &amp; Photos</h1>
          <p className={s.lede}>
            Click any product card to edit its name, description, specs, categories, or cover photo.
            Previous demo products have been replaced with your 29 organized items.
          </p>
        </div>
        <div className={s.headActions}>
          {localChanges && (
            <button
              type="button"
              className={s.btnSubtle}
              onClick={() => {
                if (window.confirm("Reset all browser-local product edits back to the shipped catalog?")) {
                  resetAllProductEdits();
                  flash("Restored shipped catalog");
                }
              }}
            >
              Reset Edits
            </button>
          )}
          <button
            type="button"
            className={s.btnOutline}
            onClick={() => {
              downloadFile(
                exportProductsCsv(activeProducts),
                "bigman-guns-products.csv",
                "text/csv;charset=utf-8"
              );
              flash("Downloaded bigman-guns-products.csv");
            }}
          >
            Export CSV
          </button>
          <button
            type="button"
            className={s.btnOutline}
            onClick={() => {
              downloadFile(
                exportProductsJson(activeProducts),
                "bigman-guns-products.json",
                "application/json"
              );
              flash("Downloaded bigman-guns-products.json");
            }}
          >
            Export JSON
          </button>
          <button
            type="button"
            className={s.btnOutline}
            onClick={() => {
              downloadFile(
                exportProductsTs(activeProducts),
                "products.ts",
                "text/typescript;charset=utf-8"
              );
              flash("Downloaded drop-in lib/products.ts");
            }}
          >
            Export products.ts
          </button>
          <button type="button" className={s.btnGold} onClick={openNewProduct}>
            + Add Product
          </button>
        </div>
      </header>

      {/* Clickable KPI Summary */}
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
          className={`${s.statBtn} ${filter === "verify" ? s.statBtnActive : ""}`}
          onClick={() => setFilter("verify")}
        >
          <span className={`${s.statVal} ${counts.verify ? s.valAmber : s.valGreen}`}>
            {counts.verify}
          </span>
          <span className={s.statLbl}>Needs Verification</span>
        </button>
        <button
          type="button"
          className={`${s.statBtn} ${filter === "ready" ? s.statBtnActive : ""}`}
          onClick={() => setFilter("ready")}
        >
          <span className={`${s.statVal} ${s.valBlue}`}>{counts.ready}</span>
          <span className={s.statLbl}>Ready / Published</span>
        </button>
      </section>

      {/* Search & Filters */}
      <section className={s.toolbar} aria-label="Search and filter products">
        <div className={s.toolbarTop}>
          <div className={s.searchWrap}>
            <SearchIcon className={s.searchIcon} />
            <input
              type="search"
              className={s.searchInput}
              placeholder="Search name, brand, SKU, caliber, or category…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className={s.select}
            value={family}
            onChange={(e) => setFamily(e.target.value as ProductFamily | "all")}
            aria-label="Filter by product family"
          >
            <option value="all">All Families</option>
            {STOCKED_FAMILIES.map((f) => (
              <option key={f} value={f}>
                {FAMILY_LABELS[f]}
              </option>
            ))}
          </select>
          <div className={s.viewSwitch} role="group" aria-label="View mode">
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
              ["draft", "Draft", counts.draft],
              ["ready", "Ready", activeProducts.filter((p) => p.status === "ready").length],
              ["published", "Published", activeProducts.filter((p) => p.status === "published").length],
              ...(counts.hidden > 0 ? [["hidden", "Hidden", counts.hidden]] : []),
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
            Showing {shown.length} item{shown.length === 1 ? "" : "s"}
          </span>
        </div>
      </section>

      {/* Product Grid or Table */}
      {shown.length === 0 ? (
        <div className={s.empty}>
          No products match that filter or search. Try clearing the search box.
        </div>
      ) : view === "grid" ? (
        <section className={s.grid}>
          {shown.map((p) => {
            const hidden = ready && isHiddenProduct(p.id);
            const edited = ready && isEditedProduct(p.id);
            const photoCount = p.gallery?.length || (p.image ? 1 : 0);
            const st = p.status ?? "draft";
            return (
              <article key={p.id} className={`${s.card} ${hidden ? s.cardHidden : ""}`}>
                <div className={s.cardImgBox} onClick={() => openEditor(p)}>
                  <div className={s.cardTopBadges}>
                    <span className={`${s.badge} ${p.studioReady ? s.bStudio : s.bRaw}`}>
                      {p.studioReady ? "Studio BG" : "Raw Photo"}
                    </span>
                    <div style={{ display: "flex", gap: 4 }}>
                      {edited && <span className={`${s.badge} ${s.bEdited}`}>Edited</span>}
                      {p.needsVerification && (
                        <span className={`${s.badge} ${s.bVerify}`}>Verify</span>
                      )}
                    </div>
                  </div>
                  <img src={p.image} alt={p.name} className={s.cardImg} loading="lazy" />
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
                      {hidden ? (
                        <button
                          type="button"
                          className={`${s.btnOutline} ${s.btnSm}`}
                          onClick={() => {
                            restoreProduct(p.id);
                            flash(`Restored "${p.name}"`);
                          }}
                        >
                          Restore
                        </button>
                      ) : (
                        <button
                          type="button"
                          className={`${s.btnGold} ${s.btnSm}`}
                          onClick={() => openEditor(p)}
                        >
                          Edit
                        </button>
                      )}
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
                <th>Photos</th>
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
                        <img src={p.image} alt="" className={s.rowThumb} />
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
                    <td>
                      <span className={`${s.badge} ${p.studioReady ? s.bStudio : s.bRaw}`}>
                        {p.studioReady ? "Studio" : "Raw"} · {p.gallery?.length || 1}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                        <span
                          className={`${s.badge} ${
                            st === "published" ? s.bPublished : st === "ready" ? s.bReady : s.bDraft
                          }`}
                        >
                          {st}
                        </span>
                        {p.needsVerification && (
                          <span className={`${s.badge} ${s.bVerify}`}>Verify</span>
                        )}
                      </div>
                    </td>
                    <td style={{ color: p.price ? "#f5c842" : "#6b7280", fontWeight: 600 }}>
                      {p.price || "On enquiry"}
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button
                          type="button"
                          className={`${s.btnGold} ${s.btnSm}`}
                          onClick={() => openEditor(p)}
                        >
                          Edit
                        </button>
                        <Link
                          href={`/store/${p.id}`}
                          target="_blank"
                          className={`${s.btnOutline} ${s.btnSm}`}
                        >
                          View ↗
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Honest persistence notice */}
      <div className={s.noteBar}>
        <strong>How saving works:</strong> Edits made here apply right away in this browser
        (same setup as Homepage Sections and Journal while Supabase isn&apos;t connected yet).
        When you&apos;re happy with your edits, click <strong>Export products.ts</strong> above
        to drop the updated file into <code>lib/products.ts</code> and publish them permanently
        for every visitor.
      </div>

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
                <h2 className={s.modalTitle}>{isNew ? "Add New Product" : editing.name || "Edit Product"}</h2>
                {!isNew && <span className={s.skuCode}>{editing.sku || editing.id}</span>}
                {editing.needsVerification && (
                  <span className={`${s.badge} ${s.bVerify}`}>Needs Verification</span>
                )}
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
                  aria-label="Close editor"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className={s.modalBody}>
              {/* Left Column: Photo Manager */}
              <div className={s.mediaCol}>
                <div className={s.mainPreview}>
                  <span className={s.previewLabel}>
                    {editing.gallery?.[activePhotoIdx] === editing.image
                      ? "Cover Photo (shown on store)"
                      : `Gallery Photo ${activePhotoIdx + 1}`}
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
                    {editing.gallery.map((url, idx) => {
                      const isCover = url === editing.image;
                      return (
                        <div
                          key={`${idx}-${url.slice(0, 24)}`}
                          className={`${s.gItem} ${idx === activePhotoIdx ? s.gItemActive : ""}`}
                          onClick={() => setActivePhotoIdx(idx)}
                        >
                          <img src={url} alt={`Angle ${idx + 1}`} />
                          {isCover && <span className={s.gBadge}>Cover</span>}
                          <button
                            type="button"
                            className={s.gDel}
                            title="Remove photo"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeGalleryItem(idx);
                            }}
                          >
                            ×
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className={s.photoActions}>
                  {editing.gallery?.[activePhotoIdx] &&
                    editing.gallery[activePhotoIdx] !== editing.image && (
                      <button
                        type="button"
                        className={`${s.btnGold} ${s.btnSm}`}
                        onClick={() =>
                          setCoverImage(editing.gallery![activePhotoIdx], activePhotoIdx)
                        }
                      >
                        ★ Set Selected as Cover Photo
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
                    Has clean white-BG studio shot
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
                  <strong>Upload or drop new studio photo</strong>
                  <small>JPEG / PNG / WebP — compressed automatically &amp; set as cover</small>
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
                    placeholder="Or paste image path (e.g. /products/catalog/…)"
                    value={newImgUrl}
                    onChange={(e) => setNewImgUrl(e.target.value)}
                  />
                  <button type="button" className={`${s.btnOutline} ${s.btnSm}`} onClick={addImageUrl}>
                    Add
                  </button>
                </div>
              </div>

              {/* Right Column: Friendly Product Form */}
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
                        placeholder="Blank = Quoted on enquiry"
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
                        <option value="ready">Ready to Publish</option>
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
                        placeholder="e.g. Holsters, Snap Caps"
                        value={editing.type}
                        onChange={(e) => setEditing({ ...editing, type: e.target.value })}
                      />
                    </div>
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
                    <span>Flag for verification (caliber, fitment, or variant)</span>
                  </label>
                  <input
                    className={s.input}
                    placeholder="Verification note (e.g. Check .30-06 vs .308 stamp)"
                    value={editing.verificationNote ?? ""}
                    onChange={(e) =>
                      setEditing({ ...editing, verificationNote: e.target.value })
                    }
                  />
                </div>

                <section className={s.sectionCard}>
                  <h3 className={s.sectionTitle}>Descriptions &amp; Specs</h3>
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
                    <label htmlFor="prod-spec">Short Card Spec Line (shown on grid cards)</label>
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
                </section>

                <section className={s.sectionCard}>
                  <h3 className={s.sectionTitle}>Sub-Options (Caliber / Color)</h3>
                  <div className={s.row2}>
                    <div className={s.field}>
                      <label htmlFor="prod-var-name">Option Name</label>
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

                <section className={s.sectionCard}>
                  <h3 className={s.sectionTitle}>Storefront Categories</h3>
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
              </div>
            </div>

            <div className={s.modalFoot}>
              <div className={s.headActions}>
                {!isNew && (
                  <button
                    type="button"
                    className={`${s.btnRed} ${s.btnSm}`}
                    onClick={() => handleHideOrDelete(editing)}
                  >
                    Hide / Delete
                  </button>
                )}
                {!isNew && isEditedProduct(editing.id) && (
                  <button
                    type="button"
                    className={`${s.btnSubtle} ${s.btnSm}`}
                    onClick={() => {
                      revertProductEdit(editing.id);
                      setEditing(null);
                      flash("Reverted to shipped version");
                    }}
                  >
                    Revert Edit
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
                <button type="submit" className={s.btnGold}>
                  Save Product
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
