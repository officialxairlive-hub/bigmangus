import Image from "next/image";
import s from "@/styles/catbar.module.css";
import { NAV_CATEGORIES } from "@/lib/categories";

const slug = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/**
 * The category ribbon under the header. Each of the nine categories shows its
 * cut-out icon and opens a mega panel of grouped subcategories on hover/focus.
 * Pure CSS — the panel is a child of the item, so moving the pointer into it
 * keeps it open without any JS.
 */
export default function CategoryBar({ activeKey }: { activeKey?: string }) {
  return (
    <nav className={s.catBar} aria-label="Product categories">
      <ul className={s.catList}>
        {NAV_CATEGORIES.map((c) => (
          <li
            key={c.key}
            className={`${s.catItem} ${c.key === activeKey ? s.catItemActive : ""}`}
          >
            <a
              className={s.catLink}
              href={`#${c.key}`}
              aria-current={c.key === activeKey ? "true" : undefined}
            >
              <Image
                src={`/nav/${c.key}.png`}
                alt=""
                width={30}
                height={30}
                className={s.catIcon}
              />
              <span className={s.catLabel}>{c.label}</span>
            </a>

            <div className={s.mega}>
              <div className={s.megaInner}>
                <p className={s.megaBlurb}>
                  <b>{c.label}</b>
                  {c.blurb}
                </p>
                <div className={s.megaGrid}>
                  {c.groups.map((g) => (
                    <div key={g.heading} className={s.megaCol}>
                      <span className={s.megaHead}>{g.heading}</span>
                      <ul className={s.megaItems}>
                        {g.items.map((it) => (
                          <li key={it}>
                            <a href={`#${c.key}-${slug(it)}`}>{it}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </nav>
  );
}
