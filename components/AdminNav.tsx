"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "@/styles/admin/admin.module.css";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/homepage", label: "Edit Website (All Sections)" },
  { href: "/admin/inventory", label: "Product Inventory" },
  { href: "/admin/blog", label: "Journal & Articles" },
  { href: "/admin/enquiries", label: "Customer Enquiries" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <aside className={s.sidebar}>
      <div className={s.sidebarHeader}>
        <div className={s.sidebarTitle}>Big Man Guns</div>
        <div className={s.sidebarSub}>Site Control Panel</div>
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
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className={s.sidebarFoot}>
        <Link href="/" className={s.navLink} target="_blank" rel="noreferrer">
          Open Live Website ↗
        </Link>
      </div>
    </aside>
  );
}
