import Image from "next/image";
import Link from "next/link";
import SigEmblem from "@/components/SigEmblem";
import type { Product } from "@/lib/products";
import s from "@/styles/sig-store.module.css";

/**
 * Authentic industrial tactical product card inspired by high-end manufacturer stores.
 * Razor-sharp white frame, centered cutout product shot, BMG NEXT series emblem,
 * and signature dual-segment action bar (black compare square + gold action button).
 */
export default function ProductCard({
  product,
  priority = false,
  isActive = false,
}: {
  product: Product;
  priority?: boolean;
  isActive?: boolean;
}) {
  const isMatchOrPcp =
    product.spec.toLowerCase().includes("pcp") ||
    product.spec.toLowerCase().includes("match");
  const statusTag = isMatchOrPcp
    ? "COMING SOON!"
    : product.type.includes("Case") || product.type.includes("Bag")
    ? "IN STOCK · PROTECTIVE GEAR"
    : "QUOTED ON ENQUIRY";

  return (
    <article className={`${s.sigCard} ${isActive ? s.cardActive : ""}`}>
      {/* Product Image Cutout Area */}
      <Link
        href={`/store/${product.id}`}
        className={s.cardImageArea}
        tabIndex={-1}
        aria-hidden
      >
        <Image
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          width={600}
          height={400}
          priority={priority}
          sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={s.cardImage}
        />
      </Link>

      {/* Card Content Area */}
      <div className={s.cardContentArea}>
        <div className={s.cardEmblem}>
          <SigEmblem className={s.emblemSvg} />
        </div>

        <div className={s.cardStatus}>{statusTag}</div>

        <h3 className={s.cardTitle}>
          <Link
            href={`/store/${product.id}`}
            style={{ color: "inherit", textDecoration: "none" }}
          >
            {product.name}
          </Link>
        </h3>

        <p className={s.cardSpec}>{product.spec}</p>
      </div>

      {/* Signature Bottom Action Bar */}
      <Link href={`/store/${product.id}`} className={s.cardBottomBar}>
        <div className={s.cardBottomIcon} title="Compare &amp; Specifications">
          <svg className={s.compareGlyph} viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M3 7h14m0 0l-4-4m4 4l-4 4M21 17H7m0 0l4-4m-4 4l4 4"
              strokeWidth="2"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
        </div>

        <div className={s.cardBottomButton}>
          <span>View Product</span>
          <span className={s.cardTriangleArrow} aria-hidden="true">
            ▶
          </span>
        </div>
      </Link>
    </article>
  );
}
