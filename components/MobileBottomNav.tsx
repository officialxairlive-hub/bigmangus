"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneIcon, SearchIcon, WhatsAppIcon } from "@/components/icons";
import { BRAND } from "@/lib/site";
import { generalEnquiryLink } from "@/lib/enquiry";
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

/**
 * Native app-style bottom navigation dock for mobile screens (< 900px).
 * Hidden on desktop, /admin/*, and individual product pages (/store/[id])
 * where the sticky mobile "Enquire Now" Buy Bar sits instead.
 */
export default function MobileBottomNav() {
  const pathname = usePathname();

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
    <nav className={s.dock} aria-label="Mobile app navigation">
      <Link href="/" className={`${s.item} ${isHome ? s.itemActive : ""}`}>
        <HomeIcon className={s.icon} />
        <span>Home</span>
      </Link>

      <Link href="/store" className={`${s.item} ${isStore ? s.itemActive : ""}`}>
        <BagIcon className={s.icon} />
        <span>Store</span>
      </Link>

      <Link href="/store?q=" className={s.item}>
        <SearchIcon className={s.icon} />
        <span>Search</span>
      </Link>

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
  );
}
