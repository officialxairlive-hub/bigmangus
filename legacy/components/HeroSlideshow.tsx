"use client";

import Image from "next/image";
import s from "@/styles/slideshow.module.css";

export type Slide = { key: string; label: string; src: string };

/**
 * The category slideshow. All five banners stay mounted and cross-fade on
 * opacity, so a change is instant and there is no remount flash. Auto-advance,
 * the arrows and the dots all drive the same index that underlines the matching
 * navbar category — one source of truth, so they cannot drift.
 *
 * `fullBleed` switches it from a 16:9 box to an edge-to-edge hero background.
 * Nothing is laid over the artwork — the arrow and dot controls are the only
 * things inside the frame, and the CTAs live below it in the hero.
 */
export default function HeroSlideshow({
  slides,
  index,
  onSelect,
  onPrev,
  onNext,
  fullBleed = false,
}: {
  slides: Slide[];
  index: number;
  onSelect: (i: number) => void;
  onPrev: () => void;
  onNext: () => void;
  fullBleed?: boolean;
}) {
  return (
    <div
      className={`${s.wrap} ${fullBleed ? s.wrapFull : ""}`}
      role="group"
      aria-roledescription="carousel"
      aria-label="Shop by category"
    >
      <div className={`${s.viewport} ${fullBleed ? s.viewportFull : ""}`}>
        {slides.map((sl, i) => (
          <div
            key={sl.key}
            className={`${s.slide} ${i === index ? s.on : ""}`}
            aria-hidden={i !== index}
          >
            {/* Blurred fill behind the banner, so the frame still reads full
                while the artwork itself is shown whole. `cover` alone cut 13.5%
                off the top AND bottom of every banner at 1920×900, and swapped
                to cropping the sides on a tall viewport. */}
            <Image
              src={sl.src}
              alt=""
              fill
              sizes="100vw"
              quality={55}
              priority={i === 0}
              className={s.backdrop}
            />
            <Image
              src={sl.src}
              alt={`${sl.label} — Big Man Guns`}
              fill
              sizes="100vw"
              quality={82}
              priority={i === 0}
              className={s.img}
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        className={`${s.arrow} ${s.prev}`}
        onClick={onPrev}
        aria-label="Previous category"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 4 7 12l8 8" />
        </svg>
      </button>

      <button
        type="button"
        className={`${s.arrow} ${s.next}`}
        onClick={onNext}
        aria-label="Next category"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 4l8 8-8 8" />
        </svg>
      </button>

      <div className={s.dots}>
        {slides.map((sl, i) => (
          <button
            key={sl.key}
            type="button"
            className={`${s.dot} ${i === index ? s.dotOn : ""}`}
            onClick={() => onSelect(i)}
            aria-label={`Show ${sl.label}`}
            aria-current={i === index ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
