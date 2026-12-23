import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POLICIES, policyBySlug } from "@/lib/legal";
import { BRAND } from "@/lib/site";
import s from "@/styles/legal.module.css";

export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const policy = policyBySlug(slug);
  if (!policy) return { title: "Not found — Big Man Guns" };
  return {
    title: `${policy.title} — Big Man Guns`,
    description: policy.summary,
  };
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = policyBySlug(slug);
  if (!policy) notFound();

  return (
    <div className={s.wrap}>
      <aside className={s.aside}>
        <p className={s.asideTitle}>Policies</p>
        <ul className={s.list}>
          {POLICIES.map((p) => (
            <li key={p.slug} className={p.slug === policy.slug ? s.listCurrent : ""}>
              <Link
                href={`/legal/${p.slug}`}
                aria-current={p.slug === policy.slug ? "page" : undefined}
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      <article className={s.doc}>
        <p className={s.eyebrow}>Policies &amp; legal</p>
        <h1 className={s.title}>{policy.title}</h1>
        <p className={s.summary}>{policy.summary}</p>
        <p className={s.updated}>Last updated {policy.updated}</p>

        {policy.sections.map((sec) => (
          <section className={s.section} key={sec.heading}>
            <h2 className={s.sectionHead}>{sec.heading}</h2>
            {sec.body.map((para) => (
              <p className={s.sectionBody} key={para.slice(0, 40)}>
                {para}
              </p>
            ))}
          </section>
        ))}

        {policy.pending && policy.pending.length > 0 && (
          /* Editorial note, not customer copy — it disappears on its own the
             moment this policy's `pending` array is emptied. */
          <aside className={s.pending}>
            <p className={s.pendingTitle}>
              Not yet confirmed — remove before launch
            </p>
            <ul className={s.pendingList}>
              {policy.pending.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={s.pendingNote}>
              These are business decisions, not legal wording. Once each is
              decided, put the answer into the paragraphs above and delete it
              from the list — this block then renders nothing.
            </p>
          </aside>
        )}

        <aside className={s.help}>
          <p className={s.helpTitle}>A question about any of this?</p>
          <p className={s.helpBody}>
            Legal pages are a poor substitute for a conversation. Call the store
            and ask — we would rather answer it now than have you guess.
          </p>
          <div className={s.helpRow}>
            <a className={s.helpBtn} href={BRAND.phoneHref}>
              Call {BRAND.phone}
            </a>
            <a className={s.helpBtnGhost} href={`mailto:${BRAND.email}`}>
              {BRAND.email}
            </a>
          </div>
        </aside>
      </article>
    </div>
  );
}
