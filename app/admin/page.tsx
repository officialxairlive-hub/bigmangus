"use client";

import Link from "next/link";
import { usePosts } from "@/lib/blog-store";
import { formatStamp } from "@/lib/dates";
import { useHomeContent } from "@/lib/home-store";
import { useLeads } from "@/lib/leads";
import { useProducts } from "@/lib/products-store";
import s from "@/styles/admin/admin.module.css";

const SECTION_LINKS = [
  {
    tab: "hero",
    name: "1. Hero Banner & Emblem",
    desc: "Edit main slogan, background films, overlay darkness, and action buttons.",
  },
  {
    tab: "rows",
    name: "2. Product Rows (Hot Today)",
    desc: "Show/hide product shelves, rename headings, pick categories or marquee loop.",
  },
  {
    tab: "tiles",
    name: "3. Category Photo Tiles",
    desc: "Edit the 4 large category cards (Shooting, EDC, Storage, Self-Defence).",
  },
  {
    tab: "journal",
    name: "4. Journal Section Header",
    desc: "Edit the Journal masthead title, intro paragraph, and archive link label.",
  },
  {
    tab: "social",
    name: "5. Social Media & Reels",
    desc: "Update @biggmanguns & @Bigmanguns handles and the 4 looping video cards.",
  },
  {
    tab: "closing",
    name: "6. Closing Banner & Contact Info",
    desc: "Edit closing headline, store phone, WhatsApp, email, and Sector 9C address.",
  },
];

export default function AdminDashboard() {
  const home = useHomeContent();
  const posts = usePosts(true);
  const leads = useLeads();
  const products = useProducts();

  const publishedPosts = posts.filter((p) => p.published).length;
  const studioCount = products.filter((p) => p.studioReady).length;
  const verifyCount = products.filter((p) => p.needsVerification).length;
  const missingStudio = products.length - studioCount;
  const visibleRowsCount = home.rows.filter((r) => r.visible).length;
  const activeSectionsCount =
    1 +
    (visibleRowsCount > 0 ? 1 : 0) +
    (home.tilesSection.visible ? 1 : 0) +
    (home.journalSection.visible ? 1 : 0) +
    (home.socialReels.visible ? 1 : 0) +
    (home.closing.visible ? 1 : 0);

  return (
    <div>
      <h1 className={s.pageTitle}>Dashboard Overview</h1>
      <p className={s.pageLede}>
        Manage your products, photos, storefront sections, journal articles, and customer enquiries from one place.
      </p>

      <div className={s.grid}>
        <Link href="/admin/inventory" className={s.card} style={{ textDecoration: "none" }}>
          <div className={s.cardTitle}>Products in Store</div>
          <div className={s.cardValue}>{products.length}</div>
          <div style={{ color: "#9ca3af", fontSize: 12, marginTop: 6 }}>Manage &amp; edit all →</div>
        </Link>
        <Link href="/admin/inventory?filter=missing-studio" className={s.card} style={{ textDecoration: "none" }}>
          <div className={s.cardTitle}>Studio White-BG</div>
          <div className={s.cardValue} style={{ color: "#34d399" }}>
            {studioCount} <span style={{ fontSize: 15, color: "#9ca3af" }}>/ {products.length}</span>
          </div>
          <div style={{ color: "#9ca3af", fontSize: 12, marginTop: 6 }}>
            {missingStudio > 0 ? `${missingStudio} still need studio BG →` : "All hero shots ready"}
          </div>
        </Link>
        <Link href="/admin/inventory?filter=verify" className={s.card} style={{ textDecoration: "none" }}>
          <div className={s.cardTitle}>Needs Verification</div>
          <div className={s.cardValue} style={{ color: verifyCount > 0 ? "#fbbf24" : "#34d399" }}>
            {verifyCount}
          </div>
          <div style={{ color: "#9ca3af", fontSize: 12, marginTop: 6 }}>Confirm caliber/model →</div>
        </Link>
        <div className={s.card}>
          <div className={s.cardTitle}>Journal Articles</div>
          <div className={s.cardValue}>
            {publishedPosts} <span style={{ fontSize: 15, color: "#9ca3af" }}>/ {posts.length}</span>
          </div>
        </div>
        <div className={s.card}>
          <div className={s.cardTitle}>Active Home Sections</div>
          <div className={s.cardValue}>{activeSectionsCount} / 6</div>
        </div>
      </div>

      <h2 className={s.pageTitle} style={{ fontSize: "22px", marginTop: "8px" }}>
        Edit Website Sections
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
          gap: "16px",
          marginBottom: "40px",
        }}
      >
        {SECTION_LINKS.map((sec) => (
          <Link
            key={sec.tab}
            href={`/admin/homepage?tab=${sec.tab}`}
            className={s.card}
            style={{
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              transition: "border-color 0.2s",
            }}
          >
            <div style={{ color: "#f5c842", fontWeight: 700, fontSize: "15px" }}>
              {sec.name}
            </div>
            <div style={{ color: "#b4b9c4", fontSize: "13.5px", lineHeight: 1.5 }}>
              {sec.desc}
            </div>
            <div style={{ color: "#fff", fontSize: "12px", marginTop: "auto", paddingTop: "6px", opacity: 0.85 }}>
              Edit section →
            </div>
          </Link>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 16 }}>
        <h2 className={s.pageTitle} style={{ fontSize: "22px", border: "none", margin: 0, padding: 0 }}>
          Recent Customer Enquiries
        </h2>
        <Link href="/admin/enquiries" style={{ color: "#f5c842", fontSize: 13, textDecoration: "none" }}>
          View all enquiries →
        </Link>
      </div>

      <div className={s.tableWrap}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Type</th>
              <th>Customer / Product</th>
              <th>Contact</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ color: "#9ca3af", textAlign: "center", padding: "28px 16px" }}>
                  No enquiries logged in this browser yet. Enquiries submitted on product pages or /contact appear here automatically.
                </td>
              </tr>
            ) : (
              leads.slice(0, 5).map((lead) => (
                <tr key={lead.id}>
                  <td style={{ textTransform: "uppercase", fontSize: 12, color: "#f5c842" }}>
                    {lead.kind}
                  </td>
                  <td>{lead.productName || lead.name || "General Enquiry"}</td>
                  <td style={{ color: "#b4b9c4" }}>{lead.contact || "WhatsApp"}</td>
                  <td style={{ color: "#9ca3af", fontSize: 13 }}>{formatStamp(lead.at)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
