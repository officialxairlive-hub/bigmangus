import type { Metadata, Viewport } from "next";
import { Anton, Inter, JetBrains_Mono, Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";

/**
 * Inter — body and UI. Option C (Contemporary Precision) font pairing.
 *
 * Inter is the benchmark for screen legibility: designed specifically for
 * computer displays at every size from 10px captions to 24px sub-headings.
 * Tall x-height, open apertures and generous letter-spacing keeps reading
 * effortless. Serves both running body copy and every UI element (buttons,
 * labels, chips, product prices, nav items).
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-archivo-face",
  display: "swap",
});

/** The hero wordmark face. Anton is the same heavy condensed language the
 *  category art already uses, so the headline reads as part of the same art
 *  direction rather than a font picked off a shelf. Used only for the hero
 *  lock-up and one or two closing statements — never for running text. */
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-wordmark-face",
  display: "swap",
});

/**
 * Space Grotesk — display headings h1 & h2. Option C font pairing.
 *
 * Geometric sans with a distinctive quirky personality: slightly offset
 * terminals and deliberate optical corrections that make large headings feel
 * hand-crafted rather than system-generated. At display scale it commands
 * authority with a contemporary premium feel — closer to brands like Dyson,
 * Peak Design, or Nothing. Weight range (300–700) is wide enough to serve
 * both bold hero headlines and lighter section sub-titles.
 *
 * Still display-scale only: page titles, section heads and the hero. Card
 * titles, product names in grids, prices, every button and label stay on Inter.
 */
const heading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading-face",
  display: "swap",
});

/**
 * Syne — sub-headings h3 & h4, section kickers. Option C font pairing.
 *
 * Distinctive offset-axis design creates visual interest at mid-level
 * hierarchy: large enough to be a heading, quirky enough to feel editorial.
 * Bridges the gap between Space Grotesk's geometric confidence and Inter's
 * neutral warmth. Used for section kickers, article category labels and
 * h3/h4 hierarchy.
 */
const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne-face",
  display: "swap",
});

/** Micro-labels only — specification rows, product codes, serials, the admin
 *  tables. Used sparingly, never for running text. JetBrains Mono has harder
 *  edges that sit well beside Space Grotesk's geometric precision. */
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Big Man Guns — The Right Gear. No Guesswork.",
  description:
    "Shooting sports equipment, considered accessories and outdoor essentials. Product guidance, practical education and a real store in Sector 9C.",
  metadataBase: new URL("https://bigmangun.com"),
  openGraph: {
    title: "Big Man Guns — The Right Gear. No Guesswork.",
    description:
      "Shooting sports equipment, considered accessories and outdoor essentials. Product guidance, practical education and a real store in Sector 9C.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#101010",
  colorScheme: "light",
};

import AgeDisclaimer from "@/components/AgeDisclaimer";
import { LiveProductsProvider } from "@/components/LiveProductsProvider";
import MobileBottomNav from "@/components/MobileBottomNav";
import ScrollReset from "@/components/ScrollReset";
import StoreShortcut from "@/components/StoreShortcut";

/**
 * Runs before first paint and decides whether the cinematic cold open is
 * allowed at all.
 *
 * Two reasons to refuse it, both resolved before anything paints so there is
 * never a flash of the overlay:
 *
 *   1. prefers-reduced-motion — the intro must not appear at all.
 *   2. not the landing page — the cold open is a title sequence for the
 *      homepage. Meeting it again on the way to the store, or when returning
 *      from a product page, is a loading screen in front of content that is
 *      already there, and it is the store and the reading pages that suffer
 *      most from a few seconds of delay.
 *
 * ── Why the answer is stored on window as well as on <html> ──────────────
 * This used to write only `document.documentElement.dataset.intro`. That is
 * set imperatively, so React does not know the attribute exists — and when a
 * hydration mismatch forced React to regenerate the tree on the client, it
 * rebuilt <html>'s attributes from its own props and **dropped the flag**.
 *
 * The effect was nasty and only showed up on a phone. With the flag gone the
 * component could no longer see that the visitor had asked for reduced motion,
 * so it skipped that branch and scroll-locked the page behind an overlay the
 * stylesheet was hiding. The visitor got a frozen blank page instead of the
 * site. `window` is not managed by React, so the answer survives.
 */
const INTRO_FLAG = `(function(){try{var r=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;var home=location.pathname==="/";var off=(r||!home)?"off":"on";window.__bmgIntro=off;document.documentElement.dataset.intro=off;}catch(e){window.__bmgIntro="off";document.documentElement.dataset.intro="off";}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${mono.variable} ${anton.variable} ${heading.variable} ${syne.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: INTRO_FLAG }} />
        {/* Both are behaviour-only and render nothing. ScrollReset is in the
            root layout so every route inherits it, not just the pages that
            remember to ask. */}
        <LiveProductsProvider>
          <ScrollReset />
          <StoreShortcut />
          <AgeDisclaimer />
          {children}
          <MobileBottomNav />
        </LiveProductsProvider>
      </body>
    </html>
  );
}
