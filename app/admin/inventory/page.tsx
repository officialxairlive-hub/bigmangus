"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, SearchIcon } from "@/components/icons";
import { FAMILY_LABELS, PRODUCTS, type ProductFamily } from "@/lib/products";
import s from "@/styles/admin/admin.module.css";

/**
 * Inventory, read from the same `lib/products.ts` the storefront renders.
 *
 * There is deliberately no second copy of the catalogue in here. The previous
 * version of this page held its own hard-coded product list — "Tactical Bullet
 * Holder", "$29.99", "45 in stock" — none of which existed anywhere else. That
 * is exactly how an admin ends up disagreeing with the shop: you edit one and
 * the other keeps selling the old thing. This reads the single source, so the
 * two cannot drift.
 *
 * It is read-only because the source is a TypeScript file, not a table. The
 * moment there is a backend this becomes the edit form for it; until then,
 * pretending to save would be worse than showing the truth.
 */

const FAMILIES = [...new Set(PRODUCTS.map((p) => p.family))];

export default function InventoryManager() {
  const [family, setFamily] = useState<ProductFamily | "all">("all");
  const [q, setQ] = useState("");

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (family !== "all" && p.family !== family) return false;
      if (!needle) return true;
      return `${p.brand} ${p.name} ${p.spec} ${p.id}`
        .toLowerCase()
        .includes(needle);
    });
  }, [family, q]);

  return (
    <div>
      <h1 className={s.pageTitle}>Inventory</h1>
      <p className={s.pageLede}>
        Every line the store is selling, read from the same catalogue the
        storefront renders — so this page and the shop can never disagree.
      </p>

      <div className={s.statRow}>
        <div className={s.stat}>
          <span className={s.statValue}>{PRODUCTS.length}</span>
          <span className={s.statLabel}>Lines listed</span>
        </div>
        <div className={s.stat}>
          <span className={s.statValue}>{FAMILIES.length}</span>
          <span className={s.statLabel}>Categories filled</span>
        </div>
        <div className={s.stat}>
          <span className={s.statValue}>{PRODUCTS.length}</span>
          <span className={s.statLabel}>With a photograph</span>
        </div>
        <div className={s.stat}>
          <span className={s.statValue}>0</span>
          <span className={s.statLabel}>With a published price</span>
        </div>
      </div>

      <div className={s.toolbar}>
        <div className={s.chipRow} role="group" aria-label="Filter by category">
          <button
            type="button"
            className={`${s.chip} ${family === "all" ? s.chipOn : ""}`}
            aria-pressed={family === "all"}
            onClick={() => setFamily("all")}
          >
            All <span className={s.chipCount}>{PRODUCTS.length}</span>
          </button>
          {FAMILIES.map((f) => {
            const on = family === f;
            const n = PRODUCTS.filter((p) => p.family === f).length;
            return (
              <button
                key={f}
                type="button"
                className={`${s.chip} ${on ? s.chipOn : ""}`}
                aria-pressed={on}
                onClick={() => setFamily(on ? "all" : f)}
              >
                {FAMILY_LABELS[f]} <span className={s.chipCount}>{n}</span>
              </button>
            );
          })}
        </div>

        <label className={s.search}>
          <SearchIcon className={s.searchGlyph} />
          <span className={s.srOnly}>Search inventory</span>
          <input
            type="search"
            className={s.input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, brand or reference"
          />
        </label>
      </div>

      <p className={s.tally} aria-live="polite">
        Showing {shown.length} of {PRODUCTS.length}
      </p>

      <div className={s.tableWrap}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">Brand</th>
              <th scope="col">Category</th>
              <th scope="col">Configuration</th>
              <th scope="col">Reference</th>
              <th scope="col">Price</th>
              <th scope="col">Store</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.id}>
                <td>
                  <span className={s.cellProduct}>
                    <span className={s.thumb}>
                      <Image
                        src={p.image}
                        alt=""
                        width={160}
                        height={120}
                        sizes="56px"
                      />
                    </span>
                    <span className={s.cellName}>{p.name}</span>
                  </span>
                </td>
                <td className={s.cellMuted}>{p.brand}</td>
                <td>
                  <span className={s.badge}>{FAMILY_LABELS[p.family]}</span>
                </td>
                <td className={s.cellMuted}>{p.spec}</td>
                <td>
                  <code className={s.code}>{p.id}</code>
                </td>
                <td>
                  <span className={s.badgeQuiet}>On enquiry</span>
                </td>
                <td>
                  <Link className={s.rowLink} href={`/store/${p.id}`}>
                    View <ArrowIcon width={13} height={13} />
                  </Link>
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={7} className={s.cellEmpty}>
                  Nothing matches that search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className={s.notice}>
        <p className={s.noticeTitle}>This page is read-only, on purpose.</p>
        <p className={s.noticeBody}>
          The catalogue lives in a source file, so edits made here could not
          survive — they would be wiped on the next deploy, and the shop would
          quietly disagree with the admin in the meantime. Adding, editing and
          retiring products, and tracking stock levels, need a database: once{" "}
          <code className={s.code}>lib/supabase.ts</code> points at a real
          project, this becomes the edit form for it.
        </p>
      </div>
    </div>
  );
}