"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabase, supabaseConfigured } from "@/lib/supabase";
import { useProducts } from "@/lib/products-store";
import s from "@/styles/admin/admin.module.css";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/inventory", label: "Products & Photos", badge: true },
  { href: "/admin/homepage", label: "Homepage Sections" },
  { href: "/admin/blog", label: "Journal & Articles" },
  { href: "/admin/enquiries", label: "Customer Enquiries" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const products = useProducts();
  const verifyCount = products.filter((p) => p.needsVerification).length;

  return (
    <aside className={s.sidebar}>
      <div className={s.sidebarHeader}>
        <div className={s.sidebarTitle}>Big Man Guns</div>
        <div className={s.sidebarSub}>
          {supabaseConfigured ? "Supabase Live Studio" : "Store Control Panel"}
        </div>
      </div>

      <nav className={s.navList} aria-label="Admin navigation">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${s.navLink} ${active ? s.navLinkActive : ""}`}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <span>{item.label}</span>
              {item.badge && verifyCount > 0 && (
                <span
                  title={`${verifyCount} products flagged for verification`}
                  style={{
                    background: "rgba(245, 200, 66, 0.2)",
                    color: "#f5c842",
                    border: "1px solid rgba(245, 200, 66, 0.45)",
                    borderRadius: 999,
                    padding: "1px 7px",
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  {verifyCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className={s.sidebarFoot} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <Link href="/store" className={s.navLink} target="_blank" rel="noreferrer">
          Preview Storefront ↗
        </Link>
        <Link href="/" className={s.navLink} target="_blank" rel="noreferrer">
          Open Live Homepage ↗
        </Link>
        {supabaseConfigured && (
          <button
            type="button"
            className={s.navLink}
            onClick={() => supabase?.auth.signOut()}
            style={{
              textAlign: "left",
              width: "100%",
              cursor: "pointer",
              color: "#fca5a5",
            }}
          >
            Sign Out
          </button>
        )}
      </div>
    </aside>
  );
}
