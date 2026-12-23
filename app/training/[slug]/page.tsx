import type { Metadata } from "next";
import PostView from "@/components/PostView";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { DEFAULT_POSTS } from "@/lib/blog";
import { fetchPublicPostBySlug, fetchPublicPosts } from "@/lib/supabase-data";
import b from "@/styles/blog.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post =
    (await fetchPublicPostBySlug(slug)) ??
    DEFAULT_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article — Big Man Guns" };
  return { title: `${post.title} — Big Man Guns`, description: post.excerpt };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allLive = (await fetchPublicPosts()) ?? DEFAULT_POSTS.filter((p) => p.published);
  const initialPost =
    allLive.find((p) => p.slug === slug) ??
    (await fetchPublicPostBySlug(slug)) ??
    DEFAULT_POSTS.find((p) => p.slug === slug) ??
    null;
  const relatedPosts = allLive.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main className={b.postWrap}>
        <PostView
          slug={slug}
          initialPost={initialPost}
          initialRelated={relatedPosts}
        />
      </main>
      <SiteFooter />
    </>
  );
}