import type { Metadata } from "next";
import Link from "next/link";
import PostList from "@/components/PostList";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { DEFAULT_POSTS } from "@/lib/blog";
import p from "@/styles/page.module.css";

export const metadata: Metadata = {
  title: "Articles — Big Man Guns",
  description:
    "Practical writing on airguns, air pistols, maintenance, safe storage and getting the most out of the kit you own.",
  alternates: { canonical: "/articles" },
};

/**
 * The Articles index — the destination the navigation's "Articles" item and the
 * homepage journal block both point at.
 *
 * Set as the same masthead as /training so the two read as one publication: a
 * 2px bar, a mono folio line, a condensed headline and a standfirst with a drop
 * cap, then the ruled contents list.
 *
 * The posts themselves stay at /training/<slug>. Moving them would break every
 * existing article URL for no gain.
 */
export default function ArticlesPage() {
  const count = DEFAULT_POSTS.filter((post) => post.published).length;

  return (
    <>
      <SiteHeader />
      <main>
        <section className={p.masthead} aria-labelledby="articles-title">
          <div className={p.mastheadBar}>
            <p className={p.eyebrow}>Articles</p>
            <p className={p.issue}>
              The Journal · {count} {count === 1 ? "piece" : "pieces"}
            </p>
          </div>

          <h1 className={p.mastheadTitle} id="articles-title">
            Practical writing, not marketing.
          </h1>

          <div className={p.standfirst}>
            <p className={p.standfirstText}>
              {count} {count === 1 ? "piece" : "pieces"} on choosing gear,
              looking after it and shooting better — written by the people who
              sell it, and specific to shooting in India.
            </p>
            <div className={p.standfirstActions}>
              <Link className={p.btnPrimary} href="/training">
                Training &amp; education
              </Link>
              <Link className={p.btnGhost} href="/contact">
                Ask a question
              </Link>
            </div>
          </div>
        </section>

        <section className={`${p.section} ${p.sectionTight}`}>
          <PostList />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
