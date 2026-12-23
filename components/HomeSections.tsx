"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useHomeContent } from "@/lib/home-store";
import { revealOnScroll } from "@/lib/reveal";
import { ArrowIcon } from "./icons";
import s from "@/styles/home.module.css";

export function Closing() {
  const { closing, brand } = useHomeContent();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoIndex, setVideoIndex] = useState(0);

  const videos = closing.videos.length ? closing.videos : ["/media/hero-seq-1.mp4"];
  const safeIdx = videoIndex % videos.length;

  const advance = useCallback(() => {
    setVideoIndex((i) => (i + 1) % videos.length);
  }, [videos.length]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
  }, [safeIdx]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return revealOnScroll(el, [...el.querySelectorAll<HTMLElement>("[data-reveal-closing]")], {
      staggerMs: 90,
    });
  }, [closing.visible]);

  if (!closing.visible) return null;

  return (
    <section
      className={`${s.section} ${s.sectionDark} ${s.closingBand} bmg-on-carbon`}
      aria-labelledby="closing-title"
      ref={ref}
    >
      {/* Looping hero video sequence — same videos as the hero section for unified feel */}
      <video
        key={videos[safeIdx]}
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        className={s.closingBg}
        aria-hidden="true"
        tabIndex={-1}
        onEnded={advance}
      >
        <source src={videos[safeIdx]} type="video/mp4" />
      </video>
      {/* Same 3-layer cinematic overlay stack as the hero section */}
      <span className={s.overlay} aria-hidden />
      <span className={s.pool} aria-hidden />
      <span className={s.vignette} aria-hidden />

      <div className={s.inner} data-reveal-closing>
        <div className={s.closing}>
          <h2 className={s.closingTitle} id="closing-title">
            {closing.title}
          </h2>
          <p className={s.closingLead}>{closing.body}</p>

          <p className={s.closingSupport}>
            <strong>{closing.trustTitle}</strong> {closing.trustBody}
          </p>

          <div className={s.closingBtns}>
            <Link className={s.closingBtn} href={closing.primaryHref}>
              {closing.primaryLabel}
              <ArrowIcon width={17} height={17} />
            </Link>
            <Link className={s.closingBtnGhost} href={closing.secondaryHref}>
              {closing.secondaryLabel}
            </Link>
          </div>

          <div className={s.closingFoot}>
            <a className={s.closingFootItem} href={`tel:+91${brand.phone.replace(/\D/g, "")}`}>
              <span className={s.closingFootLabel}>Call</span>
              <span className={s.closingFootValue}>{brand.phone}</span>
            </a>
            <a className={s.closingFootItem} href={`mailto:${brand.email}`}>
              <span className={s.closingFootLabel}>Email</span>
              <span className={s.closingFootValue}>{brand.email}</span>
            </a>
            <Link className={s.closingFootItem} href="/contact">
              <span className={s.closingFootLabel}>Visit</span>
              <span className={s.closingFootValue}>{brand.addressLine}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
