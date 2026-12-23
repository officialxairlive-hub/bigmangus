"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState , type RefObject } from "react";
import {
  BRAND,
  CATEGORY_STRIP,
  PRIMARY_NAV,
  panelColumnsFor,
  type PanelItem,
} from "@/lib/site";
import { TOP_LEVEL, categoryHref, childrenOf } from "@/lib/categories";
import { useHomeContent } from "@/lib/home-store";
import {
  ArrowIcon,
  CloseIcon,
  PhoneIcon,
  SearchIcon,
  WhatsAppIcon,
} from "./icons";
import s from "@/styles/site-header.module.css";

/**
 * The site header: one black block, two rows.
 *
 *   row 1 — logo, primary nav, phone / email, search, the icon buttons and the
 *           gold Shop Store action
 *   row 2 — the category strip, each entry carrying its own mark
 *
 * ── Two bugs lived here. Both are fixed structurally, not by timing. ───────
 *
 * 1. THE DOUBLE TAP. Every disclosure used to carry both a hover-intent
 *    handler and a click toggle over the *same* state. On a touch device the
 *    browser synthesises `mouseenter` before `click`, so the first tap opened
 *    the panel and the click that followed closed it again; the second tap
 *    worked only because `mouseenter` no longer fired. Measured order on
 *    Chromium: pointerdown → touchstart → pointerup → mouseover → mouseenter →
 *    mousedown → focus → [opened] → mouseup → click → [closed]. WebKit orders
 *    those differently, which is why an iPhone behaved unlike an Android
 *    phone. `onFocus` fires on tap too, so it was a second contributor.
 *
 *    Fix: hover intent runs only for `pointerType === "mouse"`, focus intent
 *    only when the focus is `:focus-visible` (keyboard), and every disclosure
 *    is now a SEPARATE control from the link beside it. One control, one job —
 *    so there is no longer a piece of state that two inputs can fight over.
 *
 * 2. THE SHOP BUTTON. "Shop Store" was a <button> that only opened the mega
 *    panel, and `.mega` is `display: none` below 1024px — so on a phone it
 *    opened a panel with no rendered size and the tap appeared to do nothing.
 *    It is now a real <Link href="/store">, with the disclosure moved onto its
 *    own caret button that is desktop-only, exactly where the panel is.
 *
 * The mega panel opens on hover *and* click for a mouse, Escape closes it and
 * returns focus to its trigger, and a click outside dismisses it. Nothing
 * important is reachable only by hover — the drawer carries every link.
 */
/**
 * One item in a category panel, drawn to whatever depth the tree goes.
 *
 * The reference shows three levels in places — SIGHTS > RIFLE SIGHTS > a list —
 * and two everywhere else. Rather than hard-code that, the same component draws
 * every level and the styling comes from `depth`, so a category that gains a
 * level needs no change here.
 *
 * A category with children is a heading (bold, then links under it); a leaf is
 * just a link. That is the whole rule, and it is the same rule at every depth,
 * which is what makes the five panels read as one menu.
 */
function PanelNode({
  item,
  depth,
  firstRef,
}: {
  item: PanelItem;
  depth: number;
  firstRef?: RefObject<HTMLAnchorElement | null>;
}) {
  const hasKids = item.children.length > 0;
  const headingClass =
    depth === 0 ? s.catPanelGroupHead : s.catPanelSubHead;

  return (
    <div className={depth === 0 ? s.catPanelGroup : s.catPanelSubGroup}>
      {hasKids ? (
        <Link className={headingClass} href={item.href} ref={firstRef}>
          {item.label}
        </Link>
      ) : (
        <Link className={s.catPanelLeaf} href={item.href} ref={firstRef}>
          {item.label}
        </Link>
      )}
      {hasKids && (
        <ul className={s.catPanelList}>
          {item.children.map((child) => (
            <li key={child.href}>
              <PanelNode item={child} depth={depth + 1} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const { brand, socialReels } = useHomeContent();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  /* Which drawer groups are expanded — a list, so opening one never collapses
     another. */
  const [openGroups, setOpenGroups] = useState<string[]>([]);
  /** Which category's panel is open. null = closed. */
  const [openCat, setOpenCat] = useState<string | null>(null);
  /** Derived, so there is only ever ONE piece of panel state to keep honest. */

  const closeTimer = useRef(0);
  const catTimer = useRef(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const firstPanelLinkRef = useRef<HTMLAnchorElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const searchBtnRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  /**
   * Run `fn` only for a real mouse.
   *
   * This is the double-tap fix in one place. A touch tap fires `pointerenter`
   * with `pointerType === "touch"`, a stylus with `"pen"` — neither should ever
   * open a hover menu.
   */
  const mouseOnly =
    (fn: () => void) =>
    (e: React.PointerEvent): void => {
      if (e.pointerType === "mouse") fn();
    };

  /* ---- publish the real header height ----
     The hero fills the fold with `calc(100svh - var(--header-h))`, so it needs
     to know how tall this actually is — and that is not a constant, because the
     bar drops elements at 1320px and shrinks on a phone. A ResizeObserver keeps
     it honest through both. */
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const publish = () => {
      const root = document.documentElement;
      const h = el.offsetHeight;
      if (h > 0) root.style.setProperty("--header-h", `${h}px`);
      // the layout viewport, which is not always what 100svh resolves to
      root.style.setProperty("--fold-h", `${window.innerHeight}px`);
    };
    publish();
    const ro = new ResizeObserver(publish);
    ro.observe(el);
    // ResizeObserver on the bar cannot see a window resize when the bar's own
    // height has not changed, so listen for that too
    window.addEventListener("resize", publish);
    window.addEventListener("orientationchange", publish);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", publish);
      window.removeEventListener("orientationchange", publish);
    };
  }, []);

  /* ---- hover intent: a diagonal move into the panel must not close it ---- */
  const openPanel = useCallback((slug: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenCat(slug);
  }, []);
  const closePanel = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenCat(null), 220);
  }, []);

  /**
   * Cancel a pending close.
   *
   * `closePanel` deliberately delays, so a diagonal move between two adjacent
   * categories does not blink the panel shut and open again. The panel itself
   * had nothing to cancel that timer, so travelling from the category down INTO
   * the open panel left the nav (firing `closePanel`) and the 140ms timer then
   * closed the panel the visitor was reaching for. The panel now holds itself
   * open whenever the pointer is inside it.
   */
  const holdPanel = useCallback(() => {
    window.clearTimeout(closeTimer.current);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(catTimer.current);
    },
    [],
  );

  /* ---- Escape, and click-outside ---- */
  useEffect(() => {
    if (!openCat && !drawerOpen && !searchOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (searchOpen) {
        setSearchOpen(false);
        searchBtnRef.current?.focus();
        return;
      }
      if (openCat) {
        /* If focus is inside the panel it is about to be hidden, which would
           strand the caret. Move it to the menu button, which is a real
           control, before closing. */
        const panel = document.getElementById("cat-panel");
        if (panel?.contains(document.activeElement)) {
          menuBtnRef.current?.focus();
        }
        setOpenCat(null);
      }
      if (drawerOpen) {
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
      setOpenCat(null);
    };
    const onDown = (e: PointerEvent) => {
      if (openCat && !wrapRef.current?.contains(e.target as Node)) {
        setOpenCat(null);
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [openCat, drawerOpen, searchOpen]);

  /* ---- lock the page behind the drawer and the search sheet ---- */
  useEffect(() => {
    if (!drawerOpen && !searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen, searchOpen]);

  /* Focus the field when the search sheet opens. */
  useEffect(() => {
    if (!searchOpen) return;
    const t = window.setTimeout(() => searchInputRef.current?.focus(), 30);
    return () => window.clearTimeout(t);
  }, [searchOpen]);

  /* ---- close overlays on navigation ---- */
  useEffect(() => {
    setOpenCat(null);
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const isActive = (href: string) => href !== "/store" && pathname === href;

  return (
    <>
      {/* One bar. No second strip. */}
      <header className={s.bar} ref={barRef}>
        <div className={s.megaWrap} ref={wrapRef} onMouseLeave={closePanel}>
          <div className={s.barInner}>
            <Link className={s.brand} href="/" aria-label={`${BRAND.name} — home`}>
              <Image
                src="/bmg-hero-logo.png"
                alt={BRAND.name}
                width={1024}
                height={593}
                priority
                unoptimized
                className={s.brandMark}
              />
            </Link>

            

            {/* ---- the shop: five categories, each with its own panel ----
                These are the store's top-level categories rendered straight
                from the config. Each one opens its own dropdown carrying two
                levels below it — its subcategories, and their subcategories —
                so the whole tree is reachable from the bar without a single
                five-column mega panel listing sixty links at once. */}
            {/* No onMouseLeave here on purpose.
                The panel is a SIBLING of the bar inside .megaWrap, so leaving
                the nav on the way down into the panel fired closePanel and
                started a 220ms timer — and React dispatches the panel's own
                pointerenter BEFORE the nav's mouseleave, so holdPanel cleared a
                timer that had not been set yet and the panel shut 220ms later,
                under the visitor's cursor. One leave boundary (.megaWrap) is
                correct; two fight each other. */}
            <nav className={s.catNav} aria-label="Product categories">
              {TOP_LEVEL.map((cat) => {
                const kids = childrenOf(cat.slug);
                const open = openCat === cat.slug;
                return (
                  <div className={s.catItem} key={cat.slug}>
                    <Link
                      className={`${s.catLink} ${open ? s.catLinkOn : ""}`}
                      href={categoryHref(cat)}
                      aria-current={
                        isActive(categoryHref(cat)) ? "page" : undefined
                      }
                      onPointerEnter={mouseOnly(() => openPanel(cat.slug))}
                    >
                      {cat.name}
                    </Link>
                    {/* The caret is on EVERY top-level category, not only the
                        ones with children. Self-Defence has no subcategories
                        yet, and leaving it as the one item that does nothing on
                        hover is exactly the inconsistency this bar was reported
                        for. It opens the same panel as the rest; the panel just
                        carries its honest empty state instead of a grid. */}
                    {(
                      <button
                        type="button"
                        className={s.catCaretBtn}
                        aria-expanded={open}
                        aria-controls="cat-panel"
                        aria-label={`${open ? "Hide" : "Show"} ${
                          cat.name
                        } ${kids.length > 0 ? "subcategories" : "menu"}`}
                        onPointerEnter={mouseOnly(() => openPanel(cat.slug))}
                        /* No open-on-focus: focus plus the Enter that follows
                           would toggle it shut again — the two-inputs-one-state
                           defect this bar has been fixed for twice. */
                        onClick={(e) => {
                          const opening = !open;
                          setOpenCat(opening ? cat.slug : null);
                          if (opening && e.detail === 0) {
                            window.setTimeout(
                              () => firstPanelLinkRef.current?.focus(),
                              0,
                            );
                          }
                        }}
                      >
                        <i className={s.catCaret} aria-hidden />
                      </button>
                    )}
                  </div>
                );
              })}
            </nav>

            <nav className={s.nav} aria-label="Primary">
              {PRIMARY_NAV.map((n) => (
                <Link
                  key={n.href}
                  className={s.navLink}
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  onMouseEnter={closePanel}
                >
                  {n.label}
                </Link>
              ))}
            </nav>

            <div className={s.tools}>
              {/* a real GET form: search works with JavaScript off */}
              <form className={s.searchWrap} action="/store" role="search">
                <SearchIcon className={s.searchGlyph} />
                <input
                  className={s.searchInput}
                  type="search"
                  name="q"
                  placeholder="Search products…"
                  aria-label="Search products"
                />
              </form>

              {/* Phones cannot fit the inline field, so they get a button that
                  opens the search sheet. */}
              <button
                type="button"
                ref={searchBtnRef}
                className={s.searchBtn}
                aria-label="Search the store"
                aria-expanded={searchOpen}
                aria-controls="search-sheet"
                onClick={() => setSearchOpen(true)}
              >
                <SearchIcon className={s.iconGlyph} />
              </button>

              {/* Social media icon links */}
              <a
                className={s.socialBtn}
                href={socialReels.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                className={s.socialBtn}
                href={socialReels.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>

              {/* Icon-only WhatsApp button matching Instagram & YouTube */}
              <a
                className={s.socialBtn}
                href={`https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
                  `Hello ${brand.name}, I would like to make an enquiry.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className={s.waGlyph} />
              </a>

              <button
                type="button"
                ref={menuBtnRef}
                className={s.menuBtn}
                aria-expanded={drawerOpen}
                aria-controls="site-drawer"
                aria-label={drawerOpen ? "Close menu" : "Open menu"}
                onClick={() => setDrawerOpen((v) => !v)}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {/* ---------------- the category panel ----------------
              One panel, rendered for whichever category is open. Two levels:
              the category's own subcategories as headings, and each of those
              one level further down. Where a category has stock that level is
              real; where it has none the heading is still a link to its page,
              so nothing here is a dead end. */}
          <div
            id="cat-panel"
            className={`${s.catPanel} ${openCat ? s.catPanelOpen : ""}`}
            inert={openCat ? undefined : true}
            onPointerEnter={holdPanel}
          >
            {openCat &&
              (() => {
                const cat = TOP_LEVEL.find((c) => c.slug === openCat);
                if (!cat) return null;
                const mark = CATEGORY_STRIP.find((c) => c.key === openCat);
                const kids = childrenOf(cat.slug);

                return (
                  <div className={s.catPanelInner}>
                    <div className={s.catPanelTopSection}>
                      <div className={s.catPanelTopInner}>
                        <div className={s.catPanelTop}>
                          {mark && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={mark.image}
                              alt=""
                              width={200}
                              height={120}
                              loading="lazy"
                              decoding="async"
                              className={s.catPanelMark}
                            />
                          )}
                          <div className={s.catPanelCopy}>
                            <p className={s.catPanelTitle}>{cat.name}</p>
                            <p className={s.catPanelBlurb}>{cat.short}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={s.catPanelBottomSection}>
                      <div className={s.catPanelBottomInner}>
                        {panelColumnsFor(cat.slug).length === 0 ? (
                          /* No subcategories yet. The panel still opens — the bar
                             behaves the same everywhere — and says so plainly
                             rather than showing an empty grid. */
                          <p className={s.catPanelNote}>{cat.note}</p>
                        ) : (
                          <div className={s.catPanelGrid}>
                            {panelColumnsFor(cat.slug).map((col, ci) => (
                              <div className={s.catPanelCol} key={col.heading ?? ci}>
                                {col.heading && (
                                  <p className={s.catPanelColHead}>{col.heading}</p>
                                )}
                                {col.items.map((item, ii) => (
                                  <PanelNode
                                    key={item.href}
                                    item={item}
                                    depth={0}
                                    firstRef={
                                      ci === 0 && ii === 0 ? firstPanelLinkRef : undefined
                                    }
                                  />
                                ))}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
          </div>
        </div>
      </header>

      {/* ---------------- search sheet ----------------
          A real GET form pointed at /store, which already renders results for
          ?q= — no second search index. The suggestions below are the ten real
          categories, not invented products. */}
      <div
        id="search-sheet"
        className={`${s.sheet} ${searchOpen ? s.sheetOpen : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Search the store"
        inert={searchOpen ? undefined : true}
      >
        <div className={s.sheetInner}>
          <div className={s.sheetTop}>
            <form className={s.sheetForm} action="/store" role="search">
              <SearchIcon className={s.sheetGlyph} />
              <input
                ref={searchInputRef}
                className={s.sheetInput}
                type="search"
                name="q"
                placeholder="Search gear, accessories…"
                aria-label="Search the store"
                enterKeyHint="search"
              />
              <button type="submit" className={s.sheetGo}>
                Search
              </button>
            </form>
            <button
              type="button"
              className={s.sheetClose}
              aria-label="Close search"
              onClick={() => {
                setSearchOpen(false);
                searchBtnRef.current?.focus();
              }}
            >
              <CloseIcon />
            </button>
          </div>

          <p className={s.sheetLabel}>Browse instead</p>
          <ul className={s.sheetCats}>
            {TOP_LEVEL.map((cat) => (
              <li key={cat.slug}>
                <Link
                  className={s.sheetCat}
                  href={categoryHref(cat)}
                  onClick={() => setSearchOpen(false)}
                >
                  {cat.name}
                  <ArrowIcon width={14} height={14} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------------- mobile drawer ---------------- */}
      <div
        id="site-drawer"
        className={`${s.drawer} ${drawerOpen ? s.drawerOpen : ""}`}
        inert={drawerOpen ? undefined : true}
      >
        <div className={s.drawerInner}>
          <div className={s.drawerHead}>
            <Link className={s.brand} href="/" aria-label={`${BRAND.name} — home`}>
              <Image
                src="/bmg-hero-logo.png"
                alt={BRAND.name}
                width={1024}
                height={593}
                unoptimized
                className={s.brandMark}
              />
            </Link>
            <button
              type="button"
              className={s.drawerClose}
              onClick={() => {
                setDrawerOpen(false);
                menuBtnRef.current?.focus();
              }}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          {/* The single highest-value action on a phone, first and full width. */}
          <a className={s.drawerCall} href={BRAND.phoneHref}>
            <PhoneIcon className={s.drawerCallGlyph} />
            <span>
              <span className={s.drawerCallLabel}>Call the store</span>
              <span className={s.drawerCallNumber}>{BRAND.phone}</span>
            </span>
          </a>

          <p className={s.drawerTrust}>
            <span className={s.drawerTrustDot} aria-hidden />
            Product guidance available — ask us about training, fitting and
            equipment care before you buy.
          </p>

          <form
            className={s.searchWrap}
            action="/store"
            role="search"
            style={{ width: "100%" }}
          >
            <SearchIcon className={s.searchGlyph} />
            <input
              className={s.searchInput}
              type="search"
              name="q"
              placeholder="Search products…"
              aria-label="Search products"
            />
          </form>

          {/* ---- categories ----
            Each row is a LINK to the category page with its own disclosure
            button beside it. The name goes to the category; the caret opens its
            child categories, which are real pages of their own. Two controls,
            two jobs — which is what stops a tap being ambiguous. */}
          <p className={s.drawerLabel}>Shop by category</p>
          <div className={s.drawerCats}>
            {TOP_LEVEL.map((cat) => {
              const subs = childrenOf(cat.slug);
              const open = openGroups.includes(cat.slug);
              return (
                <div className={s.drawerCat} key={cat.slug}>
                  <div className={s.drawerCatRow}>
                    <Link className={s.drawerCatLink} href={categoryHref(cat)}>
                      {cat.name}
                    </Link>
                    {subs.length > 0 && (
                      <button
                        type="button"
                        className={s.drawerCatToggle}
                        aria-expanded={open}
                        aria-controls={`dgrp-${cat.slug}`}
                        aria-label={`${open ? "Hide" : "Show"} ${
                          cat.name
                        } subcategories`}
                        onClick={() =>
                          setOpenGroups((v) =>
                            v.includes(cat.slug)
                              ? v.filter((x) => x !== cat.slug)
                              : [...v, cat.slug],
                          )
                        }
                      >
                        <i
                          className={`${s.drawerChev} ${
                            open ? s.drawerChevOn : ""
                          }`}
                          aria-hidden
                        />
                      </button>
                    )}
                  </div>
                  {subs.length > 0 && (
                    <div
                      id={`dgrp-${cat.slug}`}
                      className={s.drawerCatBody}
                      hidden={!open}
                    >
                      <ul className={s.drawerGroupList}>
                        {subs.map((k) => (
                          <li key={k.slug}>
                            <Link href={categoryHref(k)}>{k.name}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <nav className={s.drawerNav} aria-label="More">
            {PRIMARY_NAV.filter((n) => n.href !== "/store").map((n) => (
              <Link key={n.href} className={s.drawerNavLink} href={n.href}>
                {n.label}
                <span aria-hidden>→</span>
              </Link>
            ))}
          </nav>

          <div className={s.drawerContact}>
            <a href={BRAND.phoneHref}>Call {BRAND.phone}</a>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <Link href="/contact">{BRAND.addressLine}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
