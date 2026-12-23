"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import {
  AirgunIcon,
  AmmoIcon,
  ArrowIcon,
  BeltIcon,
  CaseIcon,
  CloseIcon,
  KnifeIcon,
  PistolIcon,
  SearchIcon,
  TargetIcon,
} from "@/components/icons";
import {
  TOP_LEVEL,
  categoryCount,
  categoryHref,
  childrenOf,
  type Category,
} from "@/lib/categories";
import { useLiveProducts } from "@/components/LiveProductsProvider";
import { PRODUCTS } from "@/lib/products";
import c from "@/styles/category.module.css";
import s from "@/styles/storefront.module.css";

const FEATURED_COLLECTIONS = [
  {
    title: "Match & Target Air Rifles",
    spec: "PCP & Match Airguns · Diana & Umarex",
    href: "/store/shooting/airguns",
    dept: "Shooting",
    icon: AirgunIcon,
    badge: "Match Grade",
  },
  {
    title: "CO² & Match Air Pistols",
    spec: "Blowback trainers & precision pistols",
    href: "/store/shooting/air-pistols",
    dept: "Shooting",
    icon: PistolIcon,
    badge: "Blowback & Target",
  },
  {
    title: "Hard Cases & Range Bags",
    spec: "Feinwerkbau, Steyr & Diana custom protection",
    href: "/store/storage/bags-cases",
    dept: "Storage",
    icon: CaseIcon,
    badge: "Heavy Duty",
  },
  {
    title: "Tactical Ammo & Utility Boxes",
    spec: "Stackable, seal-gasket storage lockboxes",
    href: "/store/storage/ammo-boxes",
    dept: "Storage",
    icon: AmmoIcon,
    badge: "BMG Tough",
  },
  {
    title: "EDC Belts, Knives & Gear",
    spec: "Quick-release Cobra belts, maintenance tools",
    href: "/store/edc",
    dept: "EDC",
    icon: BeltIcon,
    badge: "Field Tested",
  },
  {
    title: "Inert Training Snap Caps",
    spec: "Alloy dummy rounds for safe dry-fire drills",
    href: "/store/shooting/shooting-accessories",
    dept: "Shooting",
    icon: TargetIcon,
    badge: "Training Essential",
  },
];

export default function StoreDirectory() {
  const { products: liveProducts, loaded } = useLiveProducts();
  const activeProducts = loaded ? liveProducts : PRODUCTS;
  const [q, setQ] = useState("");
  const [filterSlug, setFilterSlug] = useState<string>("all");

  /* Read ?q= on mount. Deliberately not useSearchParams(): that would opt this
     otherwise-static page into dynamic rendering and need a Suspense boundary. */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const query = params.get("q");
    if (query) setQ(query);
  }, []);

  const clear = useCallback(() => {
    setQ("");
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  const hits = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    return activeProducts.filter((p) =>
      `${p.brand} ${p.name} ${p.spec} ${p.type} ${p.id}`
        .toLowerCase()
        .includes(needle),
    );
  }, [q, activeProducts]);

  const searching = q.trim().length > 0;

  const displayedCategories = useMemo(() => {
    if (filterSlug === "all") return TOP_LEVEL;
    return TOP_LEVEL.filter((cat) => cat.slug === filterSlug);
  }, [filterSlug]);

  if (searching) {
    return (
      <section className={c.idx} id="listing">
        <div className={c.searchHead}>
          <div>
            <p className={c.searchKicker}>Search results</p>
            <h2 className={c.searchTitle}>“{q.trim()}”</h2>
            <p className={c.searchCount} aria-live="polite">
              {hits.length} {hits.length === 1 ? "line" : "lines"} across the
              whole store
            </p>
          </div>
          <button type="button" className={c.searchClearBtn} onClick={clear}>
            <CloseIcon />
            Clear search
          </button>
        </div>

        {hits.length === 0 ? (
          <div className={s.empty}>
            <p className={s.emptyTitle}>Nothing matches that.</p>
            <p className={s.emptyBody}>
              Try a shorter word, or pick a category below — everything we stock
              is inside one of them.
            </p>
            <button type="button" className={s.emptyBtn} onClick={clear}>
              Back to the categories
            </button>
          </div>
        ) : (
          <ul className={c.grid}>
            {hits.map((p, i) => (
              <li key={p.id} className={c.cell}>
                <ProductCard product={p} priority={i < 2} />
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  }

  return (
    <section className={s.directory} id="listing" aria-labelledby="store-index">
      {/* Directory controls: quick search bar and category filter tabs */}
      <div className={s.directoryControls}>
        <div className={s.directoryHead}>
          <div>
            <span className={s.directoryBadge}>Department Index</span>
            <h2 className={s.directoryTitle} id="store-index">
              Shop by Category
            </h2>
          </div>

          {/* Inline live search input */}
          <div className={s.directorySearchBox}>
            <SearchIcon className={s.directorySearchIcon} />
            <input
              type="text"
              className={s.directorySearchInput}
              placeholder="Search airguns, cases, gear, models..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            {q && (
              <button
                type="button"
                className={s.directorySearchClear}
                onClick={clear}
                aria-label="Clear input"
              >
                <CloseIcon width={14} height={14} />
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills */}
        <div className={s.catFilterRail} role="tablist" aria-label="Filter departments">
          <button
            type="button"
            className={`${s.catFilterPill} ${filterSlug === "all" ? s.catFilterPillActive : ""}`}
            onClick={() => setFilterSlug("all")}
          >
            All Departments
            <span className={s.catFilterCount}>{TOP_LEVEL.length}</span>
          </button>
          {TOP_LEVEL.map((cat) => {
            const n = loaded
              ? liveProducts.filter((p) => p.cats.includes(cat.slug)).length
              : categoryCount(cat);
            return (
              <button
                key={cat.slug}
                type="button"
                className={`${s.catFilterPill} ${filterSlug === cat.slug ? s.catFilterPillActive : ""}`}
                onClick={() => setFilterSlug(cat.slug)}
              >
                {cat.name}
                <span className={s.catFilterCount}>{n > 0 ? n : "—"}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Categories Grid with High-Res AI Photography */}
      <ul className={s.directoryGrid}>
        {displayedCategories.map((cat, idx) => {
          const n = loaded
            ? liveProducts.filter((p) => p.cats.includes(cat.slug)).length
            : categoryCount(cat);
          const subcats = childrenOf(cat.slug);
          const thumbnailSrc = cat.thumbnail || cat.hero;
          const deptIndex = String(idx + 1).padStart(2, "0");

          return (
            <li key={cat.slug} className={s.dirItem}>
              <div className={s.dirCard}>
                <Link
                  className={s.shotWrapper}
                  href={categoryHref(cat)}
                  aria-label={`Browse ${cat.name} department`}
                >
                  <div className={s.shot}>
                    <Image
                      src={thumbnailSrc}
                      alt={cat.name}
                      fill
                      priority={idx < 2}
                      sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                      className={s.shotImg}
                    />
                    <div className={s.shotOverlay} />
                    <div className={s.shotTopBar}>
                      <span className={s.shotDept}>DEPT // {deptIndex}</span>
                      <span className={s.shotStockBadge}>
                        {n > 0 ? `${n} ${n === 1 ? "Line" : "Lines"}` : "Consultation"}
                      </span>
                    </div>
                  </div>
                </Link>

                <div className={s.cardContent}>
                  <div className={s.cardHead}>
                    <h3 className={s.dirName}>
                      <Link href={categoryHref(cat)} className={s.dirNameLink}>
                        {cat.name}
                      </Link>
                    </h3>
                    <p className={s.dirDescription}>{cat.short}</p>
                  </div>

                  {/* Subcategories quick chips */}
                  {subcats.length > 0 && (
                    <div className={s.subcatChipGroup}>
                      {subcats.slice(0, 4).map((sub) => (
                        <Link
                          key={sub.slug}
                          href={categoryHref(sub)}
                          className={s.subcatChip}
                        >
                          {sub.name}
                        </Link>
                      ))}
                      {subcats.length > 4 && (
                        <Link href={categoryHref(cat)} className={s.subcatMore}>
                          +{subcats.length - 4} more
                        </Link>
                      )}
                    </div>
                  )}

                  <div className={s.cardActionRow}>
                    <Link className={s.dirExploreBtn} href={categoryHref(cat)}>
                      <span>Explore Department</span>
                      <ArrowIcon className={s.dirExploreArrow} width={13} height={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Trust & Guarantee Strip */}
      <div className={s.trustBar}>
        <div className={s.trustItem}>
          <div className={s.trustIconBox}>🛡️</div>
          <div>
            <h4 className={s.trustTitle}>100% License-Free</h4>
            <p className={s.trustSub}>Fully compliant with Indian Arms Act, 1959 parameters.</p>
          </div>
        </div>
        <div className={s.trustItem}>
          <div className={s.trustIconBox}>🎯</div>
          <div>
            <h4 className={s.trustTitle}>Authorized Global Brands</h4>
            <p className={s.trustSub}>Official imports from Feinwerkbau, Diana, Steyr & Umarex.</p>
          </div>
        </div>
        <div className={s.trustItem}>
          <div className={s.trustIconBox}>📦</div>
          <div>
            <h4 className={s.trustTitle}>Pan-India Insured Dispatch</h4>
            <p className={s.trustSub}>Rigidly packed, verified and tracked to your doorstep.</p>
          </div>
        </div>
        <div className={s.trustItem}>
          <div className={s.trustIconBox}>💬</div>
          <div>
            <h4 className={s.trustTitle}>Direct WhatsApp Desk</h4>
            <p className={s.trustSub}>Speak with an arms specialist for quotes & advice.</p>
          </div>
        </div>
      </div>

      {/* Featured Sub-Departments & Equipment Collections */}
      <section className={s.popularSection} aria-labelledby="featured-gear-title">
        <div className={s.popularHead}>
          <div>
            <span className={s.popularEyebrow}>Quick Navigation</span>
            <h3 className={s.popularTitle} id="featured-gear-title">
              Featured Gear &amp; Specialized Lines
            </h3>
          </div>
          <p className={s.popularDesc}>
            Direct access to our most requested air rifles, target handguns, and protective storage solutions.
          </p>
        </div>

        <div className={s.popularGrid}>
          {FEATURED_COLLECTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.title} href={item.href} className={s.popularCard}>
                <div className={s.popularIconWrap}>
                  <Icon className={s.popularIcon} />
                </div>
                <div className={s.popularInfo}>
                  <div className={s.popularTop}>
                    <span className={s.popularDept}>{item.dept}</span>
                    <span className={s.popularBadge}>{item.badge}</span>
                  </div>
                  <h4 className={s.popularCardTitle}>{item.title}</h4>
                  <p className={s.popularCardSpec}>{item.spec}</p>
                </div>
                <div className={s.popularArrow}>
                  <ArrowIcon width={14} height={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </section>
  );
}
