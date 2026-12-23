"use client";

import Image from "next/image";
import { useState } from "react";
import s from "@/styles/store.module.css";
import { CartIcon } from "./icons";

export interface StoreProduct {
  id: string;
  title: string;
  category: string;
  platform: string;
  price: number;
  /* No rating / reviews fields. They held invented numbers, and the brief is
     explicit that ratings must not be fabricated. */
  images: string[];
  description: string;
  specs: Record<string, string>;
  inStock: boolean;
}

const PRODUCTS: StoreProduct[] = [
  {
    id: "bullet-holder",
    title: "BMG TACTICAL BULLET HOLDER / AMMO CONTAINER",
    category: "Bullet Holders",
    platform: "Universal",
    price: 29.99,
    images: ["/products/bullet-holder-1.jpg", "/products/bullet-holder-2.jpg"],
    description:
      "Engineered for ultimate durability and rapid access. The BMG Tactical Bullet Holder features heavy-duty knurled grip housing with the signature Big Man Guns target emblem. Holds rounds securely for range days, dry-fire practice, and tactical carry.",
    specs: {
      Capacity: "6-Round Multi-Caliber Chamber",
      Material: "Impact-Resistant Polymer",
      Emblem: "Custom BMG Target Crest",
      Compatibility: "Universal Handgun & Rifle Ammo",
    },
    inStock: true,
  },
  {
    id: "snap-caps",
    title: "BMG PRECISION DUMMY ROUND SNAP CAPS (5-PACK)",
    category: "Snap Caps",
    platform: "Universal",
    price: 19.99,
    images: ["/products/snap-caps-1.jpg", "/products/snap-caps-2.jpg"],
    description:
      "Premium inert dummy rounds designed for safe dry-fire training, magazine loading drills, and malfunction clearance practice. Protects firing pins while maintaining realistic weight and cycle geometry.",
    specs: {
      Quantity: "5 Inert Dummy Rounds",
      Purpose: "Dry-Fire & Reloading Practice",
      Construction: "High-Visibility Red Polymer",
      Primer: "Durable Firing Pin Cushion",
    },
    inStock: true,
  },
];

interface SigSauerStoreProps {
  onAddToCart?: (productTitle: string) => void;
}

export default function SigSauerStore({ onAddToCart }: SigSauerStoreProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeThumbs, setActiveThumbs] = useState<Record<string, number>>({
    "bullet-holder": 0,
    "snap-caps": 0,
  });
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(null);
  const [modalThumb, setModalThumb] = useState<number>(0);
  const [modalQty, setModalQty] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>("default");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleAddToCart = (product: StoreProduct, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product.title);
    }
    showToast(`Added "${product.title}" to cart!`);
  };

  const setImgIndex = (productId: string, idx: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveThumbs((prev) => ({ ...prev, [productId]: idx }));
  };

  const openQuickView = (product: StoreProduct) => {
    setSelectedProduct(product);
    setModalThumb(activeThumbs[product.id] || 0);
    setModalQty(1);
  };

  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeCategory === "All") return true;
    return p.category === activeCategory;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return 0;
  });

  return (
    <section id="store" className={s.storeSection}>
      {/* ---------------- 1. Store Header Banner ---------------- */}
      <div className={s.storeBanner}>
        <div className={s.bannerOverlay} />
        <div className={s.bannerContent}>
          <span className={s.bannerBadge}>BIG MAN GUNS STORE</span>
          <h2 className={s.bannerTitle}>EQUIPMENT & ACCESSORIES</h2>
          <button
            className={s.bannerBtn}
            onClick={() => {
              const el = document.getElementById("catalog-grid");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            VIEW AMMUNITION & GEAR
          </button>
        </div>
      </div>

      {/* ---------------- 2. Sub-Header Toolbar ---------------- */}
      <div className={s.storeToolbar}>
        <div className={s.toolbarLeft}>
          <button
            className={s.filterToggleBtn}
            onClick={() => setActiveCategory((c) => (c === "All" ? "Bullet Holders" : "All"))}
          >
            <span>⚙</span>
            <span>{activeCategory === "All" ? "ALL PRODUCTS" : activeCategory.toUpperCase()}</span>
          </button>
          <span className={s.categoryTitle}>AMMUNITION & GEAR</span>
        </div>

        <div className={s.toolbarRight}>
          <span className={s.productCount}>
            Products 1–{filteredProducts.length} of {PRODUCTS.length}
          </span>
          <div className={s.selectGroup}>
            <span className={s.selectLabel}>Sort By</span>
            <select
              className={s.selectInput}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* ---------------- 3. Store Body ---------------- */}
      <div className={s.storeBody}>
        {/* Left Sidebar */}
        <aside className={s.sidebar}>
          <div className={s.filterGroup}>
            <div className={s.filterHeader}>
              <span>CATEGORY</span>
              <span>▼</span>
            </div>
            <label className={s.filterOption}>
              <input
                type="radio"
                name="category"
                checked={activeCategory === "All"}
                onChange={() => setActiveCategory("All")}
                className={s.checkbox}
              />
              <span>All Products ({PRODUCTS.length})</span>
            </label>
            <label className={s.filterOption}>
              <input
                type="radio"
                name="category"
                checked={activeCategory === "Bullet Holders"}
                onChange={() => setActiveCategory("Bullet Holders")}
                className={s.checkbox}
              />
              <span>Bullet Holders (1)</span>
            </label>
            <label className={s.filterOption}>
              <input
                type="radio"
                name="category"
                checked={activeCategory === "Snap Caps"}
                onChange={() => setActiveCategory("Snap Caps")}
                className={s.checkbox}
              />
              <span>Snap Caps (1)</span>
            </label>
          </div>

          <div className={s.filterGroup}>
            <div className={s.filterHeader}>
              <span>PLATFORM</span>
              <span>▼</span>
            </div>
            <label className={s.filterOption}>
              <input type="checkbox" defaultChecked className={s.checkbox} />
              <span>Universal Carry</span>
            </label>
            <label className={s.filterOption}>
              <input type="checkbox" defaultChecked className={s.checkbox} />
              <span>Dry-Fire Training</span>
            </label>
          </div>

          <div className={s.filterGroup}>
            <div className={s.filterHeader}>
              <span>AVAILABILITY</span>
              <span>▼</span>
            </div>
            <label className={s.filterOption}>
              <input type="checkbox" defaultChecked className={s.checkbox} />
              <span>In Stock (2)</span>
            </label>
          </div>
        </aside>

        {/* Main Product Grid */}
        <main id="catalog-grid" className={s.mainGrid}>
          <div className={s.productGrid}>
            {filteredProducts.map((p) => {
              const currentImgIdx = activeThumbs[p.id] || 0;
              return (
                <div key={p.id} className={s.productCard} onClick={() => openQuickView(p)}>
                  <div className={s.cardTopBar}>
                    <span className={s.restrictionTag}>AUTHENTIC BMG GEAR</span>
                    <span className={s.locationTag}>SET MY LOCATION</span>
                  </div>

                  <div className={s.cardImageStage}>
                    <Image
                      src={p.images[currentImgIdx]}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className={s.cardImg}
                      unoptimized
                    />

                    {/* Image switcher dots */}
                    <div className={s.thumbGroup}>
                      {p.images.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className={`${s.thumbDot} ${currentImgIdx === idx ? s.thumbDotActive : ""}`}
                          onClick={(e) => setImgIndex(p.id, idx, e)}
                          title={`View Image ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className={s.cardContent}>
                    <h3 className={s.cardTitle}>{p.title}</h3>
                    {/* No star rating and no review count. The brief forbids
                        invented ratings, and no real review data exists yet.
                        Re-add both the day there is a real source to quote. */}
                    <div className={s.cardPrice}>${p.price.toFixed(2)}</div>
                  </div>

                  <div className={s.cardFooter}>
                    <button
                      type="button"
                      className={s.compareBtn}
                      title="Quick Compare"
                      onClick={(e) => {
                        e.stopPropagation();
                        openQuickView(p);
                      }}
                    >
                      ⇄
                    </button>
                    <button
                      type="button"
                      className={s.addToCartBtn}
                      onClick={(e) => handleAddToCart(p, e)}
                    >
                      <span>ADD TO CART</span>
                      <CartIcon style={{ width: 14, height: 14 }} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className={s.addedToast}>
          <span>✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Quick View Modal */}
      {selectedProduct && (
        <div className={s.modalOverlay} onClick={() => setSelectedProduct(null)}>
          <div className={s.modalContent} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={s.modalCloseBtn}
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            <div className={s.modalGallery}>
              <div className={s.modalMainImg}>
                <Image
                  src={selectedProduct.images[modalThumb]}
                  alt={selectedProduct.title}
                  fill
                  className={s.cardImg}
                  unoptimized
                />
              </div>
              <div className={s.modalThumbs}>
                {selectedProduct.images.map((img, idx) => (
                  <div
                    key={idx}
                    className={`${s.modalThumb} ${modalThumb === idx ? s.modalThumbActive : ""}`}
                    onClick={() => setModalThumb(idx)}
                  >
                    <Image src={img} alt="" fill unoptimized style={{ objectFit: "cover" }} />
                  </div>
                ))}
              </div>
            </div>

            <div className={s.modalDetails}>
              <h3 className={s.modalTitle}>{selectedProduct.title}</h3>
              <div className={s.modalPrice}>${selectedProduct.price.toFixed(2)}</div>
              <p className={s.modalDesc}>{selectedProduct.description}</p>

              <ul className={s.specList}>
                {Object.entries(selectedProduct.specs).map(([key, val]) => (
                  <li key={key}>
                    <span>{key}:</span>
                    <span>{val}</span>
                  </li>
                ))}
              </ul>

              <div className={s.modalActions}>
                <div className={s.qtySelector}>
                  <button
                    type="button"
                    className={s.qtyBtn}
                    onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                  >
                    -
                  </button>
                  <span className={s.qtyVal}>{modalQty}</span>
                  <button
                    type="button"
                    className={s.qtyBtn}
                    onClick={() => setModalQty((q) => q + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className={s.modalAddBtn}
                  onClick={() => {
                    handleAddToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                >
                  ADD TO CART (${(selectedProduct.price * modalQty).toFixed(2)})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
