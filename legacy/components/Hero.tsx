"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import s from "@/styles/hero.module.css";
import CategoryBar from "./CategoryBar";
import HeroSlideshow from "./HeroSlideshow";
import { HERO_SLIDES, NAV_CATEGORIES } from "@/lib/categories";
import ProductWheel, { type Product } from "./ProductWheel";
import ProductGrid from "./ProductGrid";
import {
  AirgunIcon,
  AmmoIcon,
  ApparelIcon,
  ArrowIcon,
  BeltIcon,
  CartIcon,
  CleaningIcon,
  Co2Icon,
  HolsterIcon,
  LocationPinIcon,
  ProfileIcon,
  SearchIcon,
  SpeedLoaderIcon,
  TargetIcon,
} from "./icons";

const PRODUCTS: Product[] = [
  {
    key: "holsters",
    label: "Holsters",
    short: "Holsters",
    href: "#holsters",
    blurb: "Heavy-duty Kydex & leather holsters engineered for secure, rapid draw.",
    image: "/categories/holsters.jpg",
    Icon: HolsterIcon,
  },
  {
    key: "snap-caps",
    label: "Snap Caps",
    short: "Snap Caps",
    href: "#snap-caps",
    blurb: "Inert dummy training rounds for tactical dry-fire drills & malfunction clearing.",
    image: "/categories/snap-caps.jpg",
    Icon: AmmoIcon,
  },
  {
    key: "belts",
    label: "Belts",
    short: "Belts",
    href: "#belts",
    blurb: "Reinforced 1.75\" tactical gun belts with Cobra quick-release buckles.",
    image: "/categories/belts.jpg",
    Icon: BeltIcon,
  },
  {
    key: "air-guns",
    label: "Air Guns",
    short: "Air Guns",
    href: "#air-guns",
    blurb: "High-velocity precision PCP & break-barrel tactical air rifles.",
    image: "/categories/air-guns.jpg",
    Icon: AirgunIcon,
  },
  {
    key: "co2-guns",
    label: "CO² Guns",
    short: "CO² Guns",
    href: "#co2-guns",
    blurb: "Tactical blowback CO² combat pistols with metal slides & authentic handling.",
    image: "/categories/co2-guns.jpg",
    Icon: Co2Icon,
  },
  {
    key: "cleaning-kits",
    label: "Weapon Cleaning Kits",
    short: "Cleaning",
    href: "#cleaning-kits",
    blurb: "Professional tactical field rods, phosphor brushes, bore snakes & CLP.",
    image: "/categories/cleaning-kits.jpg",
    Icon: CleaningIcon,
  },
  {
    key: "speed-loaders",
    label: "Speed Loaders",
    short: "Speed Loaders",
    href: "#speed-loaders",
    blurb: "Billet CNC aluminum speedloaders for instantaneous cylinder reloads.",
    image: "/categories/speed-loaders.jpg",
    Icon: SpeedLoaderIcon,
  },
  {
    key: "apparel",
    label: "Apparel",
    short: "Apparel",
    href: "#apparel",
    blurb: "Tactical range shirts, heavy-duty caps & rugged operator apparel.",
    image: "/categories/apparel.jpg",
    Icon: ApparelIcon,
  },
  {
    key: "training",
    label: "Training & Education",
    short: "Training",
    href: "#training",
    blurb: "Defensive firearms courses, tactical combat marksmanship & safety certification.",
    image: "/categories/training.jpg",
    Icon: TargetIcon,
  },
];

const NAV = [
  { label: "Store", href: "/store" },
  { label: "Categories", href: "#categories" },
  { label: "Training", href: "#training" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

import AuthModal from "@/components/AuthModal";

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [showAuth, setShowAuth] = useState(false);

  /* The hero slideshow is the single source of truth for the yellow underline
     in the navbar ribbon — auto-advance, arrows and dots all move this one index. */
  const [slide, setSlide] = useState(0);
  const slideCount = HERO_SLIDES.length;

  const step = useCallback(
    (d: number) => setSlide((i) => (i + d + slideCount) % slideCount),
    [slideCount],
  );

  /* Autoplay never stops — `slide` in the deps restarts the countdown after any
     change, so a manual click buys a full interval before the next advance. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => step(1), 4500);
    return () => window.clearInterval(id);
  }, [step, slide]);

  const handleCheckout = (e: React.MouseEvent) => {
    e.preventDefault();
    if (cartCount > 0) {
      // In a real app, check if user is logged in via Supabase here
      // For now, always show auth modal to simulate the requirement
      setShowAuth(true);
    } else {
      alert("Your cart is empty!");
    }
  };

  return (
    <div className={s.pageWrapper} ref={rootRef}>
      <AuthModal 
        isOpen={showAuth} 
        onClose={() => setShowAuth(false)} 
        onSuccess={() => {
          setShowAuth(false);
          alert("Logged in! Proceeding to checkout...");
        }} 
      />
      {/* ---------------- 1. Pure Black Header / Navbar ---------------- */}
      <header className={s.pureBlackHeader}>
        <div className={s.topInner}>
          <a className={s.brand} href="#top" aria-label="Big Man Guns — home">
            <Image
              src="/bmg-hero-logo.png"
              alt="Big Man Guns"
              width={1024}
              height={593}
              priority
              unoptimized
              className={s.brandMark}
            />
          </a>

          <nav className={s.nav} aria-label="Primary">
            {NAV.map((n) => (
              <a key={n.label} className={s.navLink} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className={s.navContactInfo}>
            <a href="tel:9851900002" className={s.navContactLink}>
              <span className={s.navContactIcon}>📞</span>
              <span className={s.navContactText}>9851900002</span>
            </a>
            <a href="mailto:biggmanguns@gmail.com" className={s.navContactLink}>
              <span className={s.navContactIcon}>✉️</span>
              <span className={s.navContactText}>biggmanguns@gmail.com</span>
            </a>
            <a href="#location" className={s.navContactLink}>
              <span className={s.navContactIcon}>📍</span>
              <span className={s.navContactText}>Sco.156-157 Sec 9 C</span>
            </a>
          </div>

          <div className={s.topActions}>
            <div className={s.searchWrap}>
              <SearchIcon className={s.searchIconGlyph} />
              <input
                type="text"
                placeholder="Search gear, ammo, holsters..."
                className={s.searchInput}
                aria-label="Search items"
              />
            </div>
            <div className={s.whiteIconGroup}>
              <a href="#location" className={s.whiteIconLink} aria-label="Store location">
                <LocationPinIcon className={s.whiteIconGlyph} />
              </a>
              <a href="#profile" className={s.whiteIconLink} aria-label="User account">
                <ProfileIcon className={s.whiteIconGlyph} />
              </a>
              <a href="#checkout" onClick={handleCheckout} className={s.whiteIconLink} aria-label="Shopping cart" style={{ position: "relative" }}>
                <CartIcon className={s.whiteIconGlyph} />
                {cartCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: -6,
                      right: -6,
                      background: "#f5c842",
                      color: "#000",
                      fontSize: "10px",
                      fontWeight: 700,
                      borderRadius: "50%",
                      width: "16px",
                      height: "16px",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </a>
            </div>
            <a className={s.topCta} href="/store">
              Shop Store
            </a>
            <button
              className={s.menuBtn}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="hero-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <CategoryBar activeKey={HERO_SLIDES[slide].key} />

      <nav
        id="hero-menu"
        className={`${s.drawer} ${menuOpen ? s.drawerOpen : ""}`}
        aria-label="Mobile Navigation"
        aria-hidden={!menuOpen}
      >
        <div className={s.drawerHeader}>
          <a className={s.brand} href="#top" onClick={() => setMenuOpen(false)} aria-label="Big Man Guns — home">
            <span className={s.brandText}>BMG</span>
          </a>
          <button
            className={s.drawerCloseBtn}
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className={s.drawerSearch}>
          <SearchIcon className={s.searchIconGlyph} />
          <input
            type="text"
            placeholder="Search gear, ammo, holsters..."
            className={s.drawerSearchInput}
          />
        </div>

        <div className={s.drawerLinks}>
          {NAV.map((n) => (
            <a key={n.label} href={n.href} onClick={() => setMenuOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href="#categories" onClick={() => setMenuOpen(false)} className={s.drawerCta}>
            Shop all categories
          </a>
        </div>

        <div className={s.drawerContactInfo}>
          <a href="tel:9851900002" className={s.drawerContactLink}>
            <span className={s.navContactIcon}>📞</span>
            9851900002
          </a>
          <a href="mailto:biggmanguns@gmail.com" className={s.drawerContactLink}>
            <span className={s.navContactIcon}>✉️</span>
            biggmanguns@gmail.com
          </a>
          <a href="#location" className={s.drawerContactLink}>
            <span className={s.navContactIcon}>📍</span>
            Sco.156-157 Sec 9 C
          </a>
        </div>

        <div className={s.drawerCats}>
          <span className={s.drawerCatsHead}>Shop by category</span>
          {NAV_CATEGORIES.map((c) => (
            <details key={c.key} className={s.drawerCat}>
              <summary>
                <Image
                  src={`/nav/${c.key}.png`}
                  alt=""
                  width={24}
                  height={24}
                  className={s.drawerCatIcon}
                />
                <span>{c.label}</span>
              </summary>
              <div className={s.drawerCatBody}>
                {c.groups.map((g) => (
                  <div key={g.heading} className={s.drawerCatGroup}>
                    <span className={s.drawerCatHead}>{g.heading}</span>
                    <ul>
                      {g.items.map((it) => (
                        <li key={it}>
                          <a
                            href={`#${c.key}-${it
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, "-")}`}
                            onClick={() => setMenuOpen(false)}
                          >
                            {it}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>

        <div className={s.drawerActions}>
          <a href="#location" onClick={() => setMenuOpen(false)} className={s.drawerActionBtn}>
            <LocationPinIcon className={s.whiteIconGlyph} />
            <span>Locations</span>
          </a>
          <a href="#profile" onClick={() => setMenuOpen(false)} className={s.drawerActionBtn}>
            <ProfileIcon className={s.whiteIconGlyph} />
            <span>Account</span>
          </a>
          <a href="#cart" onClick={() => setMenuOpen(false)} className={s.drawerActionBtn}>
            <CartIcon className={s.whiteIconGlyph} />
            <span>Cart</span>
          </a>
        </div>
      </nav>

      {/* ---------------- 2. Hero — full-bleed slideshow + CTA bar below it ---------------- */}
      <section className={s.heroSection}>
        <h1 className={s.srOnly}>
          Big Man Guns — Airguns, Gear &amp; Training
        </h1>

        <div className={s.heroMedia}>
          <span className={s.cornerTL} aria-hidden />
          <span className={s.cornerTR} aria-hidden />
          <span className={s.cornerBL} aria-hidden />
          <span className={s.cornerBR} aria-hidden />

          <HeroSlideshow
            fullBleed
            slides={HERO_SLIDES.map((c) => ({
              key: c.key,
              label: c.label,
              src: c.slide as string,
            }))}
            index={slide}
            onSelect={setSlide}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
          />
        </div>

        {/* Below the artwork, not over it — the bar is part of the hero and
            shares its black background, so nothing covers the banners. */}
        <div className={s.heroCtas}>
          <div className={s.ctasCentered}>
            <a className={s.btnPrimary} href="/store">
              Go to store
              <ArrowIcon className={s.btnBlackArrow} />
            </a>
            <a className={s.btnGhost} href="#training">
              Training consultation
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- 3. Second Section: Categories ---------------- */}
      <section id="categories" className={s.categoriesSection}>
        <div className={s.categoriesHeader}>
          <p className={s.eyebrowCenter}>
            <span className={s.eyebrowRule} aria-hidden />
            INTERACTIVE CATALOG
            <span className={s.eyebrowRule} aria-hidden />
          </p>
          <h2 className={s.categoriesTitle}>CATEGORIES</h2>
          <p className={s.categoriesSubtitle}>
            Select a category below or interact with the wheel to explore our full line of products and training.
          </p>
        </div>

        <div className={s.stage}>
          <div className={s.stageGlow} aria-hidden />
          <ProductWheel products={PRODUCTS} />
        </div>
      </section>

      {/* ---------------- 3b. Popular products (tabbed grid) ---------------- */}
      <ProductGrid onAdd={() => setCartCount((c) => c + 1)} />

      {/* ---------------- 4. Footer ---------------- */}
      <footer className={s.bottom}>
        <span className={s.capLeft}>
          Train · Equip · Educate · Stay safe · Live ready
        </span>
        <span className={s.capMid}>
          <span className={s.scrollDot} aria-hidden />
          Big Man Guns — Authorized Premium Accessories
        </span>
        <a className={s.capRight} href="/store">
          Shop all store items
          <ArrowIcon className={s.capRightGlyph} />
        </a>
      </footer>
    </div>
  );
}