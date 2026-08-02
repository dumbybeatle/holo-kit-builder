DROP POLICY "Anyone can remove a like" ON public.blog_likes;
REVOKE DELETE ON public.blog_likes FROM anon, authenticated;

CREATE OR REPLACE FUNCTION public.toggle_blog_like(_post_slug text, _visitor_id text)
RETURNS TABLE (liked boolean, likes_count integer)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _deleted int;
  _liked boolean;
BEGIN
  IF char_length(_visitor_id) < 8 OR char_length(_visitor_id) > 64 THEN
    RAISE EXCEPTION 'invalid visitor id';
  END IF;

  DELETE FROM public.blog_likes
  WHERE post_slug = _post_slug AND visitor_id = _visitor_id;
  GET DIAGNOSTICS _deleted = ROW_COUNT;

  IF _deleted = 0 THEN
    INSERT INTO public.blog_likes (post_slug, visitor_id)
    VALUES (_post_slug, _visitor_id)
    ON CONFLICT DO NOTHING;
    _liked := true;
  ELSE
    _liked := false;
  END IF;

  RETURN QUERY
  SELECT _liked, (SELECT count(*)::int FROM public.blog_likes WHERE post_slug = _post_slug);
END;
$$;

GRANT EXECUTE ON FUNCTION public.toggle_blog_like(text, text) TO anon, authenticated;