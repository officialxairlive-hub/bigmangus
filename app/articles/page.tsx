import type { Metadata } from "next";
import Link from "next/link";
import PostList from "@/components/PostList";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { DEFAULT_POSTS } from "@/lib/blog";
import { fetchPublicPosts } from "@/lib/supabase-data";
import p from "@/styles/page.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Articles — Big Man Guns",
  description:
    "Practical writing on airguns, air pistols, maintenance, safe storage and getting the most out of the kit you own.",
  alternates: { canonical: "/articles" },
};

export default async function ArticlesPage() {
  const livePosts = await fetchPublicPosts();
  const count = (livePosts ?? DEFAULT_POSTS.filter((post) => post.published)).length;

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
