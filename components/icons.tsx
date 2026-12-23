import type { SVGProps } from "react";

/**
 * SIG-SA-tyle line art: stroked, no fill, square joins, single weight.
 * Everything inherits `currentColor` so tiles can flip to black on the
 * yellow active state.
 */

type IconProps = SVGProps<SVGSVGElement>;

const base: IconProps = {
  viewBox: "0 0 64 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
  "aria-hidden": true,
  focusable: false,
};

export function HolsterIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* Tactical Kydex Holster with combat pistol seated */}
      {/* Slide & Beavertail */}
      <path d="M18 10h18l4 5h8v4h-6l-2 3" strokeWidth="1.7" />
      <path d="M22 13h10" strokeWidth="1.2" />
      {/* Textured Combat Grip */}
      <path d="M38 15l7 14h-9l-5-10" strokeWidth="1.7" />
      <path d="M35 19l4 7M37 17l4 7" strokeWidth="1" />
      {/* Molded Kydex Holster Shell */}
      <path d="M15 17h18l3 8q2 15-6 17h-8q-10-2-11-13l-1-12h5z" strokeWidth="1.8" />
      {/* Retention Screws */}
      <circle cx="21" cy="35" r="1.8" strokeWidth="1.4" />
      <circle cx="21" cy="40" r="1.8" strokeWidth="1.4" />
      {/* Heavy Duty Belt Clip */}
      <path d="M27 22v14h4" strokeWidth="1.7" />
    </svg>
  );
}

export function AmmoIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* Precision Snap Caps / Centerfire Dummy Rounds */}
      {/* Round 1 (Left) */}
      <path d="M12 21l3-7 3 7v18h-6z" strokeWidth="1.7" />
      <line x1="12" y1="21" x2="18" y2="21" strokeWidth="1.2" />
      <line x1="11" y1="39" x2="19" y2="39" strokeWidth="2.2" />
      {/* Round 2 (Center - Heavy Magnum) */}
      <path d="M28 17l4-10 4 10v22h-8z" strokeWidth="1.8" />
      <line x1="28" y1="17" x2="36" y2="17" strokeWidth="1.4" />
      <path d="M30 25h4M30 31h4" strokeWidth="1" strokeDasharray="1 1" />
      <line x1="27" y1="39" x2="37" y2="39" strokeWidth="2.4" />
      {/* Round 3 (Right) */}
      <path d="M46 21l3-7 3 7v18h-6z" strokeWidth="1.7" />
      <line x1="46" y1="21" x2="52" y2="21" strokeWidth="1.2" />
      <line x1="45" y1="39" x2="53" y2="39" strokeWidth="2.2" />
      {/* Base Primer Cushion Detail */}
      <circle cx="32" cy="7" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function BeltIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* Heavy-Duty 1.75" Tactical Cobra Riggers Gun Belt */}
      {/* Dual-layer Webbing Strap */}
      <path d="M8 24c0-7 11-12 24-12s24 5 24 12v4c0 7-11 12-24 12s-24-5-24-12z" strokeWidth="1.8" />
      <path d="M8 27c0 6 11 10 24 10s24-4 24-10" strokeWidth="1.3" />
      {/* Tactical Quick-Release Buckle Frame */}
      <rect x="22" y="17" width="20" height="15" rx="1.5" strokeWidth="1.9" />
      {/* Inner Locking Tongue & Release Ears */}
      <path d="M26 21h12v7H26z" strokeWidth="1.3" />
      <path d="M20 22h2M42 22h2M20 27h2M42 27h2" strokeWidth="2.2" />
      {/* D-Ring Attachment Point */}
      <path d="M30 13h4v4h-4z" strokeWidth="1.4" />
    </svg>
  );
}

export function AirgunIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* Precision Tactical Air Rifle with Suppressor & Picatinny Rail */}
      {/* Suppressor / Barrel */}
      <rect x="4" y="21" width="10" height="5" rx="0.5" strokeWidth="1.6" />
      <line x1="14" y1="23.5" x2="26" y2="23.5" strokeWidth="2" />
      {/* Handguard & Air Reservoir Tube */}
      <rect x="26" y="20" width="18" height="7" strokeWidth="1.6" />
      <line x1="28" y1="23.5" x2="42" y2="23.5" strokeWidth="1.2" />
      {/* Receiver & Top Optic Rail */}
      <path d="M44 19h10v9H44z" strokeWidth="1.6" />
      <line x1="38" y1="18" x2="55" y2="18" strokeWidth="2" />
      {/* Tactical Ergonomic Grip & Stock */}
      <path d="M48 28l3 11h-7l-2-6" strokeWidth="1.7" />
      <path d="M54 23h7v13l-7-3" strokeWidth="1.8" />
      {/* Match Trigger Guard */}
      <path d="M42 27q4 5 7 1" strokeWidth="1.4" />
      <line x1="45" y1="27" x2="44" y2="30" strokeWidth="1.8" />
    </svg>
  );
}

export function Co2Icon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* Tactical CO2 Combat Pistol with High-Pressure Power Cartridge */}
      {/* Slide with Aggressive Serrations */}
      <path d="M8 15h28v9h-3l-2 3h-9l-2-3H8z" strokeWidth="1.7" />
      <path d="M12 18v3M15 18v3M18 18v3M28 18v3M31 18v3" strokeWidth="1.2" />
      {/* Heavy Textured Frame & Trigger Guard */}
      <path d="M20 27l4 13h-8l-3-10" strokeWidth="1.8" />
      <path d="M15 27q4 5 6 0" strokeWidth="1.4" />
      <line x1="17.5" y1="27" x2="17" y2="30" strokeWidth="1.8" />
      {/* 12g Steel CO2 Cylinder */}
      <path d="M44 13h5l2 4v20l-2 3h-5l-2-3V17z" strokeWidth="1.8" />
      <path d="M45.5 9h2v4h-2z" strokeWidth="1.4" />
      <line x1="43" y1="23" x2="49" y2="23" strokeWidth="1.2" />
    </svg>
  );
}

export function CleaningIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* Tactical Field Weapons Maintenance & Cleaning System */}
      {/* Heavy Brass Cleaning Rod with T-Handle */}
      <line x1="8" y1="40" x2="38" y2="10" strokeWidth="2.2" />
      <path d="M5 43l5-5" strokeWidth="3" />
      {/* Bronze Bore Brush Tip */}
      <path d="M35 13l4-4 3 3-4 4z" strokeWidth="1.4" />
      <path d="M34 16l3-3M37 13l3-3M40 10l3-3" strokeWidth="1.6" />
      {/* CLP Tactical Lubricant Bottle */}
      <rect x="42" y="23" width="14" height="20" rx="1.5" strokeWidth="1.8" />
      <path d="M46 19h6v4h-6z" strokeWidth="1.4" />
      <line x1="49" y1="16" x2="49" y2="19" strokeWidth="2" />
      <line x1="45" y1="31" x2="53" y2="31" strokeWidth="1.3" />
    </svg>
  );
}

export function SpeedLoaderIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* Billet CNC Aluminum Revolver Speedloader */}
      {/* Knurled Tactical Release Knob */}
      <rect x="27" y="6" width="10" height="7" rx="1" strokeWidth="1.7" />
      <line x1="30" y1="6" x2="30" y2="13" strokeWidth="1" />
      <line x1="34" y1="6" x2="34" y2="13" strokeWidth="1" />
      {/* Cylinder Fluted Body */}
      <circle cx="32" cy="28" r="16" strokeWidth="1.9" />
      <circle cx="32" cy="28" r="4.5" strokeWidth="1.4" />
      {/* 6 Magnum Chambers */}
      <circle cx="32" cy="18" r="3.2" strokeWidth="1.5" />
      <circle cx="41" cy="23" r="3.2" strokeWidth="1.5" />
      <circle cx="41" cy="33" r="3.2" strokeWidth="1.5" />
      <circle cx="32" cy="38" r="3.2" strokeWidth="1.5" />
      <circle cx="23" cy="33" r="3.2" strokeWidth="1.5" />
      <circle cx="23" cy="23" r="3.2" strokeWidth="1.5" />
    </svg>
  );
}

export function ApparelIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* Tactical Operator Range Wear / Combat Athletic Shirt */}
      {/* Torso & Collar */}
      <path d="M22 8l-12 8 5 9 6-3v21h22V22l6 3 5-9-12-8z" strokeWidth="1.8" />
      <path d="M22 8q10 7 20 0" strokeWidth="1.5" />
      {/* Velcro Morale Patch Panels on Sleeves */}
      <rect x="12" y="18" width="4" height="6" strokeWidth="1.2" />
      <rect x="48" y="18" width="4" height="6" strokeWidth="1.2" />
      {/* Athletic Seam Contours */}
      <path d="M26 24v17M38 24v17" strokeWidth="1.2" strokeDasharray="3 2" />
    </svg>
  );
}

export function TargetIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* Professional Tactical Combat Marksmanship Range Reticle */}
      <circle cx="32" cy="24" r="18" strokeWidth="1.8" />
      <circle cx="32" cy="24" r="11" strokeWidth="1.2" />
      <circle cx="32" cy="24" r="4" strokeWidth="1.6" />
      {/* Crosshair Spikes with Mil-Dot Marks */}
      <line x1="32" y1="2" x2="32" y2="46" strokeWidth="1.8" />
      <line x1="10" y1="24" x2="54" y2="24" strokeWidth="1.8" />
      {/* Range Stadia Ticks */}
      <circle cx="32" cy="17" r="0.8" fill="currentColor" />
      <circle cx="32" cy="31" r="0.8" fill="currentColor" />
      <circle cx="25" cy="24" r="0.8" fill="currentColor" />
      <circle cx="39" cy="24" r="0.8" fill="currentColor" />
      {/* Center Precision Target Point */}
      <circle cx="32" cy="24" r="1.4" fill="currentColor" />
    </svg>
  );
}


export function ArrowIcon({ width = 14, height = 14, ...p }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      /* Defaults, because a bare <ArrowIcon /> rendered at the browser's
         default replaced-element size — 150px tall — which silently blew a
         54px button out to 91px. */
      width={width}
      height={height}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      {...p}
    >
      <path d="M2.5 6h7M6.5 3l3 3-3 3" />
    </svg>
  );
}

export function SearchIcon(p: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      aria-hidden
      focusable={false}
      {...p}
    >
      <circle cx="8.5" cy="8.5" r="5.5" />
      <path d="M12.6 12.6L17 17" />
    </svg>
  );
}

export function PinIcon(p: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      {...p}
    >
      <path d="M10 18s6-5.2 6-9.6A6 6 0 0 0 4 8.4C4 12.8 10 18 10 18z" />
      <circle cx="10" cy="8.3" r="2.2" />
    </svg>
  );
}

export function ProfileIcon(p: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      {...p}
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function CartIcon(p: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      {...p}
    >
      <circle cx="9" cy="21" r="1.2" fill="currentColor" />
      <circle cx="20" cy="21" r="1.2" fill="currentColor" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

export function LocationPinIcon(p: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      {...p}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function PhoneIcon(p: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      {...p}
    >
      <path d="M5.6 3.2h2.2l1.1 2.8-1.5 1.1a9 9 0 0 0 4.8 4.8l1.1-1.5 2.8 1.1v2.2a2.5 2.5 0 0 1-2.7 2.5C8.3 15.7 4.3 11.7 3.9 6.7A2.5 2.5 0 0 1 5.6 3.2z" />
    </svg>
  );
}

export function PistolIcon(p: IconProps) {
  return (
    <svg {...base} viewBox="0 0 64 48" {...p}>
      {/* barrel */}
      <line x1="6" y1="20" x2="46" y2="20" />
      <line x1="6" y1="24" x2="46" y2="24" />
      {/* slide */}
      <rect x="26" y="16" width="20" height="12" />
      {/* grip */}
      <path d="M26 28 L22 44 L32 44 L34 28Z" />
      {/* trigger guard */}
      <path d="M22 28 Q18 36 22 40 L28 40" />
      {/* trigger */}
      <line x1="27" y1="30" x2="25" y2="38" />
      {/* muzzle */}
      <line x1="4" y1="18" x2="4" y2="26" />
    </svg>
  );
}

export function ScopeIcon(p: IconProps) {
  return (
    <svg {...base} viewBox="0 0 64 48" {...p}>
      {/* tube */}
      <rect x="8" y="20" width="48" height="8" />
      {/* objective bell */}
      <path d="M8 20 L2 16 L2 32 L8 28Z" />
      {/* eyepiece */}
      <path d="M56 20 L62 18 L62 30 L56 28Z" />
      {/* turrets */}
      <rect x="28" y="14" width="6" height="6" />
      <rect x="28" y="28" width="6" height="6" />
      {/* crosshair circles */}
      <circle cx="20" cy="24" r="5" />
      <line x1="20" y1="17" x2="20" y2="31" />
      <line x1="13" y1="24" x2="27" y2="24" />
    </svg>
  );
}

export function RifleIcon(p: IconProps) {
  return (
    <svg {...base} viewBox="0 0 64 48" {...p}>
      {/* barrel */}
      <line x1="2" y1="22" x2="54" y2="22" />
      <line x1="2" y1="25" x2="54" y2="25" />
      {/* stock */}
      <path d="M54 18 L62 18 L62 30 L54 30Z" />
      {/* receiver */}
      <rect x="34" y="18" width="20" height="12" />
      {/* grip */}
      <path d="M40 30 L37 42 L46 42 L46 30Z" />
      {/* trigger guard */}
      <path d="M36 30 Q32 38 36 42 L40 42" />
      {/* forend */}
      <rect x="12" y="22" width="22" height="6" />
      {/* muzzle brake */}
      <line x1="2" y1="20" x2="2" y2="27" />
    </svg>
  );
}

export function ShirtIcon(p: IconProps) {
  return (
    <svg {...base} viewBox="0 0 64 48" {...p}>
      {/* shirt outline */}
      <path d="M20 6 L8 14 L14 20 L14 42 L50 42 L50 20 L56 14 L44 6" />
      {/* collar */}
      <path d="M20 6 Q28 14 32 12 Q36 14 44 6" />
      {/* sleeves */}
      <line x1="8" y1="14" x2="14" y2="20" />
      <line x1="56" y1="14" x2="50" y2="20" />
    </svg>
  );
}

export function GearIcon(p: IconProps) {
  return (
    <svg {...base} viewBox="0 0 64 48" {...p}>
      {/* holster body */}
      <path d="M22 8 L42 8 L44 36 Q32 42 20 36 Z" />
      {/* retention strap */}
      <path d="M20 16 Q32 20 44 16" />
      {/* belt loop */}
      <rect x="26" y="4" width="12" height="6" />
      {/* snap */}
      <circle cx="32" cy="14" r="2" />
    </svg>
  );
}
/* ---------- nav + category strip additions ---------- */

export function CaseIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* moulded hard case with a carry handle */}
      <rect x="6" y="16" width="52" height="24" rx="2" strokeWidth="1.7" />
      <path d="M26 16v-4h12v4" strokeWidth="1.7" />
      <path d="M6 26h52" strokeWidth="1.1" />
      <path d="M37 23h6v6h-6z" strokeWidth="1.3" />
    </svg>
  );
}

export function KnifeIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* open folder: blade + handle */}
      <path d="M8 29 44 11l6 5-36 18z" strokeWidth="1.7" />
      <path d="M40 15l8 4" strokeWidth="1.1" />
      <path d="M30 32l16-8 6 4-16 8z" strokeWidth="1.7" />
    </svg>
  );
}

export function CollectibleIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* crossed pieces */}
      <path d="M10 36 54 12" strokeWidth="1.7" />
      <path d="M10 12l44 24" strokeWidth="1.7" />
      <path d="M16 31l6 6M48 17l-6-6M16 17l6-6M48 31l-6 6" strokeWidth="1.2" />
    </svg>
  );
}

export function FishIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/* hook */}
      <path d="M27 8v26a9 9 0 0 0 18 0" strokeWidth="1.8" />
      <path d="M22 8h11" strokeWidth="1.7" />
      <path d="M45 30l4 4-4 4" strokeWidth="1.6" />
    </svg>
  );
}

export function TentIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M32 8 6 40h52z" strokeWidth="1.8" />
      <path d="M32 8v32" strokeWidth="1.1" />
      <path d="M32 40l9-13" strokeWidth="1.4" />
    </svg>
  );
}

export function TagIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M8 24 24 8h16v16L24 40z" strokeWidth="1.7" />
      <circle cx="33" cy="16" r="2.7" strokeWidth="1.5" />
    </svg>
  );
}

export function MailIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <rect x="6" y="12" width="52" height="26" rx="2" strokeWidth="1.7" />
      <path d="m7 14 25 16 25-16" strokeWidth="1.6" />
    </svg>
  );
}

export function BellIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      {/*
       * No per-path strokeWidth here, on purpose.
       *
       * Each of these used to carry its own width (1.8 / 1.7 / 1.6 / 1.5). A
       * presentation attribute on the element beats a stroke-width *inherited*
       * from the parent, so the `.iconGlyphBell { stroke-width }` rule in the
       * header never reached them — the icon was drawing at 1.8 units in a 64
       * unit viewBox rendered at 23px, which is a 0.65px hairline.
       *
       * Leaving the paths bare lets them inherit, so the stroke is set in one
       * place and that one place works.
       */}
      <path d="M19 34V23a13 13 0 0 1 26 0v11z" />
      <path d="M14 34h36" />
      <path d="M28 38a4 4 0 0 0 8 0" />
      <path d="M32 7v4" />
    </svg>
  );
}

/** WhatsApp mark — the one filled glyph in the set, because it is a logo. */
export function WhatsAppIcon(p: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      focusable="false"
      {...p}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

/** A small phone-in-a-circle, used on enquiry rows. */
export function CallIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M18 12c0 3.3-2.7 6-6 6" strokeWidth="1.8" />
      <path d="M14 4.5A7.5 7.5 0 0 1 21.5 12" strokeWidth="1.8" />
      <path d="M3 6.5 5.5 4l3 3-2 2.5a11 11 0 0 0 5 5L14 12.5l3 3-2.5 2.5c-6 .5-12-5.5-11.5-11.5Z" strokeWidth="1.7" />
    </svg>
  );
}

/** A plain X, for clearing a filter or a search field. */
export function CloseIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M18 18 46 30M46 18 18 30" strokeWidth="2.4" />
    </svg>
  );
}
