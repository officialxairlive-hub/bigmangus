/**
 * Ambient declarations for flags the site sets imperatively, outside React.
 *
 * These exist because React manages the attributes and elements it renders,
 * and will drop anything it does not know about when it re-renders a tree it
 * had to regenerate. A value hung off `window` survives that, so the
 * before-paint decisions live there.
 */

export {};

declare global {
  interface Window {
    /**
     * "off" when the cinematic cold open must not run — either the visitor
     * asked for reduced motion, or this is not the landing page.
     *
     * Written by the inline script in app/layout.tsx before first paint.
     * Read by CinematicIntro, which falls back to asking matchMedia directly
     * if this is missing.
     */
    __bmgIntro?: "on" | "off";

    /**
     * Whether the visitor has confirmed they are 18 or over.
     *
     * The age gate and the cold open are one overlay on the landing page, so
     * both need the answer: the intro renders the disclaimer when this is
     * false, and AgeDisclaimer stands down when the intro is going to ask.
     * Shared through `window` for the same reason as `__bmgIntro` — React
     * manages neither, so no re-render can drop it.
     */
    __bmgVerified?: boolean;
  }
}
