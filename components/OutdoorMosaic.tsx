"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePosts } from "@/lib/blog-store";
import { useHomeContent } from "@/lib/home-store";
import { revealOnScroll } from "@/lib/reveal";
import { ArrowIcon } from "./icons";
import { formatDay } from "@/lib/dates";
import s from "@/styles/home.module.css";

const FALLBACK = "/photos/target-9ring.webp";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function issueOf(iso: string): string {
  const m = /^(\d{4})-(\d{2})/.exec(iso);
  if (!m) return "";
  const month = MONTHS[Number(m[2]) - 1];
  return month ? `${month} ${m[1]}` : "";
}

export default function OutdoorMosaic() {
  const posts = usePosts();
  const { journalSection } = useHomeContent();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return revealOnScroll(el, [...el.querySelectorAll<HTMLElement>("[data-tile]")]);
  }, [posts.length, journalSection.visible]);

  const tiles = posts.slice(0, 3);
  if (!journalSection.visible || tiles.length === 0) return null;

  return (
    <section
      className={`${s.section} ${s.outdoor}`}
      aria-labelledby="outdoor-title"
      ref={ref}
    >
      {/* ---------------------------- Broadside Masthead ---------------------------- */}
      <div className={s.masthead} data-tile>
        <div className={s.mastheadTitleRow}>
          <h2 className={s.title} id="outdoor-title">
            {journalSection.title}
          </h2>
        </div>

        <div className={s.standfirst}>
          <p className={s.lead}>{journalSection.lead}</p>
          <Link className={s.headLink} href="/training">
            {journalSection.ctaLabel} <ArrowIcon width={14} height={14} />
          </Link>
        </div>
      </div>

      {/* ----------------------------- 3-Column Broadside Columns ----------------------------- */}
      <div className={s.broadsideGrid}>
        {tiles.map((p, idx) => {
          const words = (p.body || "").split(/\s+/).length;
          const readTime = `${Math.max(3, Math.round(words / 140))} MIN READ`;

          return (
            <article className={s.editorialCol} key={p.slug}>
              <Link
                className={s.editorialCard}
                href={`/training/${p.slug}`}
                aria-label={`Read: ${p.title}`}
              >
                <div className={s.cardFrame}>
                  <Image
                    src={p.cover || FALLBACK}
                    alt=""
                    width={800}
                    height={500}
                    sizes="(max-width: 900px) 100vw, 32vw"
                    className={s.cardImg}
                  />
                  <div className={s.cardTagOverlay}>
                    <span className={s.tagBadge}>{p.tags[0] || "DISPATCH"}</span>
                  </div>
                </div>

                <div className={s.cardContent}>
                  <h3 className={s.cardTitle}>{p.title}</h3>
                  
                  <p className={s.cardDeck}>{p.excerpt}</p>

                  <div className={s.cardFooter}>
                    <div className={s.cardMeta}>
                      <time dateTime={p.date}>{formatDay(p.date)}</time>
                      <span aria-hidden> · </span>
                      <span>{readTime}</span>
                    </div>

                    <span className={s.cardAction}>
                      Read Article <ArrowIcon width={13} height={13} />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
