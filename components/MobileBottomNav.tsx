"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { PhoneIcon, SearchIcon, WhatsAppIcon } from "@/components/icons";
import { BRAND } from "@/lib/site";
import { generalEnquiryLink } from "@/lib/enquiry";
import { PRODUCTS } from "@/lib/products";
import s from "@/styles/mobile-nav.module.css";

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}

function BagIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8h12l1 12H5L6 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

const QUICK_CATS = [
  { label: "Shooting", href: "/store/shooting" },
  { label: "Holsters", href: "/store/shooting/shooting-accessories/pistol-accessories" },
  { label: "Speed Loaders", href: "/store/shooting/speed-loaders" },
  { label: "Knives & Tools", href: "/store/edc/knives" },
  { label: "EDC Gear", href: "/store/edc" },
  { label: "Storage", href: "/store/storage" },
];

/**
 * Floating iOS-style bottom navigation pill dock (< 900px) with built-in
 * instant live product search sheet that works on every page.
 */
export default function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter((p) =>
      `${p.name} ${p.brand} ${p.spec} ${p.type} ${p.sku ?? ""} ${p.fitment ?? ""} ${p.cats.join(" ")}`
        .toLowerCase()
        .includes(needle)
    );
  }, [q]);

  if (!pathname) return null;
  if (pathname.startsWith("/admin")) return null;

  const parts = pathname.split("/").filter(Boolean);
  const isProductDetail =
    parts[0] === "store" &&
    parts.length === 2 &&
    !["shooting", "edc", "storage", "self-defence", "merchandise"].includes(parts[1]);

  if (isProductDetail) return null;

  const isHome = pathname === "/";
  const isStore = pathname.startsWith("/store");

  return (
    <>
      <nav className={s.dock} aria-label="Mobile app navigation">
        <Link href="/" className={`${s.item} ${isHome ? s.itemActive : ""}`}>
          <HomeIcon className={s.icon} />
          <span>Home</span>
        </Link>

        <Link href="/store" className={`${s.item} ${isStore && !searchOpen ? s.itemActive : ""}`}>
          <BagIcon className={s.icon} />
          <span>Store</span>
        </Link>

        <button
          type="button"
          className={`${s.item} ${searchOpen ? s.itemActive : ""}`}
          onClick={() => setSearchOpen(true)}
          aria-expanded={searchOpen}
          aria-label="Open live search"
        >
          <SearchIcon className={s.icon} />
          <span>Search</span>
        </button>

        <a href={BRAND.phoneHref} className={s.item}>
          <PhoneIcon className={s.icon} />
          <span>Call</span>
        </a>

        <a
          href={generalEnquiryLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={`${s.item} ${s.itemCta}`}
          aria-label="Enquire on WhatsApp"
        >
          <WhatsAppIcon className={s.icon} />
          <span>WhatsApp</span>
        </a>
      </nav>

      {searchOpen && (
        <div className={s.searchOverlay} role="dialog" aria-modal="true" aria-label="Search Big Man Guns">
          <div className={s.searchHead}>
            <form
              className={s.searchPill}
              onSubmit={(e) => {
                e.preventDefault();
                if (q.trim()) {
                  setSearchOpen(false);
                  router.push(`/store?q=${encodeURIComponent(q.trim())}`);
                }
              }}
            >
              <SearchIcon className={s.searchPillIcon} />
              <input
                ref={inputRef}
                type="search"
                className={s.searchInput}
                placeholder="Search holsters, snap caps, grips…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                enterKeyHint="search"
                autoComplete="off"
              />
              {q && (
                <button
                  type="button"
                  className={s.clearBtn}
                  onClick={() => {
                    setQ("");
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </form>
            <button
              type="button"
              className={s.cancelBtn}
              onClick={() => setSearchOpen(false)}
            >
              Cancel
            </button>
          </div>

          <div className={s.searchScroll}>
            {!q.trim() && (
              <>
                <p className={s.sheetLabel}>Quick Categories</p>
                <div className={s.quickChips}>
                  {QUICK_CATS.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className={s.quickChip}
                      onClick={() => setSearchOpen(false)}
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </>
            )}

            <p className={s.sheetLabel}>
              {q.trim()
                ? `${results.length} result${results.length === 1 ? "" : "s"}`
                : "Popular Products"}
            </p>

            {results.length === 0 ? (
              <div className={s.emptySearch}>
                No products match &ldquo;{q}&rdquo;. Try another keyword like 1911, Beretta, belt, or snap caps.
              </div>
            ) : (
              <div className={s.resultsList}>
                {results.map((p) => (
                  <Link
                    key={p.id}
                    href={`/store/${p.id}`}
                    className={s.resultCard}
                    onClick={() => setSearchOpen(false)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.name} className={s.resultImg} />
                    <div className={s.resultText}>
                      <div className={s.resultBrand}>{p.brand}</div>
                      <div className={s.resultName}>{p.name}</div>
                      <div className={s.resultSpec}>{p.spec}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
