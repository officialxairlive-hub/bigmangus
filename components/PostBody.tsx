import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import s from "@/styles/blog.module.css";

/**
 * Renders a post body.
 *
 * Builds React nodes from the small markup in lib/blog.ts — it never calls
 * dangerouslySetInnerHTML, so text typed into the admin can describe markup
 * but can never become executable markup. That matters more here than in most
 * places: the admin is a form on a page anybody with the URL can reach, and a
 * post that could inject a script would be a real hole.
 *
 * Recognised, and nothing else:
 *   ## Heading        > quote        - bullet
 *   ![alt](src)       **bold**       [text](href)
 */

const IMAGE_RE = /^!\[([^\]]*)\]\(([^)]+)\)$/;
const INLINE_RE = /(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)]+\))/g;

/** Bold and links, inside a line of text. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  let cursor = 0;
  let n = 0;
  let m: RegExpExecArray | null;

  INLINE_RE.lastIndex = 0;
  while ((m = INLINE_RE.exec(text)) !== null) {
    if (m.index > cursor) out.push(text.slice(cursor, m.index));
    const token = m[0];

    if (token.startsWith("**")) {
      out.push(<strong key={`${key}-b${n++}`}>{token.slice(2, -2)}</strong>);
    } else {
      const split = token.indexOf("](");
      const label = token.slice(1, split);
      const href = token.slice(split + 2, -1);
      const external = /^https?:|^mailto:|^tel:/i.test(href);
      out.push(
        external ? (
          <a
            key={`${key}-a${n++}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </a>
        ) : (
          <Link key={`${key}-a${n++}`} href={href}>
            {label}
          </Link>
        ),
      );
    }

    cursor = m.index + token.length;
  }

  if (cursor < text.length) out.push(text.slice(cursor));
  return out;
}

type Block =
  | { kind: "h2"; text: string }
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "quote"; text: string }
  | { kind: "img"; alt: string; src: string };

function toBlocks(body: string): Block[] {
  const blocks: Block[] = [];
  const paragraphs = body.replace(/\r\n/g, "\n").split(/\n{2,}/);

  for (const raw of paragraphs) {
    const chunk = raw.trim();
    if (!chunk) continue;

    const img = IMAGE_RE.exec(chunk);
    if (img) {
      blocks.push({ kind: "img", alt: img[1], src: img[2] });
      continue;
    }

    const lines = chunk.split("\n");

    if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
      blocks.push({
        kind: "ul",
        items: lines.map((l) => l.replace(/^\s*[-*]\s+/, "").trim()),
      });
      continue;
    }

    if (lines.every((l) => /^\s*>\s?/.test(l))) {
      blocks.push({
        kind: "quote",
        text: lines.map((l) => l.replace(/^\s*>\s?/, "")).join(" ").trim(),
      });
      continue;
    }

    if (/^##\s+/.test(chunk) && lines.length === 1) {
      blocks.push({ kind: "h2", text: chunk.replace(/^##\s+/, "").trim() });
      continue;
    }

    // Anything else is prose. Consecutive lines inside one paragraph are
    // joined, so a hard-wrapped source line does not become a line break.
    blocks.push({ kind: "p", text: lines.join(" ").replace(/\s+/g, " ").trim() });
  }

  return blocks;
}

export default function PostBody({ body }: { body: string }) {
  const blocks = toBlocks(body);

  return (
    <div className={s.postBody}>
      {blocks.map((b, i) => {
        const key = `blk-${i}`;

        switch (b.kind) {
          case "h2":
            return (
              <h2 className={s.postH2} key={key}>
                {b.text}
              </h2>
            );

          case "ul":
            return (
              <ul className={s.postUl} key={key}>
                {b.items.map((it, j) => (
                  <li key={`${key}-${j}`}>{inline(it, `${key}-${j}`)}</li>
                ))}
              </ul>
            );

          case "quote":
            return (
              <blockquote className={s.postQuote} key={key}>
                {inline(b.text, key)}
              </blockquote>
            );

          case "img":
            // Data URLs come from an admin upload; local paths go through
            // next/image as usual. Anything remote is left alone.
            return (
              <figure className={s.postFigure} key={key}>
                {b.src.startsWith("data:") || /^https?:/i.test(b.src) ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img className={s.postImg} src={b.src} alt={b.alt} />
                ) : (
                  <Image
                    className={s.postImg}
                    src={b.src}
                    alt={b.alt}
                    width={1200}
                    height={800}
                    sizes="(max-width: 820px) 92vw, 760px"
                  />
                )}
              </figure>
            );

          default:
            return (
              <p className={s.postP} key={key}>
                {inline(b.text, key)}
              </p>
            );
        }
      })}
    </div>
  );
}