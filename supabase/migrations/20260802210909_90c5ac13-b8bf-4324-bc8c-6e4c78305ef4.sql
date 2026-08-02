CREATE TABLE public.blog_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_slug text NOT NULL,
  visitor_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (post_slug, visitor_id)
);
GRANT SELECT, INSERT, DELETE ON public.blog_likes TO anon;
GRANT SELECT, INSERT, DELETE ON public.blog_likes TO authenticated;
GRANT ALL ON public.blog_likes TO service_role;
ALTER TABLE public.blog_likes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read likes" ON public.blog_likes FOR SELECT USING (true);
CREATE POLICY "Anyone can add a like" ON public.blog_likes FOR INSERT WITH CHECK (char_length(visitor_id) BETWEEN 8 AND 64 AND char_length(post_slug) BETWEEN 1 AND 120);
CREATE POLICY "Anyone can remove a like" ON public.blog_likes FOR DELETE USING (true);
CREATE INDEX blog_likes_slug_idx ON public.blog_likes (post_slug);

CREATE TABLE public.blog_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_slug text NOT NULL,
  author_name text NOT NULL,
  body text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.blog_comments TO anon;
GRANT SELECT, INSERT ON public.blog_comments TO authenticated;
GRANT ALL ON public.blog_comments TO service_role;
ALTER TABLE public.blog_comments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read comments" ON public.blog_comments FOR SELECT USING (true);
CREATE POLICY "Anyone can post a comment" ON public.blog_comments FOR INSERT WITH CHECK (
  char_length(author_name) BETWEEN 2 AND 60
  AND char_length(body) BETWEEN 2 AND 2000
  AND char_length(post_slug) BETWEEN 1 AND 120
);
CREATE INDEX blog_comments_slug_idx ON public.blog_comments (post_slug, created_at DESC);