"use client";

import { useEffect, useState } from "react";
import s from "@/styles/disclaimer.module.css";

/**
 * The age gate — as a fallback, not as the primary.
 *
 * On the landing page this no longer appears at all. The cold open asks the
 * question as its first beat, in one overlay with the intro, and holds the
 * reveal until it is answered. That is deliberate: as two separate overlays
 * they fought each other. The disclaimer owned the screen while the animation
 * played underneath it on its own clock, so a visitor who actually read the
 * disclaimer — the whole point of showing one — dismissed it to find the intro
 * already over, and the landing page appeared to have no intro.
 *
 * This component still matters everywhere else: the store, the journal, the
 * policy pages, and any visitor whose motion preference means the cold open
 * never runs. There it behaves exactly as it always did.
 *
 * It appears once and is remembered, and it used to leave a mark on the page
 * either way. Two bugs, both fixed here:
 *
 *   · Accepting restored the scroll lock by writing `overflow: "auto"` onto
 *     <body>, which is not the same as undoing it. An inline `overflow: auto`
 *     on the body changes the scroll model for the rest of the session — the
 *     body becomes a scroll container rather than the viewport — and it was
 *     never removed. Clearing the property is what actually restores things.
 *   · If it was dismissed by any route other than the button, the lock was
 *     never released at all and the page could not be scrolled. The cleanup
 *     below now guarantees it, whatever path got us out.
 *
 * While it is up the page behind genuinely should not scroll, so the lock
 * itself stays — it is simply undone properly.
 */
export default function AgeDisclaimer() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    /*
     * Stand down when the cold open is going to ask instead.
     *
     * `__bmgIntro` is written by the inline script before first paint, so it is
     * already set by the time this runs. When the intro is running it owns the
     * question, and raising a second overlay here would put us straight back
     * into the fight this was meant to end.
     */
    const introWillAsk =
      typeof window !== "undefined" && window.__bmgIntro !== "off";
    if (introWillAsk) return;

    let already = false;
    try {
      already = window.localStorage.getItem("bmg_age_verified") === "true";
    } catch {
      /* private mode or storage disabled — treat as unverified and ask */
    }
    if (!already) setShow(true);
  }, []);

  useEffect(() => {
    if (!show) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [show]);

  const handleAccept = () => {
    localStorage.setItem("bmg_age_verified", "true");
    setShow(false);
  };

  const handleDecline = () => {
    window.location.href = "https://www.google.com";
  };

  if (!show) return null;

  return (
    <div className={s.overlay}>
      <div className={s.modal}>
        <h2 className={s.title}>Age Restricted Content</h2>
        <p className={s.text}>
          You must be 18 years of age or older to enter this site. By clicking "I am 18 or older", you confirm that you meet the age requirement and agree to abide by our terms of service and local firearms regulations.
        </p>
        <div className={s.actions}>
          <button className={s.btnPrimary} onClick={handleAccept}>
            I am 18 or older
          </button>
          <button className={s.btnSecondary} onClick={handleDecline}>
            I am under 18 (Exit)
          </button>
        </div>
      </div>
    </div>
  );
}
