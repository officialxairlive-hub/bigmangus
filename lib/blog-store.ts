"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { DEFAULT_POSTS, type Post } from "./blog";
import { supabaseConfigured } from "./supabase";
import { fetchAllPostsAdmin, fetchPublicPosts } from "./supabase-data";

/**
 * Where the admin's journal posts live.
 *
 * Same arrangement as lib/home-store.ts and lib/leads.ts, for the same reason:
 * there is no backend wired. `.env.local` holds a Vercel OIDC token and
 * `lib/supabase.ts` falls back to a placeholder anon key, so posts written in
 * /admin/blog are stored in the browser and are visible to that browser only.
 *
 * The built-in posts are kept separately from the written ones rather than
 * merged into one list that gets overwritten wholesale. An admin who edits
 * nothing should still see the three shipped articles; an admin who hides one
 * should be able to get it back. So localStorage holds only *changes*:
 *
 *   bmg:blog:created   posts written in the admin
 *   bmg:blog:hidden    slugs of built-in posts hidden from the site
 *   bmg:blog:edited    built-in slugs replaced by an edited version
 */

const CREATED = "bmg:blog:created";
const HIDDEN = "bmg:blog:hidden";
const EDITED = "bmg:blog:edited";
const EVENT = "bmg:blog-change";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return (parsed ?? fallback) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Over quota, or a private-mode refusal. A failed save must not take the
       admin page down with it — the caller reports the failure instead. */
    throw new Error("Could not save — browser storage is full.");
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Every post the site should show, built-ins included, newest first. */
export function readPosts(includeUnpublished = false): Post[] {
  const created = read<Post[]>(CREATED, []);
  const hidden = new Set(read<string[]>(HIDDEN, []));
  const edited = read<Record<string, Post>>(EDITED, {});

  const built = DEFAULT_POSTS.filter((p) => !hidden.has(p.slug)).map(
    (p) => edited[p.slug] ?? p,
  );

  const all = [...created, ...built];
  const seen = new Set<string>();
  const deduped = all.filter((p) => {
    if (seen.has(p.slug)) return false;
    seen.add(p.slug);
    return true;
  });

  return deduped
    .filter((p) => includeUnpublished || p.published)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function isBuiltIn(slug: string): boolean {
  return DEFAULT_POSTS.some((p) => p.slug === slug);
}

/** Create, or update a post that already exists under this slug. */
export function savePost(post: Post): void {
  if (isBuiltIn(post.slug) && !read<Post[]>(CREATED, []).some((p) => p.slug === post.slug)) {
    // Editing a shipped article: store the edit, not a duplicate.
    const edited = read<Record<string, Post>>(EDITED, {});
    edited[post.slug] = post;
    write(EDITED, edited);
    return;
  }

  const created = read<Post[]>(CREATED, []);
  const i = created.findIndex((p) => p.slug === post.slug);
  if (i === -1) created.unshift(post);
  else created[i] = post;
  write(CREATED, created);
}

export function deletePost(slug: string): void {
  const created = read<Post[]>(CREATED, []);
  const next = created.filter((p) => p.slug !== slug);
  if (next.length !== created.length) {
    write(CREATED, next);
    return;
  }

  // A built-in: hide it rather than pretend to delete something we cannot.
  const hidden = new Set(read<string[]>(HIDDEN, []));
  hidden.add(slug);
  write(HIDDEN, [...hidden]);

  const edited = read<Record<string, Post>>(EDITED, {});
  delete edited[slug];
  write(EDITED, edited);
}

/** Bring a hidden built-in back. */
export function restorePost(slug: string): void {
  const hidden = new Set(read<string[]>(HIDDEN, []));
  hidden.delete(slug);
  write(HIDDEN, [...hidden]);
}

export function restoreBuiltIns(): void {
  write(HIDDEN, []);
  write(EDITED, {});
}

export function isHiddenBuiltIn(slug: string): boolean {
  return read<string[]>(HIDDEN, []).includes(slug);
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64);
}

function subscribe(cb: () => void): () => void {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** The published set, in the same order readPosts() produces. */
function serverSnapshot(includeUnpublished: boolean): string {
  return JSON.stringify(
    DEFAULT_POSTS.filter((p) => includeUnpublished || p.published).sort((a, b) =>
      a.date < b.date ? 1 : -1,
    ),
  );
}

/**
 * The posts to render, with the built-ins present on the server.
 *
 * useSyncExternalStore rather than useState + useEffect, and the snapshot is
 * the serialised list rather than the array itself:
 *
 *   · getServerSnapshot renders the shipped articles into the HTML, so the
 *     page is never empty without JavaScript and search engines see them.
 *   · Returns are compared by value, so a fresh array on every read does not
 *     cause an infinite re-render.
 *   · Hydration uses the server snapshot and then swaps, so the markup the
 *     client produces first matches what the server sent.
 */
export function usePosts(includeUnpublished = false): Post[] {
  const localSnapshot = useSyncExternalStore(
    subscribe,
    () => JSON.stringify(readPosts(includeUnpublished)),
    () => serverSnapshot(includeUnpublished),
  );
  const localPosts = useMemo(() => JSON.parse(localSnapshot) as Post[], [localSnapshot]);
  const [livePosts, setLivePosts] = useState<Post[] | null>(null);

  useEffect(() => {
    if (!supabaseConfigured) return;
    let active = true;

    const load = async () => {
      try {
        const rows = includeUnpublished
          ? await fetchAllPostsAdmin()
          : await fetchPublicPosts();
        if (active && rows) {
          setLivePosts(rows);
        }
      } catch {
        // Keep static/local fallback silently if offline or unauthorized
      }
    };

    void load();
    const onVisible = () => {
      if (document.visibilityState === "visible") void load();
    };
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      active = false;
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [includeUnpublished]);

  return supabaseConfigured && livePosts !== null ? livePosts : localPosts;
}

export function usePostsReady(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}