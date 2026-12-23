"use client";

import { useHomeContent } from "@/lib/home-store";
import HomeHero from "./HomeHero";
import MarqueeRow from "./MarqueeRow";
import ProductRow from "./ProductRow";
import s from "@/styles/dynamic-home.module.css";

/**
 * The homepage.
 *
 * The hero film with its centred lock-up is the whole page now — the category
 * rows are switched off at the client's request. The rows are NOT deleted:
 * every one of them is still in `lib/home-content.ts`, still editable at
 * `/admin/homepage`, and `components/ProductRow.tsx` still renders them. Putting
 * them back is re-adding the block described at the bottom of this file.
 *
 * The default content renders on the server, so the page is never empty; any
 * local edits made in /admin/homepage swap in after mount.
 */
export default function DynamicHome() {
  const { hero, rows } = useHomeContent();

  return (
    <>
      <HomeHero hero={hero} />

      <div className={s.rows}>
        {rows
          .filter((r) => r.visible)
          .map((row) =>
            row.marquee ? (
              <MarqueeRow key={row.id} row={row} />
            ) : (
              <ProductRow key={row.id} row={row} viewAllLabel="Go to Store" />
            ),
          )}
      </div>
    </>
  );
}
