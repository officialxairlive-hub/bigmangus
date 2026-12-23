import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { POLICIES } from "@/lib/legal";
import s from "@/styles/legal.module.css";

export const metadata: Metadata = {
  title: "Policies & Legal — Big Man Guns",
  description:
    "Privacy, terms, shipping, returns, warranty and our airgun policy — written plainly, so you know where you stand before you buy.",
};

export default function LegalIndex() {
  return (
    <div className={s.wrap} style={{ gridTemplateColumns: "minmax(0, 1fr)" }}>
      <div className={s.doc}>
        <p className={s.eyebrow}>Policies &amp; legal</p>
        <h1 className={s.title}>Where You Stand.</h1>
        <p className={s.summary}>
          Buying a firearm or an airgun should never involve guesswork — not
          about the product, and not about what happens after you pay. These are
          the rules we hold ourselves to.
        </p>

        <div className={s.indexGrid}>
          {POLICIES.map((p) => (
            <Link key={p.slug} className={s.card} href={`/legal/${p.slug}`}>
              <h2 className={s.cardTitle}>{p.title}</h2>
              <p className={s.cardBody}>{p.summary}</p>
              <span className={s.cardCta}>
                Read <ArrowIcon width={13} height={13} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
