"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_HOME_CONTENT,
  type HomeContent,
} from "./home-content";

/**
 * Where the admin's homepage edits live.
 *
 * ⚠️ This is browser-local (localStorage), not a server database. The project
 * has no backend wired — `.env.local` holds only a Vercel OIDC token, and
 * `lib/supabase.ts` falls back to a placeholder anon key — so there is nowhere
 * to persist to yet. That means: edits made in /admin/homepage take effect
 * immediately on the homepage **in that browser**, and are visible to nobody
 * else and to nobody after a different device signs in.
 *
 * The shape here is deliberately the shape a real table would store, so
 * swapping in Supabase later is confined to this one file plus a route handler.
 */

/* v4: the hero became a sequence of films rather than one, so the hero holds
   `videos` instead of `video`. Anything stored under v3 describes a hero with
   a single file and cannot be migrated into a list without guessing, so v3 is
   ignored and the current default is used. */
const KEY = "bmg:home-content:v5";
const LEGACY_KEY = "bmg:home-content:v4";
const EVENT = "bmg:home-content-change";

export function readHomeContent(): HomeContent {
  if (typeof window === "undefined") return DEFAULT_HOME_CONTENT;
  try {
    const raw =
      window.localStorage.getItem(KEY) ?? window.localStorage.getItem(LEGACY_KEY);
    if (!raw) return DEFAULT_HOME_CONTENT;
    const parsed = JSON.parse(raw) as Partial<HomeContent>;
    if (!parsed?.hero || !Array.isArray(parsed.hero.videos) || !Array.isArray(parsed.rows)) {
      return DEFAULT_HOME_CONTENT;
    }

    const storedRows = parsed.rows;
    const rows = DEFAULT_HOME_CONTENT.rows
      .map((d) => {
        const stored = storedRows.find((r) => r?.id === d.id);
        return stored ? { ...d, ...stored } : d;
      })
      .concat(
        storedRows.filter(
          (r) =>
            r?.id && !DEFAULT_HOME_CONTENT.rows.some((d) => d.id === r.id),
        ),
      );

    return {
      hero: {
        ...DEFAULT_HOME_CONTENT.hero,
        ...parsed.hero,
        secondary:
          parsed.hero.secondary?.href === "/training"
            ? { ...parsed.hero.secondary, href: "/training#specialized-training" }
            : parsed.hero.secondary ?? DEFAULT_HOME_CONTENT.hero.secondary,
      },
      rows,
      tilesSection: {
        ...DEFAULT_HOME_CONTENT.tilesSection,
        ...parsed.tilesSection,
        tiles:
          Array.isArray(parsed.tilesSection?.tiles) &&
          parsed.tilesSection.tiles.length &&
          !parsed.tilesSection.tiles.some((t) =>
            String(t?.img || "").startsWith("/photos/ref/"),
          )
            ? parsed.tilesSection.tiles
            : DEFAULT_HOME_CONTENT.tilesSection.tiles,
      },
      journalSection: {
        ...DEFAULT_HOME_CONTENT.journalSection,
        ...parsed.journalSection,
      },
      socialReels: {
        ...DEFAULT_HOME_CONTENT.socialReels,
        ...parsed.socialReels,
        reels:
          Array.isArray(parsed.socialReels?.reels) &&
          parsed.socialReels.reels.length &&
          !parsed.socialReels.reels.some((r) =>
            String(r?.video || "").startsWith("/media/hero-seq-"),
          )
            ? parsed.socialReels.reels
            : DEFAULT_HOME_CONTENT.socialReels.reels,
      },
      closing: {
        ...DEFAULT_HOME_CONTENT.closing,
        ...parsed.closing,
        videos:
          Array.isArray(parsed.closing?.videos) && parsed.closing.videos.length
            ? parsed.closing.videos
            : DEFAULT_HOME_CONTENT.closing.videos,
      },
      brand: {
        ...DEFAULT_HOME_CONTENT.brand,
        ...parsed.brand,
      },
    };
  } catch {
    return DEFAULT_HOME_CONTENT;
  }
}

export function writeHomeContent(content: HomeContent): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(content));
  window.dispatchEvent(new Event(EVENT));
}

export function resetHomeContent(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.localStorage.removeItem(LEGACY_KEY);
  window.dispatchEvent(new Event(EVENT));
}

export function isEdited(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(KEY) !== null;
}

function subscribe(cb: () => void): () => void {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/**
 * The live content. Renders the defaults on the server and on first paint,
 * then swaps in any local edits after mount — so SSR and hydration always
 * agree, and the page is never blank without JS.
 */
export function useHomeContent(): HomeContent {
  const [content, setContent] = useState<HomeContent>(DEFAULT_HOME_CONTENT);

  useEffect(() => {
    setContent(readHomeContent());
    return subscribe(() => setContent(readHomeContent()));
  }, []);

  return content;
}
