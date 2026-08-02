import { supabase } from "@/integrations/supabase/client";

const VISITOR_KEY = "rmk_visitor_id";

/** Stable anonymous id kept in localStorage, used to prevent double likes. */
export function getVisitorId(): string {
  if (typeof window === "undefined") return "";
  let id = window.localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id = crypto.randomUUID().replace(/-/g, "");
    window.localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

export type BlogComment = {
  id: string;
  post_slug: string;
  author_name: string;
  body: string;
  created_at: string;
};

export async function fetchLikes(slug: string, visitorId: string) {
  const [countRes, mineRes] = await Promise.all([
    supabase
      .from("blog_likes")
      .select("id", { count: "exact", head: true })
      .eq("post_slug", slug),
    visitorId
      ? supabase
          .from("blog_likes")
          .select("id")
          .eq("post_slug", slug)
          .eq("visitor_id", visitorId)
          .maybeSingle()
      : Promise.resolve({ data: null }),
  ]);
  return { count: countRes.count ?? 0, liked: Boolean((mineRes as { data: unknown }).data) };
}

export async function toggleLike(slug: string, visitorId: string) {
  const { data, error } = await supabase.rpc("toggle_blog_like", {
    _post_slug: slug,
    _visitor_id: visitorId,
  });
  if (error) throw error;
  const row = Array.isArray(data) ? data[0] : data;
  return { liked: Boolean(row?.liked), count: Number(row?.likes_count ?? 0) };
}

export async function fetchLikeCounts(slugs: string[]) {
  const { data, error } = await supabase
    .from("blog_likes")
    .select("post_slug")
    .in("post_slug", slugs);
  if (error) throw error;
  const map: Record<string, number> = {};
  for (const row of data ?? []) map[row.post_slug] = (map[row.post_slug] ?? 0) + 1;
  return map;
}

export async function fetchComments(slug: string): Promise<BlogComment[]> {
  const { data, error } = await supabase
    .from("blog_comments")
    .select("*")
    .eq("post_slug", slug)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as BlogComment[];
}

export async function addComment(slug: string, authorName: string, body: string) {
  const { error } = await supabase.from("blog_comments").insert({
    post_slug: slug,
    author_name: authorName.trim(),
    body: body.trim(),
  });
  if (error) throw error;
}

export async function fetchCommentCounts(slugs: string[]) {
  const { data, error } = await supabase
    .from("blog_comments")
    .select("post_slug")
    .in("post_slug", slugs);
  if (error) throw error;
  const map: Record<string, number> = {};
  for (const row of data ?? []) map[row.post_slug] = (map[row.post_slug] ?? 0) + 1;
  return map;
}
