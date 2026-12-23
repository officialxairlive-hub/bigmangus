"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ComponentType,
  type SVGProps,
} from "react";
import s from "@/styles/hero.module.css";
import Image from "next/image";
import { ArrowIcon } from "./icons";

export type Product = {
  key: string;
  label: string;
  short: string;
  href: string;
  blurb: string;
  image?: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

/* ----- wheel geometry, all in one 0–100 coordinate space ----- */
const CX = 50;
const CY = 50;
const R_OUT = 47; // outer edge of the ring
const R_IN = 26;  // the hub the cartridge sits in
const R_MID = 36.5; // where the labels ride (no icon needed — image fills wedge)

const polar = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const;
};

const f = (n: number) => n.toFixed(3);

/** One annulus sector — a wedge with a hole in the middle. */
function wedgePath(i: number, n: number) {
  const step = 360 / n;
  const a1 = -90 + i * step - step / 2;
  const a2 = a1 + step;
  const [x1, y1] = polar(R_IN, a1);
  const [x2, y2] = polar(R_OUT, a1);
  const [x3, y3] = polar(R_OUT, a2);
  const [x4, y4] = polar(R_IN, a2);
  return `M ${f(x1)} ${f(y1)} L ${f(x2)} ${f(y2)} A ${R_OUT} ${R_OUT} 0 0 1 ${f(x3)} ${f(y3)} L ${f(x4)} ${f(y4)} A ${R_IN} ${R_IN} 0 0 0 ${f(x1)} ${f(y1)} Z`;
}

/** Just the outer edge of one wedge — the selected highlight arc. */
function arcPath(i: number, n: number) {
  const step = 360 / n;
  const a1 = -90 + i * step - step / 2 + 2;
  const a2 = a1 + step - 4;
  const [x1, y1] = polar(R_OUT + 0.9, a1);
  const [x2, y2] = polar(R_OUT + 0.9, a2);
  return `M ${f(x1)} ${f(y1)} A ${R_OUT + 0.9} ${R_OUT + 0.9} 0 0 1 ${f(x2)} ${f(y2)}`;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The wheel is fixed — it never rotates. Hovering, focusing, clicking,
 * arrow-keying or scrolling all move one persistent highlight, and the last
 * hovered wedge keeps it until another is chosen.
 */
export default function ProductWheel({ products }: { products: Product[] }) {
  const n = products.length;
  const step = 360 / n;

  const [active, setActive] = useState(0);
  const item = products[active] || products[0];

  const rootRef = useRef<HTMLDivElement>(null);
  const segRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  /* anchor positions, pre-resolved to percentages so CSS stays trivial */
  const segments = useMemo(
    () =>
      products.map((_, i) => {
        const a = ((-90 + i * step) * Math.PI) / 180;
        return {
          x: (CX + R_MID * Math.cos(a)).toFixed(4) + "%",
          y: (CY + R_MID * Math.sin(a)).toFixed(4) + "%",
        };
      }),
    [products, step],
  );

  const move = useCallback(
    (dir: number, focus = false) => {
      setActive((a) => {
        const next = (a + dir + n) % n;
        if (focus) {
          requestAnimationFrame(() =>
            segRefs.current[next]?.focus({ preventScroll: true }),
          );
        }
        return next;
      });
    },
    [n],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      move(1, true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      move(-1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
      requestAnimationFrame(() =>
        segRefs.current[0]?.focus({ preventScroll: true }),
      );
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(n - 1);
      requestAnimationFrame(() =>
        segRefs.current[n - 1]?.focus({ preventScroll: true }),
      );
    }
  };

  /* a real listener, because preventDefault needs a non-passive wheel handler */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let lock = false;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 2) return;
      e.preventDefault();
      if (lock) return;
      lock = true;
      move(e.deltaY > 0 ? 1 : -1);
      window.setTimeout(() => (lock = false), 220);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [move]);

  return (
    <div className={s.wheel} ref={rootRef}>
      <div className={s.rotor}>
        <svg className={s.wheelSvg} viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            {products.map((p, i) => {
              const d = wedgePath(i, n);
              return (
                <clipPath key={`clip-${p.key}`} id={`clip-${p.key}`}>
                  <path d={d} />
                </clipPath>
              );
            })}
          </defs>

          {/* Base wedge fills (dark background) */}
          {products.map((p, i) => (
            <path
              key={`base-${p.key}`}
              d={wedgePath(i, n)}
              className={i === active ? s.wedgeOn : i % 2 ? s.wedgeAlt : s.wedge}
            />
          ))}

          {/* Image fills clipped to wedge shape */}
          {products.map((p, i) => {
            if (!p.image) return null;
            // Centre of the wedge in viewBox coords — image is placed as a square around CX,CY
            return (
              <image
                key={`img-${p.key}`}
                href={p.image}
                x="3"
                y="3"
                width="94"
                height="94"
                preserveAspectRatio="xMidYMid slice"
                clipPath={`url(#clip-${p.key})`}
                className={i === active ? s.wedgeImgOn : s.wedgeImg}
              />
            );
          })}

          <path className={s.activeArc} d={arcPath(active, n)} />
          <circle className={s.rim} cx={CX} cy={CY} r={R_OUT} />
          <circle className={s.hubRing} cx={CX} cy={CY} r={R_IN} />
        </svg>

        {/* Floating labels over the ring — no icon, just text */}
        <div className={s.segLayer}>
          {products.map((p, i) => (
            <a
              key={p.key}
              href={p.href}
              className={`${s.seg} ${i === active ? s.segOn : ""}`}
              style={
                {
                  "--x": segments[i].x,
                  "--y": segments[i].y,
                } as CSSProperties
              }
              aria-label={`${p.label} — ${p.blurb}`}
              aria-current={i === active ? "true" : undefined}
              ref={(el) => {
                segRefs.current[i] = el;
              }}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={(e) => {
                e.preventDefault();
                setActive(i);
              }}
              onKeyDown={onKeyDown}
            >
              <span className={s.segLabel}>{p.short}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Center of wheel - interactive hub readout with realistic artwork & CTA */}
      <div className={s.hub} aria-live="polite">
        <div className={s.hubInner}>
          <div className={s.hubMediaBox}>
            {item.image ? (
              <div className={s.hubImgWrap}>
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="120px"
                  className={s.hubImg}
                  priority
                />
              </div>
            ) : (
              <div className={s.hubIconBox}>
                <item.Icon className={s.hubCenterIcon} />
              </div>
            )}
          </div>
          <span className={s.hubCount}>
            {pad(active + 1)} <i>/</i> {pad(n)}
          </span>
          <h3 className={s.hubName}>{item.label}</h3>
          <p className={s.hubBlurb}>{item.blurb}</p>
          <a href={item.href || "/store"} className={s.hubCta}>
            <span>EXPLORE {item.short.toUpperCase()}</span>
            <ArrowIcon className={s.hubCtaArrow} />
          </a>
        </div>
      </div>
    </div>
  );
}