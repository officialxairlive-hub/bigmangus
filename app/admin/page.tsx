"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePosts } from "@/lib/blog-store";
import type { Product } from "@/lib/products";
import { useProducts } from "@/lib/products-store";
import { supabaseConfigured } from "@/lib/supabase";
import { fetchAllProductsAdmin } from "@/lib/supabase-data";
import s from "@/styles/admin/admin.module.css";

export default function AdminDashboard() {
  const posts = usePosts(true);
  const localProducts = useProducts();
  const [dbProducts, setDbProducts] = useState<Product[] | null>(null);

  useEffect(() => {
    if (!supabaseConfigured) return;
    let active = true;
    fetchAllProductsAdmin()
      .then((rows) => {
        if (active) setDbProducts(rows);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const products = dbProducts ?? localProducts;
  const publishedPosts = posts.filter((p) => p.published).length;
  const draftPosts = posts.length - publishedPosts;
  const studioCount = products.filter((p) => p.studioReady).length;
  const verifyCount = products.filter((p) => p.needsVerification).length;
  const missingStudio = products.length - studioCount;

  return (
    <div>
      <h1 className={s.pageTitle}>Dashboard Overview</h1>
      <p className={s.pageLede}>
        Manage your products, photos, and journal articles — synced live with Supabase.
      </p>

      <div className={s.grid}>
        <Link href="/admin/inventory" className={s.card} style={{ textDecoration: "none" }}>
          <div className={s.cardTitle}>Products in Store</div>
          <div className={s.cardValue}>{products.length}</div>
          <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 6 }}>Manage &amp; edit all →</div>
        </Link>
        <Link href="/admin/inventory?filter=missing-studio" className={s.card} style={{ textDecoration: "none" }}>
          <div className={s.cardTitle}>Studio White-BG</div>
          <div className={s.cardValue} style={{ color: "#34d399" }}>
            {studioCount} <span style={{ fontSize: 15, color: "#94a3b8" }}>/ {products.length}</span>
          </div>
          <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 6 }}>
            {missingStudio > 0 ? `${missingStudio} still need studio BG →` : "All hero shots ready"}
          </div>
        </Link>
        <Link href="/admin/inventory?filter=verify" className={s.card} style={{ textDecoration: "none" }}>
          <div className={s.cardTitle}>Needs Verification</div>
          <div className={s.cardValue} style={{ color: verifyCount > 0 ? "#fbbf24" : "#34d399" }}>
            {verifyCount}
          </div>
          <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 6 }}>Confirm caliber/model →</div>
        </Link>
        <Link href="/admin/blog" className={s.card} style={{ textDecoration: "none" }}>
          <div className={s.cardTitle}>Journal &amp; Articles</div>
          <div className={s.cardValue}>
            {publishedPosts} <span style={{ fontSize: 15, color: "#94a3b8" }}>/ {posts.length}</span>
          </div>
          <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 6 }}>
            {draftPosts > 0 ? `${draftPosts} draft${draftPosts === 1 ? "" : "s"} · Manage articles →` : "All published · Manage →"}
          </div>
        </Link>
      </div>

      <h2 className={s.pageTitle} style={{ fontSize: "22px", marginTop: "8px" }}>
        Quick Actions
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
          gap: "16px",
        }}
      >
        <Link
          href="/admin/inventory"
          className={s.card}
          style={{
            textDecoration: "none",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div style={{ color: "#f5c842", fontWeight: 700, fontSize: "15px" }}>
            Products &amp; Photos
          </div>
          <div style={{ color: "#b4b9c4", fontSize: "13.5px", lineHeight: 1.5 }}>
            Add products, edit prices, upload WebP studio photos, toggle Hot Today, and organize categories.
          </div>
          <div style={{ color: "#fff", fontSize: "12px", marginTop: "auto", paddingTop: "6px", opacity: 0.85 }}>
            Open Products →
          </div>
        </Link>
        <Link
          href="/admin/blog"
          className={s.card}
          style={{
            textDecoration: "none",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div style={{ color: "#f5c842", fontWeight: 700, fontSize: "15px" }}>
            Journal &amp; Articles
          </div>
          <div style={{ color: "#b4b9c4", fontSize: "13.5px", lineHeight: 1.5 }}>
            Write, edit, publish, or remove articles on Training &amp; Education and the homepage Journal section.
          </div>
          <div style={{ color: "#fff", fontSize: "12px", marginTop: "auto", paddingTop: "6px", opacity: 0.85 }}>
            Open Journal →
          </div>
        </Link>
      </div>
    </div>
  );
}
