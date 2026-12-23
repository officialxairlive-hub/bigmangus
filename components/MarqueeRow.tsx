"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { buildRow, type HomeRow } from "@/lib/home-content";
import { useLiveProducts } from "@/components/LiveProductsProvider";
import { revealOnScroll } from "@/lib/reveal";
import { FAMILY_LABELS } from "@/lib/products";
import { ArrowIcon } from "./icons";
import SigEmblem from "@/components/SigEmblem";
import sig from "@/styles/sig-store.module.css";
import s from "@/styles/dynamic-home.module.css";

/**
 * A photographic ground, by row id.
 *
 * Only the first row gets one: the rows below are the same object repeated, and
 * a photograph on every one would turn the homepage into a stack of bands.
 *
 * The image is the whole section, not a strip behind the heading — one frame
 * behind the head and the cards, with a flat dark overlay over it and nothing
 * else done to it.
 *
 * Look-only: no claim is made that the frame shows what the row sells.
 */
const ROW_PHOTO: Record<string, string> = {
  hot: "/photos/ref/shop-wall.webp",
};

/**
 * How long a press has to last before it counts as a hold rather than a click.
 *
 * 450ms sits above a deliberate click and below the point where a press feels
 * like a hold. Shorter and a slow click would stop the row; longer and the
 * pause would arrive after the visitor had already given up on it.
 */
const HOLD_MS = 450;

/**
 * The marquee under the hero.
 *
 * The same cards as a category row, but scrolling: the track holds the full
 * product list twice and translates by exactly -50%, so the moment the first
 * copy leaves the left edge the second is already in its place and the loop
 * has no seam.
 *
 * Three things it owes the visitor, all of which the earlier slideshow work
 * established as non-negotiable here:
 *
 *   · A real pause control. Continuous movement needs a way to stop it — that
 *     is WCAG 2.2.2, and it is also just manners.
 *   · Hovering a card enlarges it — but does NOT stop the row.
 *   · Pressing and holding DOES stop the row, with a mouse exactly as with a
 *     finger. Holding is a deliberate act ("I want to look at this one"), so it
 *     is the right trigger for stopping the motion; hovering is not, because
 *     the pointer sweeps across the row on its way somewhere else and pausing
 *     on that would leave the row stopped almost permanently.
 *   · Keyboard focus does pause it: a link that slides out from under the focus
 *     ring cannot be reached, which would make the row keyboard-unusable.
 *   · Under prefers-reduced-motion the animation never starts and the track
 *     becomes an ordinary sideways-scrollable row — every product still
 *     present and reachable, nothing moving.
 *
 * The animation is a transform on the track and nothing else, so it stays on
 * the compositor.
 */
export default function MarqueeRow({ row }: { row: HomeRow }) {
  const { products: liveProducts } = useLiveProducts();
  const entries = buildRow(row, liveProducts);
  const wrapRef = useRef<HTMLDivElement>(null);

  /*
   * Which card the pointer is currently pressed down on — a mouse button or a
   * finger, it makes no difference.
   *
   * Keyed per card, not a single boolean for the row: the zoom has to belong to
   * one product. Marking the whole row as held would scale every card in it at
   * once and the answer to "what is this one?" would be all of them.
   */
  const [held, setHeld] = useState<string | null>(null);

  /*
   * When the current press began, so a hold can be told apart from a click.
   *
   * Releasing a held link would otherwise navigate you to the store — you press
   * to read a product, and letting go throws you off the page. A press that
   * lasted longer than HOLD_MS is a hold, not a click, and the click it would
   * have produced gets swallowed.
   */
  const pressedAt = useRef(0);

  /*
   * Whether the track is moving.
   *
   * `override` is null until someone touches the button, which means "follow
   * the system": running normally, still under prefers-reduced-motion. Pressing
   * Play sets it true, and an explicit request from the person in front of the
   * screen outranks the preference — so a visitor whose Mac reduces motion
   * still has a way to see the row move, and everyone else is unaffected.
   */
  const [override, setOverride] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);
  const running = override ?? !reduced;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    // Safari iOS safety: clear stuck touch-hold state when switching tabs or scrolling back
    const clearHold = () => setHeld(null);
    window.addEventListener("touchend", clearHold, { passive: true });
    window.addEventListener("touchcancel", clearHold, { passive: true });
    document.addEventListener("visibilitychange", clearHold);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("touchend", clearHold);
      window.removeEventListener("touchcancel", clearHold);
      document.removeEventListener("visibilitychange", clearHold);
    };
  }, []);

  /* A marquee is decorative movement, not a reveal — but the cards still fade
     up once so the section does not simply appear. */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const cards = [...el.querySelectorAll<HTMLElement>("[data-card]")];
    return revealOnScroll(el, cards, { staggerMs: 45 });
  }, [row.id]);


  /* Twice is the minimum that loops seamlessly. If the list is very short the
     track would be narrower than the viewport and reveal a gap, so the copies
     multiply until there is enough to fill a wide screen. */
  const photo = ROW_PHOTO[row.id];

  const copies = entries.length >= 6 ? 2 : Math.max(2, Math.ceil(12 / Math.max(1, entries.length)));

  return (
    <section
      /* This row sits on a photograph. The photograph is the section ground —
         one image behind the head and the cards — held down by a flat dark
         overlay so the white headline and the white cards both have something
         to land on. Every other row keeps the page's light ground. */
      className={`${s.row}${photo ? ` ${s.rowPhoto}` : ""}`}
      ref={wrapRef}
      aria-labelledby={`row-${row.id}`}
    >
      {photo && (
        <>
          <Image src={photo} alt="" fill sizes="100vw" className={s.rowBg} />
          <span className={s.rowScrim} aria-hidden />
        </>
      )}

      <div className={s.rowHead}>
        <div className={s.rowTitleWrap}>
          <h2 className={s.rowTitle} id={`row-${row.id}`}>
            {row.title.toLowerCase().includes("hot") ? (
              <>
                <span className={s.yellowWord}>HOT</span> TODAY
              </>
            ) : (
              row.title
            )}
          </h2>
          {row.subtitle && <p className={s.rowSub}>{row.subtitle}</p>}

          <div className={s.rowCtaWrap}>
            <Link className={s.rowCta} href="/store">
              Go to Store <ArrowIcon width={15} height={15} />
            </Link>
          </div>

          {/*
            * The instruction, under the heading so it is read before the row
            * moves rather than discovered by accident.
            */}
          <p className={s.rowHint}>
            <span className={s.hintHover}>Hover to enlarge · hold to pause</span>
            <span className={s.hintHold}>Press and hold to pause and enlarge</span>
          </p>
        </div>

        <div className={s.rowHeadEnd}>
          {/* Real button, real state — not a decorative affordance. */}
          <button
            type="button"
            className={s.marqueeToggle}
            onClick={() => setOverride(!running)}
            aria-pressed={!running}
            aria-label={running ? "Pause the scrolling row" : "Play the scrolling row"}
          >
            {running ? "Pause" : "Play"}
            <span className={s.marqueeGlyph} aria-hidden>
              {running ? "❚❚" : "▶"}
            </span>
          </button>
        </div>
      </div>

      <div
        className={s.marquee}
        /* A data attribute rather than a second module class: the pause rule
           is a compound selector (.marquee[data-paused] .marqueeTrack), which
           is one rule instead of two names that have to stay in sync. */
        data-paused={running ? undefined : ""}
        data-run={override === true ? "" : undefined}
        data-hold={held ? "" : undefined}
        /*
         * No hover handler: hovering enlarges the card through CSS and leaves
         * the row running. Only a press stops it.
         *
         * pointercancel matters more than it looks — it is what fires when the
         * browser takes the gesture over for a scroll or a long-press menu, and
         * without it the row would stay frozen after the visitor had scrolled
         * away.
         */
        onPointerUp={() => setHeld(null)}
        onPointerCancel={() => setHeld(null)}
        role="group"
        aria-label={`${row.title} — ${entries.length} products${
          running ? ", scrolling. Use the pause button to stop it." : "."
        }`}
      >
        <div className={s.marqueeTrack}>
          {Array.from({ length: copies }).map((_, copy) => (
            <div
              className={s.marqueeSet}
              key={copy}
              /* Only the first copy is exposed to the accessibility tree; the
                 repeats are the same products again and would be read out
                 two or three times over. */
              aria-hidden={copy > 0 || undefined}
            >
              {entries.map(({ product }) => {
                const isMatchOrPcp =
                  product.spec.toLowerCase().includes("pcp") ||
                  product.spec.toLowerCase().includes("match");
                const statusTag = isMatchOrPcp
                  ? "COMING SOON!"
                  : product.type.includes("Case") || product.type.includes("Bag")
                  ? "IN STOCK · PROTECTIVE GEAR"
                  : "QUOTED ON ENQUIRY";

                return (
                  <article
                    className={`${s.card} ${sig.sigCard}`}
                    key={`${copy}-${product.id}`}
                    data-card
                    data-hold={held === `${copy}-${product.id}` ? "" : undefined}
                    onPointerDown={() => {
                      pressedAt.current = Date.now();
                      setHeld(`${copy}-${product.id}`);
                    }}
                    onPointerUp={() => setHeld(null)}
                    onPointerCancel={() => setHeld(null)}
                    onPointerLeave={() => setHeld(null)}
                    onClickCapture={(e) => {
                      if (pressedAt.current && Date.now() - pressedAt.current > HOLD_MS) {
                        e.preventDefault();
                        e.stopPropagation();
                      }
                    }}
                  >
                    {/* Product Image Cutout Area */}
                    <Link
                      href={`/store/${product.id}`}
                      className={sig.cardImageArea}
                      tabIndex={copy > 0 ? -1 : undefined}
                      aria-label={`Open ${product.name} in the store`}
                    >
                      <Image
                        src={product.image}
                        alt={`${product.brand} ${product.name}`}
                        width={600}
                        height={400}
                        sizes="(max-width: 600px) 100vw, 300px"
                        className={sig.cardImage}
                      />
                    </Link>

                    {/* Card Content Area */}
                    <div className={sig.cardContentArea}>
                      <div className={sig.cardEmblem}>
                        <SigEmblem className={sig.emblemSvg} />
                      </div>

                      <div className={sig.cardStatus}>{statusTag}</div>

                      <h3 className={sig.cardTitle}>
                        <Link
                          href={`/store/${product.id}`}
                          tabIndex={copy > 0 ? -1 : undefined}
                          style={{ color: "inherit", textDecoration: "none" }}
                        >
                          {product.name}
                        </Link>
                      </h3>

                      <p className={sig.cardSpec}>{product.spec}</p>
                    </div>

                    {/* Signature Bottom Action Bar */}
                    <Link
                      href={`/store/${product.id}`}
                      className={sig.cardBottomBar}
                      tabIndex={copy > 0 ? -1 : undefined}
                    >
                      <div className={sig.cardBottomIcon} title="Compare &amp; Specifications">
                        <svg className={sig.compareGlyph} viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            d="M3 7h14m0 0l-4-4m4 4l-4 4M21 17H7m0 0l4-4m-4 4l4 4"
                            strokeWidth="2"
                            strokeLinecap="square"
                            strokeLinejoin="miter"
                          />
                        </svg>
                      </div>

                      <div className={sig.cardBottomButton}>
                        <span>View Product</span>
                        <span className={sig.cardTriangleArrow} aria-hidden="true">
                          ▶
                        </span>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}