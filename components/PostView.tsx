"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";
import PostBody from "@/components/PostBody";
import { ArrowIcon } from "@/components/icons";
import { DEFAULT_POSTS, type Post } from "@/lib/blog";
import { readPosts } from "@/lib/blog-store";
import s from "@/styles/blog.module.css";
import { formatDayLong } from "@/lib/dates";

/**
 * One post.
 *
 * A client component because a post written in the admin lives in browser
 * storage and cannot be known at build time. The server-rendered pass covers
 * the shipped articles (DEFAULT_POSTS), so those are in the HTML; the effect
 * then picks up anything written locally, which is why the first paint of a
 * local post is a moment late rather than absent.
 */
export default function PostView({ slug }: { slug: string }) {
  const builtIn = DEFAULT_POSTS.find((p) => p.slug === slug);
  const [post, setPost] = useState<Post | null>(builtIn ?? null);
  const [checked, setChecked] = useState(Boolean(builtIn));

  useEffect(() => {
    const found = readPosts(true).find((p) => p.slug === slug);
    setPost(found ?? null);
    setChecked(true);
  }, [slug]);

  /* 404 rather than a spinner that never resolves: a slug that is in neither
     the shipped set nor local storage does not exist. */
  if (checked && !post) notFound();
  if (!post) return null;

  const related = readPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <article className={s.post}>
      <nav className={s.postCrumbs} aria-label="Breadcrumb">
        <Link href="/training">Training &amp; Education</Link>
        <span aria-hidden>/</span>
        <span aria-current="page">{post.title}</span>
      </nav>

      <header className={s.postHead}>
        <p className={s.postMeta}>
          <time dateTime={post.date}>{formatDayLong(post.date)}</time>
          {post.author && (
            <>
              <span aria-hidden>·</span>
              <span>{post.author}</span>
            </>
          )}
        </p>

        <h1 className={s.postTitle}>{post.title}</h1>
        <p className={s.postExcerpt}>{post.excerpt}</p>

        {post.tags.length > 0 && (
          <ul className={s.postTags}>
            {post.tags.map((t) => (
              <li key={t} className={s.postTag}>
                {t}
              </li>
            ))}
          </ul>
        )}
      </header>

      {post.cover && (
        <figure className={s.postCover}>
          <Image
            src={post.cover}
            alt=""
            width={1600}
            height={900}
            sizes="(max-width: 900px) 94vw, 880px"
            className={s.postCoverImg}
            priority
          />
        </figure>
      )}

      <PostBody body={post.body} />

      {post.attachments.length > 0 && (
        <section className={s.postAttachments} aria-labelledby="dl-title">
          <h2 className={s.postAttachmentsTitle} id="dl-title">
            Downloads &amp; links
          </h2>
          <ul className={s.attachList}>
            {post.attachments.map((a) => (
              <li key={a.id}>
                <a
                  className={s.attach}
                  href={a.href}
                  target={/^https?:/i.test(a.href) ? "_blank" : undefined}
                  rel={
                    /^https?:/i.test(a.href) ? "noopener noreferrer" : undefined
                  }
                  download={a.kind === "pdf" ? true : undefined}
                >
                  <span
                    className={
                      a.kind === "pdf" ? s.attachKindPdf : s.attachKindLink
                    }
                    aria-hidden
                  >
                    {a.kind === "pdf" ? "PDF" : "LINK"}
                  </span>
                  <span className={s.attachLabel}>{a.label}</span>
                  <ArrowIcon width={15} height={15} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className={s.postFoot}>
        <Link className={s.postBack} href="/training">
          All articles
        </Link>
      </div>

      {related.length > 0 && (
        <aside className={s.postRelated} aria-labelledby="more-title">
          <h2 className={s.postAttachmentsTitle} id="more-title">
            Keep reading
          </h2>
          <ul className={s.postRelatedList}>
            {related.map((p) => (
              <li key={p.slug}>
                <Link className={s.postRelatedLink} href={`/training/${p.slug}`}>
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
}