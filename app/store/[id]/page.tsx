import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnquireButton from "@/components/EnquireButton";
import ProductGallery from "@/components/ProductGallery";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { ArrowIcon, CallIcon } from "@/components/icons";
import { PRODUCTS, byId, inFamily, FAMILY_LABELS } from "@/lib/products";
import { categoryHrefForFamily } from "@/lib/categories";
import { BRAND } from "@/lib/site";
import s from "@/styles/storefront.module.css";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const p = byId(id);
  if (!p) return { title: "Not found — Big Man Guns" };
  return {
    title: `${p.name} — Big Man Guns`,
    description: `${p.brand} ${p.name}. ${p.spec}. Quoted on enquiry.`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = byId(id);
  if (!product) notFound();

  /* Same category first. Snap Caps and the Ammo Box are each the only line in
     their family, so without a fallback their pages end with no way onward —
     the grid picks up whatever else is in the shop instead. */
  const sameFamily = inFamily(product.family).filter((p) => p.id !== product.id);
  const related = sameFamily.length
    ? sameFamily.slice(0, 4)
    : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  const relatedTitle = sameFamily.length
    ? `More in ${FAMILY_LABELS[product.family]}`
    : "More from the store";

  const familyLabel = FAMILY_LABELS[product.family];

  return (
    <>
      <SiteHeader />

      <main className={s.page}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          {/* Each step is a real 44px target, and the first one reads as the
              way out rather than as another crumb. */}
          <Link className={s.crumbHome} href="/store">
            <ArrowIcon width={15} height={15} />
            Store
          </Link>
          <span className={s.crumbSep} aria-hidden>
            /
          </span>
          <Link href={categoryHrefForFamily(product.family)}>
            {familyLabel}
          </Link>
          <span className={s.crumbSep} aria-hidden>
            /
          </span>
          <span className={s.crumbNow} aria-current="page">
            {product.name}
          </span>
        </nav>

        <div className={s.pdp}>
          <ProductGallery
            primaryImage={product.image}
            name={product.name}
            brand={product.brand}
            gallery={product.gallery}
          />

          <div className={s.pdpInfo}>
            <p className={s.pdpBrand}>{product.brand}</p>
            <h1 className={s.pdpName}>{product.name}</h1>
            <p className={s.pdpSpec}>{product.spec}</p>

            {/* No figure, by instruction. What is true is that it is quoted,
                not that it costs nothing. */}
            <p className={s.pdpPrice}>Quoted on enquiry</p>

            <div className={s.pdpActions}>
              <EnquireButton id={product.id} name={product.name} />
              <a className={s.pdpCall} href={BRAND.phoneHref}>
                <CallIcon className={s.pdpCallGlyph} />
                Call {BRAND.phone}
              </a>
            </div>

            <p className={s.pdpHandoff}>
              Pressing the button opens WhatsApp with{" "}
              <strong>Ref {product.id}</strong> already written into the
              message, so we know exactly which piece you mean.
            </p>

            <dl className={s.specTable}>
              <div className={s.specRow}>
                <dt>Brand</dt>
                <dd>{product.brand}</dd>
              </div>
              <div className={s.specRow}>
                <dt>Category</dt>
                <dd>{familyLabel}</dd>
              </div>
              <div className={s.specRow}>
                <dt>Configuration</dt>
                <dd>{product.spec}</dd>
              </div>
              <div className={s.specRow}>
                <dt>Reference</dt>
                <dd>{product.id}</dd>
              </div>
            </dl>

            {/* The honest position: these numbers are known, and nobody has
                given us the rest. Rather than print a plausible-looking
                dimension, we say where they come from. */}
            <p className={s.pdpNote}>
              <strong>Full specifications on request.</strong> Dimensions,
              weight, power source and what comes in the box are sent with your
              quote. We would rather give you the manufacturer&apos;s real
              figures than publish numbers nobody has verified.
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <section className={s.related} aria-labelledby="related-title">
            <div className={s.relatedHead}>
              <h2 className={s.relatedTitle} id="related-title">
                {relatedTitle}
              </h2>
              <Link
                className={s.relatedLink}
                href={
                  sameFamily.length
                    ? categoryHrefForFamily(product.family)
                    : "/store"
                }
              >
                See all
              </Link>
            </div>

            <ul className={s.relatedGrid}>
              {related.map((p) => (
                <li key={p.id}>
                  <Link className={s.relatedCard} href={`/store/${p.id}`}>
                    <span className={s.relatedShot}>
                      <Image
                        src={p.image}
                        alt=""
                        width={600}
                        height={450}
                        sizes="(max-width: 640px) 45vw, 220px"
                        className={s.shotImg}
                      />
                    </span>
                    <span className={s.relatedBrand}>{p.brand}</span>
                    <span className={s.relatedName}>{p.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <SiteFooter />
    </>
  );
}