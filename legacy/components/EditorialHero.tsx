"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CATEGORY_RAIL, HERO } from "@/lib/site";
import { ArrowIcon } from "./icons";
import s from "@/styles/hero-editorial.module.css";

const pad = (n: number) => String(n + 1).padStart(2, "0");

/**
 * Split editorial hero.
 *
 * The stage is a selectable product-family showcase: choosing a family swaps
 * the photography, the title and the destination together, behind a crossfade
 * that preserves the layout. It does not auto-advance — the brief is explicit
 * that visitors need time to read, and that rapid movement is hardest on older
 * and motion-sensitive users. The default view is fully useful untouched.
 *
 * Rail items are links, not bare buttons: hovering or focusing previews the
 * family, activating navigates. A touchscreen tap therefore still goes
 * somewhere instead of revealing a stage it cannot then reach.
 */
export default function EditorialHero() {
  const [active, setActive] = useState(0);
  const current = CATEGORY_RAIL[active];

  return (
    <section className={s.hero} aria-labelledby="hero-headline">
      <div className={s.copy}>
        <h1 className={s.headline} id="hero-headline">
          <span>{HERO.headline[0]}</span>
          <span>
            <em>{HERO.headline[1]}</em>
          </span>
        </h1>

        <p className={s.body}>{HERO.body}</p>

        <div className={s.actions}>
          <Link className={s.btnPrimary} href={HERO.primary.href}>
            {HERO.primary.label}
            <ArrowIcon className={s.btnArrow} />
          </Link>
          <Link className={s.btnGhost} href={HERO.secondary.href}>
            {HERO.secondary.label}
            <ArrowIcon className={s.btnArrow} />
          </Link>
        </div>

        <p className={s.storeLine}>
          <span className={s.storeDot} aria-hidden />
          {HERO.storeLine}
        </p>
      </div>

      <div className={s.stage}>
        <div className={s.frame}>
          {CATEGORY_RAIL.map((c, i) => (
            <div
              key={c.key}
              className={`${s.slide} ${i === active ? s.slideOn : ""}`}
              aria-hidden={i !== active}
            >
              <Image
                src={c.image}
                alt=""
                width={1400}
                height={788}
                priority={i === 0}
                sizes="(max-width: 1100px) 100vw, 55vw"
                className={s.slideImg}
              />
            </div>
          ))}

          <div className={s.meta}>
            <div className={s.metaText}>
              <p className={s.metaTitle}>{current.stageTitle}</p>
              <p className={s.metaLine}>{current.stageLine}</p>
              <Link className={s.stageCta} href={current.href}>
                Explore the collection <span aria-hidden>→</span>
              </Link>
            </div>
            <p className={s.counter}>
              <b>{pad(active)}</b> / {pad(CATEGORY_RAIL.length - 1)}
            </p>
          </div>
        </div>
      </div>

      {/* bottom edge — selects the stage, and links to the family */}
      <div className={s.rail} role="tablist" aria-label="Product families">
        {CATEGORY_RAIL.map((c, i) => (
          <Link
            key={c.key}
            href={c.href}
            role="tab"
            aria-selected={i === active}
            className={`${s.railItem} ${i === active ? s.railItemActive : ""}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className={s.railNum}>{pad(i)}</span>
            <span className={s.railLabel}>{c.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
