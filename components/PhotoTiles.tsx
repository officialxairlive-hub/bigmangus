"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useHomeContent } from "@/lib/home-store";
import { revealOnScroll } from "@/lib/reveal";
import { ArrowIcon } from "./icons";
import s from "@/styles/tiles.module.css";

export default function PhotoTiles() {
  const { tilesSection } = useHomeContent();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return revealOnScroll(el, [...el.querySelectorAll<HTMLElement>("[data-tile]")], {
      staggerMs: 80,
    });
  }, [tilesSection.visible, tilesSection.tiles.length]);

  if (!tilesSection.visible || tilesSection.tiles.length === 0) return null;

  return (
    <section className={s.band} ref={ref} aria-label="Shop by category">
      {tilesSection.tiles.map((t, idx) => (
        <Link key={`${t.href}-${idx}`} href={t.href} className={s.tile} data-tile>
          <Image
            src={t.img}
            alt=""
            fill
            sizes="(max-width: 820px) 100vw, 50vw"
            className={s.tileImg}
            style={{ objectPosition: t.focus || "50% 50%" }}
          />
          <span className={s.tileScrim} aria-hidden />
          <div className={s.tileBody}>
            <h2 className={s.tileTitle}>{t.title}</h2>
            <p className={s.tileSub}>{t.sub}</p>
            <span className={s.tileBtn}>
              {t.cta}
              <ArrowIcon width={15} height={15} />
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}
