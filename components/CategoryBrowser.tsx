"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { useLiveProducts } from "@/components/LiveProductsProvider";
import type { Category } from "@/lib/categories";
import type { Product } from "@/lib/products";
import c from "@/styles/category.module.css";
import s from "@/styles/storefront.module.css";

type SortKey = "featured" | "name-asc" | "name-desc";

const PAGE_SIZES = [20, 40, 80] as const;
type PageSize = (typeof PAGE_SIZES)[number] | "all";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "name-asc", label: "Name: A–Z" },
  { key: "name-desc", label: "Name: Z–A" },
];

const toggle = (list: string[], value: string): string[] =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

interface CategoryBrowserProps {
  category: Category;
  products: Product[];
  subcategories: string[];
  brands: string[];
}

export default function CategoryBrowser({
  category,
  products: initialProducts,
  subcategories: initialSubcategories,
  brands: initialBrands,
}: CategoryBrowserProps) {
  const { products: liveProducts, loaded } = useLiveProducts();
  const products = useMemo(
    () =>
      loaded
        ? liveProducts.filter((p) => p.cats.includes(category.slug))
        : initialProducts,
    [loaded, liveProducts, category.slug, initialProducts]
  );
  const subcategories = useMemo(() => {
    if (!loaded) return initialSubcategories;
    const seen: string[] = [];
    for (const p of products) {
      if (!seen.includes(p.type)) seen.push(p.type);
    }
    return seen;
  }, [loaded, products, initialSubcategories]);
  const brands = useMemo(() => {
    if (!loaded) return initialBrands;
    const seen: string[] = [];
    for (const p of products) {
      if (!seen.includes(p.brand)) seen.push(p.brand);
    }
    return seen.sort((a, b) => a.localeCompare(b));
  }, [loaded, products, initialBrands]);

  const [types, setTypes] = useState<string[]>([]);
  const [brandSel, setBrandSel] = useState<string[]>([]);
  const [sort, setSort] = useState<SortKey>("featured");
  const [q, setQ] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [perPage, setPerPage] = useState<PageSize>(20);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [types, brandSel, q, sort, perPage]);

  const shown = useMemo(() => {
    let arr = products;
    if (types.length) arr = arr.filter((p) => types.includes(p.type));
    if (brandSel.length) arr = arr.filter((p) => brandSel.includes(p.brand));
    if (q.trim()) arr = arr.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
    if (sort === "name-asc") arr = [...arr].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "name-desc") arr = [...arr].sort((a, b) => b.name.localeCompare(a.name));
    return arr;
  }, [products, types, brandSel, q, sort]);

  const activeCount = types.length + brandSel.length + (q.trim() ? 1 : 0);
  const hasFilters = subcategories.length > 1 || brands.length > 1;

  const size = perPage === "all" ? shown.length : perPage;
  const pageCount = Math.max(1, Math.ceil(shown.length / size));
  const current = Math.min(page, pageCount);
  const from = shown.length === 0 ? 0 : (current - 1) * size + 1;
  const to = Math.min(current * size, shown.length);
  const pageItems = perPage === "all" ? shown : shown.slice(from - 1, to);

  const clearAll = useCallback(() => {
    setTypes([]);
    setBrandSel([]);
    setQ("");
  }, []);

  return (
    <section className={c.listing} id="listing">
      <div className={c.toolbar}>
        <p className={c.barCount} aria-live="polite">
          <strong>{from}–{to}</strong> of {shown.length} {shown.length === 1 ? "product" : "products"}
          {activeCount > 0 && <span> ({products.length} total)</span>}
        </p>

        <div className={c.barGroup}>
          <label className={c.barField}>
            <span className={c.barLabel}>Per Page</span>
            <select
              className={c.barSelect}
              value={perPage}
              onChange={(e) => {
                const v = e.target.value;
                setPerPage(v === "all" ? "all" : Number(v) as PageSize);
              }}
            >
              {PAGE_SIZES.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
              <option value="all">All</option>
            </select>
          </label>

          <label className={c.barField}>
            <span className={c.barLabel}>Sort By</span>
            <select
              className={c.barSelect}
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
            >
              {SORTS.map((o) => (
                <option key={o.key} value={o.key}>{o.label}</option>
              ))}
            </select>
          </label>
        </div>

        <div className={c.barEnd}>
          <label className={c.search}>
            <SearchIcon className={c.searchGlyph} />
            <span className={s.srOnly}>Search this category</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={"Search " + category.name}
              className={c.searchInput}
            />
            {q && (
              <button
                type="button"
                className={c.searchClear}
                onClick={() => setQ("")}
                aria-label="Clear search"
              >
                <CloseIcon />
              </button>
            )}
          </label>

          {hasFilters && (
            <button
              type="button"
              className={c.filterBtn}
              aria-expanded={filtersOpen}
              aria-controls="cat-rail"
              onClick={() => setFiltersOpen((v) => !v)}
            >
              Filters
              {activeCount > 0 && <span className={c.filterBadge}>{activeCount}</span>}
            </button>
          )}
        </div>
      </div>

      {hasFilters && (
        <div className={c.pillsBar} aria-label="Filters">
          {subcategories.length > 1 && (
            <div className={c.pillGroup}>
              <span className={c.pillGroupLabel}>Type</span>
              <button
                type="button"
                className={c.pillChip + (types.length === 0 ? " " + c.pillChipOn : "")}
                aria-pressed={types.length === 0}
                onClick={() => setTypes([])}
              >
                All
              </button>
              {subcategories.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={c.pillChip + (types.includes(t) ? " " + c.pillChipOn : "")}
                  aria-pressed={types.includes(t)}
                  onClick={() => setTypes((v) => toggle(v, t))}
                >
                  {t}
                </button>
              ))}
            </div>
          )}

          {brands.length > 1 && (
            <div className={c.pillGroup}>
              <span className={c.pillGroupLabel}>Brand</span>
              <button
                type="button"
                className={c.pillChip + (brandSel.length === 0 ? " " + c.pillChipOn : "")}
                aria-pressed={brandSel.length === 0}
                onClick={() => setBrandSel([])}
              >
                All
              </button>
              {brands.map((b) => (
                <button
                  key={b}
                  type="button"
                  className={c.pillChip + (brandSel.includes(b) ? " " + c.pillChipOn : "")}
                  aria-pressed={brandSel.includes(b)}
                  onClick={() => setBrandSel((v) => toggle(v, b))}
                >
                  {b}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className={c.layout}>
        {hasFilters && (
          <>
            <button
              type="button"
              className={c.railScrim + (filtersOpen ? " " + c.railScrimOn : "")}
              aria-hidden={!filtersOpen}
              tabIndex={filtersOpen ? 0 : -1}
              aria-label="Close filters"
              onClick={() => setFiltersOpen(false)}
            />
            <aside id="cat-rail" className={c.rail + (filtersOpen ? " " + c.railOpen : "")} aria-label="Filters">
              <div className={c.railHead}>
                <p className={c.railTitle}>Filters</p>
                <button type="button" className={c.railClose} onClick={() => setFiltersOpen(false)} aria-label="Close filters">✕</button>
              </div>

              {subcategories.length > 1 && (
                <fieldset className={c.group}>
                  <legend className={c.groupTitle}>Type</legend>
                  <ul className={c.groupList}>
                    {subcategories.map((t) => (
                      <li key={t}>
                        <button
                          type="button"
                          className={c.opt + (types.includes(t) ? " " + c.optOn : "")}
                          aria-pressed={types.includes(t)}
                          onClick={() => setTypes((v) => toggle(v, t))}
                        >
                          <span className={c.box} aria-hidden>{types.includes(t) ? "✓" : ""}</span>
                          <span className={c.optLabel}>{t}</span>
                          <span className={c.optCount}>{products.filter((p) => p.type === t).length}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </fieldset>
              )}

              {brands.length > 1 && (
                <fieldset className={c.group}>
                  <legend className={c.groupTitle}>Brand</legend>
                  <ul className={c.groupList}>
                    {brands.map((b) => (
                      <li key={b}>
                        <button
                          type="button"
                          className={c.opt + (brandSel.includes(b) ? " " + c.optOn : "")}
                          aria-pressed={brandSel.includes(b)}
                          onClick={() => setBrandSel((v) => toggle(v, b))}
                        >
                          <span className={c.box} aria-hidden>{brandSel.includes(b) ? "✓" : ""}</span>
                          <span className={c.optLabel}>{b}</span>
                          <span className={c.optCount}>{products.filter((p) => p.brand === b).length}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </fieldset>
              )}

              <div className={c.railFoot}>
                <button type="button" className={c.railApply} onClick={() => setFiltersOpen(false)}>
                  Show {shown.length} {shown.length === 1 ? "product" : "products"}
                </button>
                {activeCount > 0 && (
                  <button type="button" className={c.railClear} onClick={clearAll}>Clear all</button>
                )}
              </div>
            </aside>
          </>
        )}

        <div className={c.results}>
          {shown.length === 0 ? (
            <div className={s.empty}>
              <p className={s.emptyTitle}>Nothing matches that.</p>
              <p className={s.emptyBody}>
                {products.length === 0 ? category.note ?? "There is nothing in this category yet." : "Try a shorter word, or clear the filter."}
              </p>
              {activeCount > 0 && <button type="button" className={s.emptyBtn} onClick={clearAll}>Clear filters</button>}
            </div>
          ) : (
            <ul className={c.grid}>
              {pageItems.map((p, i) => (
                <li key={p.id} className={c.cell}>
                  <ProductCard product={p} priority={i < 2} />
                </li>
              ))}
            </ul>
          )}

          {pageCount > 1 && (
            <nav className={c.pager} aria-label="Pagination">
              <button type="button" className={c.pagerBtn} disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                <button key={n} type="button" className={c.pagerNum + (n === current ? " " + c.pagerOn : "")} aria-current={n === current ? "page" : undefined} onClick={() => setPage(n)}>{n}</button>
              ))}
              <button type="button" className={c.pagerBtn} disabled={current === pageCount} onClick={() => setPage(current + 1)}>Next</button>
            </nav>
          )}

          {shown.length > 0 && (
            <p className={c.footNote}>
              Every line is quoted on enquiry — press Enquire on any product and the reference is carried into the message.{" "}
              <Link href="/store">Browse all categories</Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
