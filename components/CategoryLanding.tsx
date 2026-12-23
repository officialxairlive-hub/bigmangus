import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import CategoryBrowser from "@/components/CategoryBrowser";
import CategoryHero from "@/components/CategoryHero";
import {
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/icons";
import {
  TOP_LEVEL,
  brandsIn,
  categoryBySlug,
  categoryCount,
  categoryHref,
  categoryTrail,
  childrenOf,
  productsInCategory,
  subcategoriesIn,
  type CategorySlug,
} from "@/lib/categories";
import { generalEnquiryLink } from "@/lib/enquiry";
import { BRAND } from "@/lib/site";
import c from "@/styles/category.module.css";

const SITE = "https://bigmangun1-main.vercel.app";

export function categoryMetadata(slug: CategorySlug): Metadata {
  const cat = categoryBySlug(slug);
  if (!cat) return {};
  const url = `${SITE}${categoryHref(cat)}`;
  return {
    title: `${cat.seoTitle} — Big Man Guns`,
    description: cat.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: cat.seoTitle,
      description: cat.seoDescription,
      url,
      images: [{ url: cat.hero }],
      type: "website",
    },
  };
}

export default function CategoryLanding({ slug }: { slug: CategorySlug }) {
  const cat = categoryBySlug(slug);
  if (!cat) notFound();

  const products = productsInCategory(cat);
  const subcategories = subcategoriesIn(cat);
  const brands = brandsIn(cat);
  const trail = categoryTrail(cat);

  const siblings = cat.parent
    ? childrenOf(cat.parent).filter((x) => x.slug !== cat.slug)
    : TOP_LEVEL.filter((x) => x.slug !== cat.slug);

  const isConsultationCategory = products.length === 0;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Store", item: `${SITE}/store` },
      ...trail.map((t, i) => ({
        "@type": "ListItem",
        position: i + 3,
        name: t.name,
        item: `${SITE}${categoryHref(t)}`,
      })),
    ],
  };

  return (
    <>
      <SiteHeader />
      <main style={{ background: "#ffffff" }}>
        <CategoryHero category={cat} trail={trail} />



        {/* If the category has products, show the browser. Otherwise, show the Bespoke Concierge */}
        {!isConsultationCategory ? (
          <CategoryBrowser
            category={cat}
            products={products}
            subcategories={subcategories}
            brands={brands}
          />
        ) : (
          <section className={c.concierge} aria-labelledby="concierge-title">
            <div className={c.conciergeCard}>
              <div className={c.conciergeBadge}>Bespoke Sourcing Desk</div>
              <h2 className={c.conciergeTitle} id="concierge-title">
                {cat.name} Procurement &amp; Consultation
              </h2>
              <p className={c.conciergeBody}>
                {cat.note ||
                  `Equipment in ${cat.name} is imported and supplied upon direct consultation to verify application, compliance with the Arms Act 1959, and stock timing.`}
              </p>

              <div className={c.conciergePillars}>
                <div className={c.conciergePillar}>
                  <span className={c.conciergePillarIcon}>🛡️</span>
                  <div>
                    <h4 className={c.conciergePillarHead}>100% License-Free</h4>
                    <p className={c.conciergePillarSub}>Strictly within Indian legal thresholds</p>
                  </div>
                </div>
                <div className={c.conciergePillar}>
                  <span className={c.conciergePillarIcon}>🎯</span>
                  <div>
                    <h4 className={c.conciergePillarHead}>Factory Authentic</h4>
                    <p className={c.conciergePillarSub}>Certified OEM products only</p>
                  </div>
                </div>
                <div className={c.conciergePillar}>
                  <span className={c.conciergePillarIcon}>📦</span>
                  <div>
                    <h4 className={c.conciergePillarHead}>Insured Delivery</h4>
                    <p className={c.conciergePillarSub}>Pan-India secure tracked courier</p>
                  </div>
                </div>
              </div>

              <div className={c.conciergeActions}>
                <a
                  className={c.conciergeWa}
                  href={generalEnquiryLink(`${cat.name} Procurement`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className={c.supportGlyph} />
                  Enquire for {cat.name} on WhatsApp
                </a>
                <a className={c.conciergeCall} href={BRAND.phoneHref}>
                  <PhoneIcon width={16} height={16} />
                  Call {BRAND.phone}
                </a>
              </div>
            </div>
          </section>
        )}

        {/* How buying works note */}
        <section className={c.support} aria-labelledby="cat-support">
          <div className={c.supportInner}>
            <div className={c.supportCopy}>
              <p className={c.supportEyebrow}>Quoted on enquiry</p>
              <h2 className={c.supportTitle} id="cat-support">
                Ask before you buy.
              </h2>
              <p className={c.supportBody}>
                There is no checkout and no automated card payment here. Tell us what you are
                looking at and an arms specialist answers with today&apos;s landed price, current shelf
                availability, and unbiased technical guidance.
              </p>
            </div>
            <div className={c.supportActions}>
              <a className={c.supportCall} href={BRAND.phoneHref}>
                <PhoneIcon width={17} height={17} />
                Call {BRAND.phone}
              </a>
              <a
                className={c.supportWa}
                href={generalEnquiryLink(cat.name)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className={c.supportGlyph} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>


      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <SiteFooter />
    </>
  );
}
