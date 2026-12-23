import type { Metadata } from "next";
import PostView from "@/components/PostView";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { DEFAULT_POSTS } from "@/lib/blog";
import b from "@/styles/blog.module.css";

/**
 * Built-in posts are known at build time, so they get real metadata. Posts
 * written in the admin live in browser storage and cannot be — they resolve
 * on the client instead, which is why `dynamicParams` stays at its default.
 */
export function generateStaticParams() {
  return DEFAULT_POSTS.filter((p) => p.published).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = DEFAULT_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article — Big Man Guns" };
  return { title: `${post.title} — Big Man Guns`, description: post.excerpt };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <>
      <SiteHeader />
      <main className={b.postWrap}>
        <PostView slug={slug} />
      </main>
      <SiteFooter />
    </>
  );
}