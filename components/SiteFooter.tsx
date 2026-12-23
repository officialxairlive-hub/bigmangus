"use client";

import Image from "next/image";
import Link from "next/link";
import { POLICIES } from "@/lib/legal";
import { CATEGORY_RAIL } from "@/lib/site";
import { useHomeContent } from "@/lib/home-store";
import s from "@/styles/footer.module.css";

export default function SiteFooter() {
  const { brand, socialReels } = useHomeContent();
  const phoneDigits = brand.phone.replace(/\D/g, "");

  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.brandCol}>
          <Image
            src="/bmg-hero-logo.png"
            alt={brand.name}
            width={1024}
            height={593}
            unoptimized
            className={s.brandMark}
          />
          <p className={s.tagline}>{brand.tagline}</p>
          <p className={s.note}>{brand.footerNote}</p>
        </div>

        <div className={s.col}>
          <p className={s.colHead}>Shop</p>
          <ul className={s.colList}>
            {CATEGORY_RAIL.map((c) => (
              <li key={c.key}>
                <Link href={c.href}>{c.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/store">All products</Link>
            </li>
          </ul>
        </div>

        <div className={s.col}>
          <p className={s.colHead}>Learn</p>
          <ul className={s.colList}>
            <li>
              <Link href="/training">Training</Link>
            </li>
            <li>
              <Link href="/articles">Articles</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className={s.col}>
          <p className={s.colHead}>Visit</p>
          <ul className={s.colList}>
            <li>
              <a href={`tel:+91${phoneDigits}`}>Call {brand.phone}</a>
            </li>
            <li>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </li>
            <li>
              <span>{brand.addressLine}</span>
            </li>
            <li>
              <a href={socialReels.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram ({socialReels.instagramHandle})
              </a>
            </li>
            <li>
              <a href={socialReels.youtubeUrl} target="_blank" rel="noopener noreferrer">
                YouTube ({socialReels.youtubeHandle})
              </a>
            </li>
          </ul>
        </div>

        <div className={s.col}>
          <p className={s.colHead}>Policies</p>
          <ul className={s.colList}>
            {POLICIES.map((p) => (
              <li key={p.slug}>
                <Link href={`/legal/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/legal">All policies</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={s.bottom}>
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <span>{brand.tagline}</span>
      </div>
    </footer>
  );
}
