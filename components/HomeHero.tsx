"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { HeroContent } from "@/lib/home-content";
import { ArrowIcon } from "./icons";
import s from "@/styles/hero-cinematic.module.css";

/**
 * The hero.
 *
 * A sequence of product films, played one after another and then round again,
 * with the metallic emblem over them, the slogan and two calls to action.
 *
 * ── Why a sequence rather than one film ──────────────────────────────────
 * Each clip was delivered as a standalone commercial, so the hero plays them
 * as a reel: the first starts on load, each one hands over on `ended`, and the
 * last hands back to the first. Only the film currently on screen is ever
 * fetched — the rest are pulled down just before they are needed — so the
 * first paint costs one clip's worth of bytes, not the whole run.
 *
 * ── The backdrop is dark now ─────────────────────────────────────────────
 * The previous film was a white studio at 0.97 mean luminance, which is why
 * the overlay had to be as heavy as 0.30: white type on a white backdrop
 * measures 1.0:1. These commercials sit between 0.06 and 0.29, so the overlay
 * is deliberately light — it is there to seat the type, not to darken the
 * picture. The measured result is in the README.
 *
 * Nothing starts under prefers-reduced-motion: the poster frame stands in, so
 * those visitors get the same hero without the movement.
 */
export default function HomeHero({ hero }: { hero: HeroContent }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);

  const films = hero.videos?.length ? hero.videos : [];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  /* Autoplay is driven here rather than by an `autoPlay` attribute, because
     reduced-motion visitors must never start it — and an attribute cannot be
     conditional without a hydration mismatch. */
  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduced || !films.length) return;
    v.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, [reduced, index, films.length]);

  /*
   * Retry playback on the first real user gesture.
   *
   * This is what makes the hero work on an iPhone. iOS Safari refuses to start
   * media without a user gesture, and Low Power Mode refuses outright no matter
   * what the `muted` attribute says — so the autoplay attempt above rejects and
   * the hero sits on its poster indefinitely. Neither condition shows up on the
   * desktop engines, which is why this was invisible everywhere except a phone.
   *
   * `bmg:gesture` is dispatched by CinematicIntro when the visitor answers the
   * age gate, which is the one tap the landing page is guaranteed to get. The
   * pointer and touch listeners are the belt-and-braces path for anyone who
   * arrives already verified, or who reaches the page without the cold open.
   */
  useEffect(() => {
    if (reduced || !films.length) return;

    const retry = () => {
      const v = videoRef.current;
      if (!v || !v.paused) return;
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {
          /* still refused — the Play control stays visible so the visitor can
             start it themselves */
        });
    };

    window.addEventListener("bmg:gesture", retry);
    document.addEventListener("pointerdown", retry, { passive: true });
    document.addEventListener("touchstart", retry, { passive: true });
    document.addEventListener("keydown", retry);

    return () => {
      window.removeEventListener("bmg:gesture", retry);
      document.removeEventListener("pointerdown", retry);
      document.removeEventListener("touchstart", retry);
      document.removeEventListener("keydown", retry);
    };
  }, [reduced, films.length]);

  /*
   * Hand over to the next film.
   *
   * React's `key` on the video element is what makes this reliable: changing
   * the key remounts it, so the new source is loaded and started from the
   * beginning rather than inheriting the finished state of the last one. The
   * poster sits underneath as a base layer, so the remount is covered and
   * there is no black frame between clips.
   */
  const advance = useCallback(() => {
    if (films.length < 2) return;
    setIndex((i) => (i + 1) % films.length);
  }, [films.length]);

  /*
   * Warm the next film while the current one plays.
   *
   * A detached <link rel="preload"> is the cheapest way to ask for one file
   * without creating a second decoder. It is removed once the sequence moves
   * on, so the hints do not pile up.
   */
  useEffect(() => {
    if (reduced || films.length < 2) return;
    const next = films[(index + 1) % films.length];
    if (!next) return;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "video";
    link.href = next;
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, [index, films, reduced]);

  const toggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  return (
    <section
      className={`${s.hero} bmg-on-carbon`}
      aria-label="Big Man Guns"
      style={{
        ["--poster" as string]: `url("${hero.poster}")`,
        ["--overlay" as string]: String(hero.overlay),
      }}
    >
      {films.length > 0 && (
        <video
          key={films[index]}
          ref={videoRef}
          className={s.video}
          poster={hero.poster}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onEnded={advance}
          /* No `loop`: a single clip should not repeat, it should hand over. */
        >
          <source src={films[index]} type="video/mp4" />
        </video>
      )}

      <span className={s.overlay} aria-hidden />
      <span className={s.pool} aria-hidden />
      <span className={s.vignette} aria-hidden />

      <div className={s.inner}>
        <Image
          src={hero.emblem}
          alt={hero.emblemAlt}
          width={1400}
          height={545}
          priority
          quality={90}
          sizes="(max-width: 460px) 78vw, 45vw"
          className={s.emblem}
        />

        <p className={s.slogan}>{hero.slogan}</p>

        <div className={s.btns}>
          <Link className={s.btn} href={hero.primary.href}>
            {hero.primary.label}
            <ArrowIcon className={s.btnArrow} />
          </Link>
          <Link className={s.btnGhost} href={hero.secondary.href}>
            {hero.secondary.label}
          </Link>
        </div>
      </div>

      {/* WCAG 2.2.2: moving content that runs for more than five seconds needs
          a mechanism to stop it. It pauses the current film and holds the
          sequence where it is. */}
      {!reduced && films.length > 0 && (
        <button
          type="button"
          className={s.videoToggle}
          aria-pressed={!playing}
          onClick={toggle}
        >
          {playing ? "Pause" : "Play"}
        </button>
      )}
    </section>
  );
}
