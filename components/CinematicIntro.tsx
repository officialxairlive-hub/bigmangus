"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import s from "@/styles/intro.module.css";

/** three.js stays out of the initial bundle until the intro actually runs. */
const Bullet3D = dynamic(() => import("./Bullet3D"), { ssr: false });

type Phase = "playing" | "leaving" | "done";

/**
 * The cold open runs for TWO SECONDS, start to finish.
 *
 * It used to run ~6s (0 -> 99% between 2.0s and 4.2s, with a 9s ceiling). That
 * is a long time to hold someone in front of a shop, and the intro is a title
 * sequence rather than a loading screen — the page behind it is already built
 * by the time it plays. Every beat is scaled to the same 2s budget, so the
 * choreography is preserved, just run faster.
 */
const BAR_START = 120;
/** … reaches 99% here. */
const BAR_END = 1200;
/** The uncapped last 1%, so the finish reads as a deliberate snap. */
const RUSH_MS = 180;
/**
 * Never hold the visitor longer than this. This is the 2s promise, and it is
 * a ceiling rather than a target — the exit adds ~0.42s on top, so the whole
 * cold open lands at about two seconds from first paint.
 */
const HARD_MS = 1350;
/** If the 3D round has not reported ready by now — slow chunk, or no WebGL at
 *  all — start the reveal anyway. The cold open must never hang on one asset;
 *  without WebGL it degrades cleanly to logo + slogan + loading bar. */
const GRACE_MS = 150;
/** A visitor who has just answered the age gate has already served their wait,
 *  so their reveal is this short rather than the full cold open again. */
const CONFIRM_MS = 1100;

const AGE_KEY = "bmg_age_verified";

/**
 * Full-screen cinematic cold open — and, on the landing page, the age gate.
 *
 * ── Why these two are one overlay ────────────────────────────────────────
 * They used to be two. The age disclaimer appeared immediately as its own
 * fixed modal and locked the page, while the cold open ran underneath it on
 * its own clock. A visitor who took a moment to read the disclaimer — which is
 * the entire point of showing it — would dismiss it to find the animation
 * already gone, and the landing page looked as though it had no intro at all.
 * Two gates in sequence, one of them invisible.
 *
 * Now the disclaimer is the first beat *of* the cold open. One overlay, one
 * decision, and the animation is guaranteed to be seen because it has not
 * started until the visitor has answered.
 *
 * It also fixes autoplay on iPhone. iOS will not begin media playback without
 * a user gesture, and Low Power Mode blocks it outright whatever the `muted`
 * attribute says. The age confirmation is a real tap, and `finish` announces
 * it on `bmg:gesture` so the hero film can start from it — the gesture that
 * answers the gate is the same one that starts the video.
 *
 * A visitor who has verified before skips the age beat entirely and gets the
 * cold open exactly as it always was.
 *
 * Deliberately sparse. There is no boot-sequence label, no rotating tips, no
 * scanline overlay and no decorative dividers: this kind of stacked faux-
 * technical chrome is what makes an intro read as generated rather than
 * art-directed, and each one competes with the round for attention.
 */
export default function CinematicIntro() {
  const [phase, setPhase] = useState<Phase>("playing");
  const [progress, setProgress] = useState(0);
  const [beats, setBeats] = useState(false);
  const [bulletReady, setBulletReady] = useState(false);
  /** null until the effect has read storage — avoids rendering the age beat
   *  for one frame for someone who answered it months ago. */
  const [verified, setVerified] = useState<boolean | null>(null);

  const doneRef = useRef(false);
  const startedRef = useRef(false);
  const rafRef = useRef(0);
  /* The bar is written straight to the DOM each frame; only the whole-number
     readout goes through state. Calling setState with the raw float (as this
     first did) re-rendered the entire overlay — logo image included — 60 times
     a second, which is the kind of thing that reads as "glitchy". */
  const fillRef = useRef<HTMLDivElement>(null);
  const lastPctRef = useRef(-1);
  /* True only when this page view is the one that answered the gate, so the
     reveal can be short for them and full-length for everyone else. `verified`
     cannot carry this: by the time the bar runs it is true either way. */
  const justConfirmedRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    cancelAnimationFrame(rafRef.current);
    if (fillRef.current) fillRef.current.style.width = "100%";
    lastPctRef.current = 100;
    setProgress(100);
    setPhase("leaving");

    document.documentElement.classList.remove("intro-lock");
    document.body.classList.add("intro-lift");

    /* Tell whoever is listening that a real user gesture has happened. iOS
       will not start media without one, and this is the only tap the landing
       page is guaranteed to get before the visitor starts browsing. */
    try {
      window.dispatchEvent(new Event("bmg:gesture"));
    } catch {
      /* an engine that cannot construct an Event is not worth failing the
         whole reveal over */
    }

    window.setTimeout(() => setPhase("done"), 430);
    window.setTimeout(
      () => document.body.classList.remove("intro-lift"),
      1600,
    );
  }, []);

  /* ---- read the age answer, then decide whether to play at all ---- */
  useEffect(() => {
    if (typeof document === "undefined") return;

    let already = false;
    try {
      already = window.localStorage.getItem(AGE_KEY) === "true";
    } catch {
      /* private mode or storage disabled — treat as unverified */
    }

    /*
     * Three ways to be told to stand down, and the scroll lock is applied only
     * after all of them have been checked.
     *
     * `window.__bmgIntro` is written by the inline script before first paint
     * and survives hydration; the `data-intro` attribute does not survive a
     * React tree regeneration. Asking `matchMedia` directly means that even if
     * BOTH flags were lost, a visitor who asked for reduced motion can never
     * end up with a locked page behind an overlay the stylesheet is hiding —
     * which is the failure that made the intro look broken on a phone.
     */
    const flaggedOff =
      (typeof window !== "undefined" && window.__bmgIntro === "off") ||
      document.documentElement.dataset.intro === "off";
    const reduceNow =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.__bmgVerified = already;
    setVerified(already);

    if (flaggedOff || reduceNow) {
      setPhase("done");
      return;
    }

    document.documentElement.classList.add("intro-lock");
  }, []);

  const acceptAge = useCallback(() => {
    try {
      window.localStorage.setItem(AGE_KEY, "true");
    } catch {
      /* they are verified for this page view either way */
    }
    window.__bmgVerified = true;
    justConfirmedRef.current = true;
    setVerified(true);
  }, []);

  /* ---- gate the beats on the 3D round, with a grace window ---- */
  useEffect(() => {
    if (phase !== "playing" || startedRef.current) return;
    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      setBeats(true);
    };
    if (bulletReady) {
      start();
      return;
    }
    const id = window.setTimeout(start, GRACE_MS);
    return () => window.clearTimeout(id);
  }, [phase, bulletReady]);

  /* ---- progress readout + exit, timed from when the beats start ----
   *
   * Held until `verified === true`. That is what makes the disclaimer a step
   * rather than a decoration: neither the bar nor the overlay moves until the
   * visitor has answered it.
   */
  const waitingOnAge = verified === false;

  useEffect(() => {
    if (phase !== "playing" || !beats || waitingOnAge) return;

    const start = performance.now();
    const rush = justConfirmedRef.current ? CONFIRM_MS : 0;
    let readyAt = rush > 0 ? 0 : -1;

    const onLoad = () => {
      if (readyAt < 0) readyAt = performance.now() - start;
    };
    if (document.readyState === "complete" || rush > 0) onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    const paint = (p: number) => {
      if (fillRef.current) fillRef.current.style.width = `${p}%`;
      const ip = Math.floor(p);
      if (ip !== lastPctRef.current) {
        lastPctRef.current = ip;
        setProgress(ip);
      }
    };

    const tick = () => {
      const el = performance.now() - start;
      const loaded = readyAt >= 0;

      let p: number;

      if (rush > 0) {
        /* Short run for someone who just answered the gate: 0 -> 100 with no
           slow lead-in, because they have already waited. */
        p = Math.min(100, (el / rush) * 100);
        if (p >= 100) {
          paint(100);
          finish();
          return;
        }
      } else {
        // Time-driven travel to 99%: the bar is always visibly moving, so it
        // can never stall on a number while we wait on a slow asset.
        if (el < BAR_START) p = 0;
        else if (el < BAR_END) p = ((el - BAR_START) / (BAR_END - BAR_START)) * 99;
        else p = 99;

        /*
         * Completion is the CLOCK, not the network.
         *
         * This used to require `loaded` — the window `load` event — as well as
         * the bar reaching its end, which tied the intro's length to whatever
         * the slowest asset on the page happened to be. Measured, that held a
         * visitor for 5.9s against a 2s budget, because `load` did not land
         * until ~4.8s. The cold open is a title sequence, not a loading screen:
         * the page behind it is already built and interactive, so holding it
         * open for the last image buys nothing and costs seconds.
         */
        if (el >= BAR_END) {
          p = Math.min(100, 99 + ((el - BAR_END) / RUSH_MS) * 100);
          if (p >= 100) {
            paint(100);
            finish();
            return;
          }
        }

        // hard ceiling
        if (el >= HARD_MS) {
          paint(100);
          finish();
          return;
        }
      }

      paint(p);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, beats, finish, waitingOnAge]);

  /*
   * A tap anywhere skips — not just the corner control.
   *
   * Guarded on `showAge` so the tap that answers the age gate cannot also be
   * the tap that skips the animation. Answering the gate is the one moment the
   * visitor has explicitly asked to see what comes next, and swallowing it
   * would be the worst possible time to be eager.
   *
   * Declared up here with the other hooks, above the `phase === "done"` early
   * return. It sat below that return when this was first written, which is a
   * hooks-order violation: on the render where the intro finishes, the
   * component returned before this hook ran, React saw a different number of
   * hooks than the previous render, and threw error #300.
   */
  const onOverlayTap = useCallback(() => {
    if (doneRef.current) return;
    finish();
  }, [finish]);

  if (phase === "done") return null;

  /* Before the answer is known the overlay is up but the loading beats are
     not — it is already covering the page, so there is nothing to flash.
     The `beats` class is still applied while the gate is up, and it has to be:
     `.intro:not(.beats)` pauses the logo and slogan animations at their start
     state, which is `translateY(102%)` inside the mask. Without it the age
     question would be asked over an empty frame. */
  const showAge = verified === false;

  return (
    <div
      className={`${s.intro} ${beats || showAge ? s.beats : ""} ${
        phase === "leaving" ? s.leaving : ""
      } ${showAge ? s.ageUp : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={showAge ? "Age confirmation" : "Big Man Guns — loading"}
      data-skippable={showAge ? undefined : ""}
      onClick={showAge ? undefined : onOverlayTap}
    >
      <div className={s.bg} aria-hidden />

      {/* the 3D 9mm round — the hero of the cold open */}
      <div
        className={`${s.bullet} ${bulletReady ? s.bulletGo : ""}`}
        aria-hidden
      >
        <Bullet3D
          variant="intro"
          className={s.bulletCanvas}
          onReady={() => setBulletReady(true)}
        />
      </div>

      <div className={s.grain} aria-hidden />
      <div className={s.vignette} aria-hidden />

      {/* The hint, and the accessible path.
          Pointer and touch users just tap the screen; this exists so a
          keyboard or screen-reader user has a real focusable control with a
          name. Escape does the same thing. */}
      {!showAge && (
        <button
          type="button"
          className={s.skip}
          onClick={(e) => {
            e.stopPropagation();
            finish();
          }}
        >
          Tap anywhere to skip
        </button>
      )}

      <div className={s.safe}>
        <div className={s.lockup}>
          <div className={s.logoWrap}>
            <span className={s.flare} aria-hidden />
            {/* masked rise: the artwork slides up inside this box, which is
                compositor-only, unlike the clip-path + blur it replaced */}
            <div className={s.logoMask}>
              <Image
                src="/bmg-intro-logo.png"
                alt="Big Man Guns"
                width={1600}
                height={927}
                priority
                className={s.logo}
              />
            </div>
          </div>

          {/* One line, one beat. The sentence's own full stops carry the yellow
              — an invented bullet glyph standing in for punctuation was doing
              the accent's job for it. */}
          <p className={s.slogan}>
            Equipping <span className={s.wordAccent}>Shooters.</span> Educating{" "}
            <span className={s.wordAccent}>Minds.</span>
          </p>

          {showAge && (
            <div className={s.age}>
              <p className={s.ageTitle}>Are you 18 or older?</p>
              <p className={s.ageText}>
                This site shows shooting sports equipment and accessories, and
                you must be 18 or over to enter. Airguns sold here sit outside
                the Arms Act, but safe handling, storage and the rules where you
                live remain your responsibility. By entering you confirm you
                meet the age requirement and will follow the law.
              </p>
              <div className={s.ageActions}>
                <button
                  type="button"
                  className={s.ageEnter}
                  onClick={(e) => {
                    /* the overlay's tap handler is already guarded on showAge,
                       but stopping here means the accept click can never be
                       read as a skip under any timing */
                    e.stopPropagation();
                    acceptAge();
                  }}
                >
                  I am 18 or older
                </button>
                <a
                  className={s.ageExit}
                  href="https://www.google.com"
                  rel="nofollow noreferrer"
                >
                  I am under 18
                </a>
              </div>
            </div>
          )}
        </div>

        {!showAge && (
          <div className={s.load}>
            <div className={s.loadTop}>
              <span className={s.loadLabel}>Loading</span>
              <span className={s.loadPct}>
                {progress}
                <i>%</i>
              </span>
            </div>
            <div
              className={s.barTrack}
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              {/* width is owned by the rAF loop via ref — not React */}
              <div ref={fillRef} className={s.barFill} />
            </div>
          </div>
        )}
      </div>

      <div className={s.barTop} aria-hidden />
      <div className={s.barBottom} aria-hidden />
    </div>
  );
}
