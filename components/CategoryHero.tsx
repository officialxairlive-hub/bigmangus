import Image from "next/image";
import MobileBackButton from "@/components/MobileBackButton";
import type { Category } from "@/lib/categories";
import c from "@/styles/category.module.css";

/**
 * CategoryHero — Clean, minimal cinematic banner for store departments.
 *
 * All redundant micro-copy, breadcrumb clutter, spec pillars, and multiple
 * button rows removed per design specification. Focus is on high-quality
 * photography and bold, readable typography.
 */
export default function CategoryHero({
  category,
}: {
  category: Category;
  trail?: Category[];
}) {
  return (
    <section className={c.hero} aria-labelledby="cat-title">
      <Image
        src={category.hero}
        alt={category.name}
        fill
        priority
        quality={92}
        sizes="100vw"
        className={c.heroImg}
        style={{ objectPosition: category.heroFocal }}
      />
      <div className={c.heroScrim} aria-hidden />

      <div className={c.heroInner}>
        <div style={{ marginBottom: 12 }}>
          <MobileBackButton fallbackHref="/store" label="Back" onDark />
        </div>
        <p className={c.heroDeptBadge}>
          {category.name.toUpperCase()}
        </p>

        <h1 className={c.heroTitle} id="cat-title">
          {category.headline.toUpperCase()}
        </h1>
        <span className={c.heroRule} aria-hidden />
        <p className={c.heroDesc}>{category.description}</p>
      </div>
    </section>
  );
}
