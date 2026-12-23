"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLiveProducts } from "@/components/LiveProductsProvider";
import SigProductCard from "@/components/SigProductCard";
import { type Product } from "@/lib/products";
import { generalEnquiryLink } from "@/lib/enquiry";
import { BRAND } from "@/lib/site";
import s from "@/styles/sig-store.module.css";

interface SigCatalogProps {
  initialCategorySlug?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  filterLabel?: string;
}

export default function SigCatalog({
  initialCategorySlug,
  heroTitle = "CUSTOM WORKS",
  heroSubtitle = "THE STANDARD FOR PRECISION ENGINEERING AND DESIGN EXCELLENCE",
  filterLabel = "FIREARMS",
}: SigCatalogProps) {
  const { products: PRODUCTS } = useLiveProducts();
  // Filter States
  const [selectedDepts, setSelectedDepts] = useState<string[]>(
    initialCategorySlug ? [initialCategorySlug] : []
  );
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedPowerplants, setSelectedPowerplants] = useState<string[]>([]);
  const [selectedCalibres, setSelectedCalibres] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState<string>("default");
  const [perPage, setPerPage] = useState<number>(24);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Accordion collapsed state
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    department: true,
    model: true,
    brand: true,
    powerplant: true,
    calibre: true,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleFilter = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    item: string
  ) => {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const clearAllFilters = () => {
    setSelectedDepts(initialCategorySlug ? [initialCategorySlug] : []);
    setSelectedModels([]);
    setSelectedBrands([]);
    setSelectedPowerplants([]);
    setSelectedCalibres([]);
  };

  // Distinct lists derived from PRODUCTS
  const allDepartments = [
    { id: "shooting", label: "Shooting" },
    { id: "edc", label: "EDC & Tools" },
    { id: "storage", label: "Storage & Cases" },
    { id: "self-defence", label: "Self-Defence" },
    { id: "merchandise", label: "Merchandise" },
  ];

  const allModels = useMemo(() => {
    return Array.from(new Set(PRODUCTS.map((p) => p.name))).sort();
  }, [PRODUCTS]);

  const allBrands = useMemo(() => {
    return Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
  }, [PRODUCTS]);

  const allPowerplants = ["CO₂ Blowback", "PCP Match Air", "Spring Piston", "Inert Training"];
  const allCalibres = [".177 (4.5mm) Match", "Steel BB", "Training Alloy"];

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Department filter
      if (selectedDepts.length > 0) {
        const matchesDept = selectedDepts.some(
          (dept) =>
            p.cats.includes(dept) ||
            (dept === "shooting" && p.family === "shooting") ||
            (dept === "storage" && p.family === "cases") ||
            (dept === "edc" && p.family === "knives")
        );
        if (!matchesDept) return false;
      }

      // Model filter
      if (selectedModels.length > 0 && !selectedModels.includes(p.name)) {
        return false;
      }

      // Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false;
      }

      // Powerplant filter
      if (selectedPowerplants.length > 0) {
        const matchesPower = selectedPowerplants.some((pow) => {
          if (pow === "CO₂ Blowback") return p.spec.toLowerCase().includes("co₂") || p.spec.toLowerCase().includes("co2");
          if (pow === "PCP Match Air") return p.spec.toLowerCase().includes("pcp");
          if (pow === "Spring Piston") return p.type.toLowerCase().includes("spring") || p.spec.toLowerCase().includes("spring");
          if (pow === "Inert Training") return p.spec.toLowerCase().includes("inert") || p.spec.toLowerCase().includes("dry-fire");
          return false;
        });
        if (!matchesPower) return false;
      }

      // Calibre filter
      if (selectedCalibres.length > 0) {
        const matchesCal = selectedCalibres.some((cal) => {
          if (cal === ".177 (4.5mm) Match") return p.spec.includes(".177") || p.spec.includes("4.5mm");
          if (cal === "Steel BB") return p.spec.toLowerCase().includes("bb");
          if (cal === "Training Alloy") return p.spec.toLowerCase().includes("alloy") || p.family === "snap-caps";
          return false;
        });
        if (!matchesCal) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortKey === "name-asc") return a.name.localeCompare(b.name);
      if (sortKey === "name-desc") return b.name.localeCompare(a.name);
      if (sortKey === "brand") return a.brand.localeCompare(b.brand);
      return 0; // Default order
    });
  }, [
    PRODUCTS,
    selectedDepts,
    selectedModels,
    selectedBrands,
    selectedPowerplants,
    selectedCalibres,
    sortKey,
  ]);

  const displayedProducts = filteredProducts.slice(0, perPage);
  const activeFiltersCount =
    (initialCategorySlug ? selectedDepts.length - 1 : selectedDepts.length) +
    selectedModels.length +
    selectedBrands.length +
    selectedPowerplants.length +
    selectedCalibres.length;

  return (
    <div className={s.storeWrapper}>
      {/* ---------------- Authentic Tactical Hero Banner ---------------- */}
      <section className={s.heroSection}>
        <div className={s.heroOverlay} />

        <div className={s.heroContent}>
          <div className={s.heroHud}>
            {/* Tactical HUD Corner Brackets */}
            <span className={s.hudBracketTopLeft} />
            <span className={s.hudBracketTopRight} />
            <span className={s.hudBracketBottomLeft} />
            <span className={s.hudBracketBottomRight} />

            <h1 className={s.heroTitle}>{heroTitle}</h1>
            <p className={s.heroSubtitle}>{heroSubtitle}</p>
          </div>

          <div className={s.heroButtonGroup}>
            <a href="#arsenal-grid" className={s.heroBtnGold}>
              Featured Builds
            </a>
            <Link href="/store/shooting" className={s.heroBtnGold}>
              Explore Airguns
            </Link>
            <a
              href={generalEnquiryLink("Bespoke Armory Procurement")}
              target="_blank"
              rel="noopener noreferrer"
              className={s.heroBtnDark}
            >
              Consult Armourer
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- Sig Sauer Industrial Sub-bar Toolbar ---------------- */}
      <nav className={s.toolbar} aria-label="Catalog Toolbar">
        {/* Left Solid Black Tab with Yellow Slider Icon */}
        <div className={s.toolbarCategoryTab}>
          <svg className={s.toolbarGearIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              d="M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4"
              strokeWidth="2"
              strokeLinecap="square"
            />
          </svg>
          <span>{filterLabel}</span>
        </div>

        {/* Right Light Gray Toolbar Controls */}
        <div className={s.toolbarControls}>
          <p className={s.toolbarCount}>
            Products 1-{displayedProducts.length} of {PRODUCTS.length}
          </p>

          <button
            type="button"
            className={s.toolbarMobileFilterBtn}
            onClick={() => setMobileFilterOpen(true)}
          >
            <span>Filters</span>
            {activeFiltersCount > 0 && <span>({activeFiltersCount})</span>}
          </button>

          <div className={s.toolbarSelectGroup}>
            <label className={s.toolbarSelectLabel}>
              Per Page:
              <select
                className={s.toolbarSelect}
                value={perPage}
                onChange={(e) => setPerPage(Number(e.target.value))}
              >
                <option value={12}>12</option>
                <option value={24}>24</option>
                <option value={48}>48</option>
              </select>
            </label>

            <label className={s.toolbarSelectLabel}>
              Sort By:
              <select
                className={s.toolbarSelect}
                value={sortKey}
                onChange={(e) => setSortKey(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="name-asc">Name: A–Z</option>
                <option value="name-desc">Name: Z–A</option>
                <option value="brand">Brand</option>
              </select>
            </label>
          </div>
        </div>
      </nav>

      {/* ---------------- Main Catalog Layout: Sidebar + Grid ---------------- */}
      <div className={s.mainContainer} id="arsenal-grid">
        {/* Mobile Scrim */}
        {mobileFilterOpen && (
          <div
            className={s.sidebarScrim}
            onClick={() => setMobileFilterOpen(false)}
          />
        )}

        {/* Left Faceted Filter Sidebar */}
        <aside
          className={`${s.sidebar} ${mobileFilterOpen ? s.sidebarOpen : ""}`}
          aria-label="Filter Catalog"
        >
          {/* Department Filter Section */}
          <div className={s.sidebarSection}>
            <button
              type="button"
              className={s.sidebarHeader}
              onClick={() => toggleSection("department")}
            >
              <span>Department</span>
              <span className={s.sidebarChevron}>
                {openSections.department ? "▲" : "▼"}
              </span>
            </button>
            {openSections.department && (
              <ul className={s.sidebarList}>
                {allDepartments.map((d) => {
                  const checked = selectedDepts.includes(d.id);
                  const count = PRODUCTS.filter((p) =>
                    p.cats.includes(d.id) ||
                    (d.id === "shooting" && p.family === "shooting") ||
                    (d.id === "storage" && p.family === "cases") ||
                    (d.id === "edc" && p.family === "knives")
                  ).length;
                  return (
                    <li key={d.id}>
                      <label
                        className={`${s.checkboxItem} ${checked ? s.checkboxActive : ""}`}
                        onClick={() => toggleFilter(selectedDepts, setSelectedDepts, d.id)}
                      >
                        <span className={s.customCheck}>
                          {checked && (
                            <svg className={s.checkGlyph} viewBox="0 0 24 24">
                              <path d="M4 12l6 6L20 6" />
                            </svg>
                          )}
                        </span>
                        <span className={s.checkboxLabel}>{d.label}</span>
                        <span className={s.checkboxCount}>({count})</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Model Filter Section */}
          <div className={s.sidebarSection}>
            <button
              type="button"
              className={s.sidebarHeader}
              onClick={() => toggleSection("model")}
            >
              <span>Model</span>
              <span className={s.sidebarChevron}>
                {openSections.model ? "▲" : "▼"}
              </span>
            </button>
            {openSections.model && (
              <ul className={s.sidebarList}>
                {allModels.map((model) => {
                  const checked = selectedModels.includes(model);
                  return (
                    <li key={model}>
                      <label
                        className={`${s.checkboxItem} ${checked ? s.checkboxActive : ""}`}
                        onClick={() => toggleFilter(selectedModels, setSelectedModels, model)}
                      >
                        <span className={s.customCheck}>
                          {checked && (
                            <svg className={s.checkGlyph} viewBox="0 0 24 24">
                              <path d="M4 12l6 6L20 6" />
                            </svg>
                          )}
                        </span>
                        <span className={s.checkboxLabel}>{model}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Brand Filter Section */}
          <div className={s.sidebarSection}>
            <button
              type="button"
              className={s.sidebarHeader}
              onClick={() => toggleSection("brand")}
            >
              <span>Brand / Maker</span>
              <span className={s.sidebarChevron}>
                {openSections.brand ? "▲" : "▼"}
              </span>
            </button>
            {openSections.brand && (
              <ul className={s.sidebarList}>
                {allBrands.map((brand) => {
                  const checked = selectedBrands.includes(brand);
                  const count = PRODUCTS.filter((p) => p.brand === brand).length;
                  return (
                    <li key={brand}>
                      <label
                        className={`${s.checkboxItem} ${checked ? s.checkboxActive : ""}`}
                        onClick={() => toggleFilter(selectedBrands, setSelectedBrands, brand)}
                      >
                        <span className={s.customCheck}>
                          {checked && (
                            <svg className={s.checkGlyph} viewBox="0 0 24 24">
                              <path d="M4 12l6 6L20 6" />
                            </svg>
                          )}
                        </span>
                        <span className={s.checkboxLabel}>{brand}</span>
                        <span className={s.checkboxCount}>({count})</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Powerplant Section */}
          <div className={s.sidebarSection}>
            <button
              type="button"
              className={s.sidebarHeader}
              onClick={() => toggleSection("powerplant")}
            >
              <span>Powerplant / Action</span>
              <span className={s.sidebarChevron}>
                {openSections.powerplant ? "▲" : "▼"}
              </span>
            </button>
            {openSections.powerplant && (
              <ul className={s.sidebarList}>
                {allPowerplants.map((power) => {
                  const checked = selectedPowerplants.includes(power);
                  return (
                    <li key={power}>
                      <label
                        className={`${s.checkboxItem} ${checked ? s.checkboxActive : ""}`}
                        onClick={() =>
                          toggleFilter(selectedPowerplants, setSelectedPowerplants, power)
                        }
                      >
                        <span className={s.customCheck}>
                          {checked && (
                            <svg className={s.checkGlyph} viewBox="0 0 24 24">
                              <path d="M4 12l6 6L20 6" />
                            </svg>
                          )}
                        </span>
                        <span className={s.checkboxLabel}>{power}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Calibre Section */}
          <div className={s.sidebarSection}>
            <button
              type="button"
              className={s.sidebarHeader}
              onClick={() => toggleSection("calibre")}
            >
              <span>Calibre / Spec</span>
              <span className={s.sidebarChevron}>
                {openSections.calibre ? "▲" : "▼"}
              </span>
            </button>
            {openSections.calibre && (
              <ul className={s.sidebarList}>
                {allCalibres.map((cal) => {
                  const checked = selectedCalibres.includes(cal);
                  return (
                    <li key={cal}>
                      <label
                        className={`${s.checkboxItem} ${checked ? s.checkboxActive : ""}`}
                        onClick={() => toggleFilter(selectedCalibres, setSelectedCalibres, cal)}
                      >
                        <span className={s.customCheck}>
                          {checked && (
                            <svg className={s.checkGlyph} viewBox="0 0 24 24">
                              <path d="M4 12l6 6L20 6" />
                            </svg>
                          )}
                        </span>
                        <span className={s.checkboxLabel}>{cal}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Clear Filters Button */}
          {activeFiltersCount > 0 && (
            <button
              type="button"
              className={s.sidebarClearBtn}
              onClick={clearAllFilters}
            >
              Clear All Filters ({activeFiltersCount})
            </button>
          )}
        </aside>

        {/* Right 3-Column Pure White Product Grid */}
        <main className={s.productGrid}>
          {displayedProducts.length > 0 ? (
            displayedProducts.map((p, index) => (
              <SigProductCard
                key={p.id}
                product={p}
                priority={index < 3}
                // First product has active highlight state like Sig Sauer's MCX card
                isActive={index === 0}
              />
            ))
          ) : (
            <div className={s.emptyContainer}>
              <h3 className={s.emptyTitle}>No matching equipment found</h3>
              <p className={s.emptyDesc}>
                Try unchecking some sidebar filters or resetting to view the full arsenal.
              </p>
              <button
                type="button"
                className={s.emptyResetBtn}
                onClick={clearAllFilters}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
