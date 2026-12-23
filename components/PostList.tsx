"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { usePosts } from "@/lib/blog-store";
import { formatDay } from "@/lib/dates";
import s from "@/styles/blog.module.css";

/**
 * Every published post, set as a contents list.
 *
 * Ruled entries rather than cards: a mono folio line, a condensed headline, the
 * deck and a Read link, with the photograph as a plate on the right. It is the
 * same grammar as the journal spread on the homepage — hairline, mono, condensed
 * — so the inside pages read as the same publication.
 *
 * Renders the built-in articles on the server (see the note on usePosts), so
 * the list is in the HTML before any JavaScript runs.
 */
const FALLBACK = "/photos/target-9ring.webp";

export default function PostList() {
  const posts = usePosts();

  if (posts.length === 0) return null;

  return (
    <div className={s.list}>
      {posts.map((p, i) => (
        <article
          className={`${s.item} ${i === 0 ? s.itemLead : ""}`}
          key={p.slug}
        >
          <Link
            className={s.itemLink}
            href={`/training/${p.slug}`}
            aria-label={`Read: ${p.title}`}
          >
            <div className={s.itemThumb}>
              <Image
                src={p.cover || FALLBACK}
                alt=""
                width={800}
                height={500}
                sizes={
                  i === 0
                    ? "(max-width: 860px) 100vw, 600px"
                    : "(max-width: 860px) 100vw, 400px"
                }
                className={s.itemImg}
              />
            </div>

            <div className={s.itemBody}>
              <div className={s.itemMeta}>
                {p.tags[0] && <span className={s.tagBadge}>{p.tags[0]}</span>}
                <time dateTime={p.date}>{formatDay(p.date)}</time>
                {p.attachments.length > 0 && (
                  <span className={s.docBadge}>
                    {p.attachments.length}{" "}
                    {p.attachments.length === 1 ? "Guide" : "Guides"}
                  </span>
                )}
              </div>

              <h3 className={s.itemTitle}>{p.title}</h3>
              <p className={s.itemDeck}>{p.excerpt}</p>

              <span className={s.itemRead}>
                Read Article <ArrowIcon width={13} height={13} />
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
