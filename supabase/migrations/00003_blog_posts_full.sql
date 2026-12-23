-- Big Man Guns — Extend blog_posts with author, tags, attachments, built_in
ALTER TABLE public.blog_posts
  ADD COLUMN IF NOT EXISTS author TEXT NOT NULL DEFAULT 'Big Man Guns',
  ADD COLUMN IF NOT EXISTS tags TEXT[] NOT NULL DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS attachments JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS built_in BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS idx_blog_posts_published_at
  ON public.blog_posts (published, published_at DESC);
