"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import MobileBackButton from "@/components/MobileBackButton";
import { TOP_LEVEL } from "@/lib/categories";
import cs from "@/styles/cinematic-store.module.css";

const STORE_VIDEOS = [
  "/media/hero-seq-1.mp4",
  "/media/hero-seq-2.mp4",
  "/media/hero-seq-3.mp4",
  "/media/hero-seq-4.mp4",
];

/**
 * CinematicStore — the /store landing page.
 *
 * Pure cinematic department gallery with looping product video sequence hero.
 * All category cards are uniform and equal in size, ensuring clean, balanced presentation.
 */
export default function CinematicStore() {
  const cats = TOP_LEVEL;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoIndex, setVideoIndex] = useState(0);

  const advance = useCallback(() => {
    setVideoIndex((i) => (i + 1) % STORE_VIDEOS.length);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
  }, [videoIndex]);

  return (
    <div className={cs.root}>
      {/* ── Full-bleed hero banner with video animations ── */}
      <div className={cs.hero}>
        <video
          key={STORE_VIDEOS[videoIndex]}
          ref={videoRef}
          autoPlay
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          className={cs.heroVideo}
          poster="/media/hero-seq-poster.jpg"
          aria-hidden="true"
          tabIndex={-1}
          onEnded={advance}
        >
          <source src={STORE_VIDEOS[videoIndex]} type="video/mp4" />
        </video>
        <div className={cs.heroScrim} />
        <div className={cs.heroInner}>
          <div style={{ marginBottom: 12 }}>
            <MobileBackButton fallbackHref="/" label="Back" onDark />
          </div>
          <p className={cs.heroEye}>The Arsenal</p>
          <h1 className={cs.heroTitle}>SHOP BY DEPARTMENT</h1>
          <div className={cs.heroRule} />
        </div>
      </div>

      {/* ── Uniform Department Grid: All cards identical in size ── */}
      <div className={cs.deptWrap}>
        <div className={cs.deptGrid}>
          {cats.map((cat, i) => (
            <Link key={cat.slug} href={cat.cta.href} className={cs.card}>
              <Image
                src={cat.thumbnail ?? cat.hero}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={cs.cardImg}
              />
              <div className={cs.cardScrim} />
              <div className={cs.cardBody}>
                <p className={cs.cardEye}>Department 0{i + 1}</p>
                <h2 className={cs.cardName}>{cat.name.toUpperCase()}</h2>
                <p className={cs.cardSub}>{cat.short}</p>
                <span className={cs.cardCta}>EXPLORE →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
