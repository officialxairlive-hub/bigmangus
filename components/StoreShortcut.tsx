"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowIcon } from "@/components/icons";
import s from "@/styles/store-shortcut.module.css";

/**
 * A small yellow "Go to store" button, pinned to the lower-right corner.
 *
 * Shown on every public page except the store itself. A button offering to take
 * you somewhere you already are is furniture — and on a product page it would
 * point back at the shelf you just took the item off. The admin panel is
 * excluded too: it is an internal tool with its own navigation, and a
 * storefront shortcut floating over it is noise.
 *
 * z-index 40 deliberately puts it *under* the age gate (9999) and the cold open
 * (10000) — those are modal and must own the screen while they are up. It sits
 * above page content and below the sticky header's menu panels.
 */
export default function StoreShortcut() {
  const pathname = usePathname() || "/";

  if (
    pathname === "/store" ||
    pathname.startsWith("/store/") ||
    pathname.startsWith("/admin")
  ) {
    return null;
  }

  return (
    <Link className={s.fab} href="/store" aria-label="Go to the store">
      <span className={s.dot} aria-hidden />
      Go to store
      <ArrowIcon className={s.arrow} width={14} height={14} />
    </Link>
  );
}