"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Start every page at the top.
 *
 * The App Router is supposed to do this itself on a pathname change, but it
 * does not here: instrumenting `window.scrollTo` across a client-side
 * navigation shows it is never called. What a visitor sees instead is the old
 * offset being clamped down as the shorter new page replaces the taller old
 * one, which leaves them parked near the bottom of a page they have just
 * arrived on. This does the reset explicitly so it does not depend on the
 * framework's own handling.
 *
 * Three cases it deliberately does not touch:
 *
 *   · A URL with a hash — `#journal`, `#learning`. Those are meant to scroll to
 *     a section, and jumping to the top would break every in-page link.
 *   · Back and forward. The browser restores the previous offset on popstate,
 *     and overriding that is worse than the bug being fixed: going back and
 *     losing your place is its own complaint.
 *   · `prefers-reduced-motion` is not consulted, because this sets `auto`
 *     rather than `smooth` — the reset is a jump, never an animation, so there
 *     is nothing to reduce.
 */
export default function ScrollReset() {
  const pathname = usePathname();
  const popped = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    // First render is the initial load, which the browser already puts at 0.
    if (first.current) {
      first.current = false;
      return;
    }

    if (popped.current) {
      popped.current = false;
      return;
    }

    if (window.location.hash) return;

    /*
     * `html { scroll-behavior: smooth }` applies to programmatic scrolls too,
     * so a plain scrollTo(0,0) would animate the whole way up — slow on a long
     * page, and cancellable by the next click. Suspending it for the one call
     * makes the reset a jump, which is what a page change should feel like.
     */
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }, [pathname]);

  return null;
}