"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import s from "@/styles/products.module.css";
import { PRODUCT_TABS, STORE_ITEMS, inr, type ProductTab } from "@/lib/products";

function Star() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 1.6l2.47 5.3 5.53.72-4.06 4.03.99 5.75L10 14.7l-4.93 2.7.99-5.75L2 7.62l5.53-.72z" />
    </svg>
  );
}

function Stars({ rating }: { rating: number }) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <span className={s.stars} aria-label={`Rated ${rating} out of 5`}>
      <span className={s.starsRow}>
        <Star />
        <Star />
        <Star />
        <Star />
        <Star />
      </span>
      <span className={s.starsFill} style={{ width: `${pct}%` }}>
        <span className={s.starsInner}>
          <Star />
          <Star />
          <Star />
          <Star />
          <Star />
        </span>
      </span>
    </span>
  );
}

/**
 * "Popular products" — the tabbed product grid. Cards are white on the
 * off-white page, the image sits in a fixed 1:1 box with `contain` so the
 * very wide rifle shots and the square pistol shots all read at one size.
 */
export default function ProductGrid({ onAdd }: { onAdd?: () => void }) {
  const [tab, setTab] = useState<ProductTab>("all");

  const items = useMemo(
    () => (tab === "all" ? STORE_ITEMS : STORE_ITEMS.filter((p) => p.tab === tab)),
    [tab],
  );

  return (
    <section id="popular" className={s.section}>
      <div className={s.inner}>
        <div className={s.head}>
          <span className={s.eyebrow}>In stock now</span>
          <h2 className={s.title}>Popular products</h2>
        </div>

        <div className={s.tabs} role="tablist" aria-label="Product categories">
          {PRODUCT_TABS.map((t) => {
            const n =
              t.key === "all"
                ? STORE_ITEMS.length
                : STORE_ITEMS.filter((p) => p.tab === t.key).length;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                className={`${s.tab} ${tab === t.key ? s.tabOn : ""}`}
                onClick={() => setTab(t.key)}
              >
                {t.label}
                <span className={s.tabCount}>{n}</span>
              </button>
            );
          })}
        </div>

        <ul className={s.grid}>
          {items.map((p) => (
            <li key={p.id} className={s.card}>
              <div className={s.media}>
                {p.badge && (
                  <span
                    className={`${s.badge} ${
                      p.badge === "Sale"
                        ? s.badgeSale
                        : p.badge === "New"
                          ? s.badgeNew
                          : s.badgeHot
                    }`}
                  >
                    {p.badge}
                  </span>
                )}
                <Image
                  src={p.image}
                  alt={p.name}
                  width={640}
                  height={480}
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 300px"
                  className={s.img}
                />
              </div>

              <div className={s.body}>
                <span className={s.brand}>{p.brand}</span>
                <h3 className={s.name}>{p.name}</h3>

                <div className={s.meta}>
                  <Stars rating={p.rating} />
                  <span className={s.reviews}>
                    {p.rating.toFixed(1)} · {p.reviews} reviews
                  </span>
                </div>

                <div className={s.buy}>
                  <span className={s.priceWrap}>
                    <span className={s.price}>{inr(p.price)}</span>
                    {p.was && <span className={s.was}>{inr(p.was)}</span>}
                  </span>
                  <button type="button" className={s.addBtn} onClick={onAdd}>
                    Add to cart
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className={s.foot}>
          <a className={s.allBtn} href="/store">
            View all products
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
