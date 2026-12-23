"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { buildRow, type HomeRow } from "@/lib/home-content";
import { useLiveProducts } from "@/components/LiveProductsProvider";
import { revealOnScroll } from "@/lib/reveal";
import { FAMILY_LABELS } from "@/lib/products";
import { categoryHrefForFamily } from "@/lib/categories";
import ProductCard from "@/components/ProductCard";
import { ArrowIcon } from "./icons";
import s from "@/styles/dynamic-home.module.css";

/**
 * One category row.
 *
 * The heading is whatever the admin typed ("Hot Today", "Ammo Box", …) and the
 * cards are seeded from the row's category. A category that cannot fill four
 * cards is topped up from the rest of the inventory, and those cards carry a
 * "from <category>" tag so the row never pretends a product belongs somewhere
 * it does not.
 */
export default function ProductRow({
  row,
  viewAllHref,
  viewAllLabel = "View all",
}: {
  row: HomeRow;
  /**
   * Where the row's link goes. Defaults to the store (filtered, when the row
   * is seeded from one category).
   */
  viewAllHref?: string;
  /** What that link says. The landing page asks for "Go to Store". */
  viewAllLabel?: string;
}) {
  const { products: liveProducts } = useLiveProducts();
  const entries = buildRow(row, liveProducts);
  const ref = useRef<HTMLDivElement>(null);

  /* Staggered entrance. `data-reveal` is set from JS, so with JavaScript off
     nothing is ever hidden — the cards simply render. */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cards = [...el.querySelectorAll<HTMLElement>("[data-card]")];
    return revealOnScroll(el, cards, { staggerMs: 60 });
  }, [row.id]);

  const allHref =
    viewAllHref ??
    (row.family === "all" ? "/store" : categoryHrefForFamily(row.family));

  return (
    <section className={s.row} ref={ref} aria-labelledby={`row-${row.id}`}>
      <div className={s.rowHead}>
        <div className={s.rowTitleWrap}>
          <h2 className={s.rowTitle} id={`row-${row.id}`}>
            {row.title}
          </h2>
          {row.subtitle && <p className={s.rowSub}>{row.subtitle}</p>}
        </div>
        <Link className={s.rowCta} href={allHref}>
          {viewAllLabel} <ArrowIcon width={15} height={15} />
        </Link>
      </div>

      <div className={s.grid}>
        {entries.map(({ product }) => (
          <div key={`${row.id}-${product.id}`} data-card style={{ display: "flex", minWidth: 0 }}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
