import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { BLOG_POSTS } from "@/lib/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = BLOG_POSTS.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    return {
      meta: [
        { title: `${loaderData.title} — Blog` },
        { name: "description", content: loaderData.excerpt },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/blog/${loaderData.slug}` }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: loaderData.title,
          description: loaderData.excerpt,
          datePublished: loaderData.date,
          author: { "@type": "Organization", name: "Restaurant Marketing Kit RO" },
        }),
      }],
    };
  },
  component: Page,
  notFoundComponent: () => (
    <PageShell>
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">Articol negăsit</h1>
        <Link to="/blog" className="mt-8 inline-block text-[color:var(--accent)] hover:underline">
          ← Înapoi la blog
        </Link>
      </div>
    </PageShell>
  ),
});

function Page() {
  const post = Route.useLoaderData();
  const paras = post.body.split("\n\n");

  return (
    <PageShell>
      <article className="bg-background pt-20 pb-24 sm:pt-28">
        <div className="mx-auto max-w-[720px] px-6">
          <Link
            to="/blog"
            className="text-[13px] font-medium text-[color:var(--accent)] hover:underline"
          >
            ← Blog
          </Link>

          <p className="mt-8 text-[13px] font-medium uppercase tracking-wider text-[color:var(--accent)]">
            {post.category}
          </p>
          <h1 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[56px]">
            {post.title}
          </h1>
          <p className="mt-4 text-[13px] text-foreground/50">
            {post.date} · {post.readTime} min lectură
          </p>

          <div className="mt-12 space-y-6 text-[17px] leading-[1.7] text-foreground/80">
            {paras.map((para: string, i: number) => (
              <p key={i} className="whitespace-pre-line">
                {para}
              </p>
            ))}
          </div>

          <div className="mt-16 border-t border-black/[0.08] pt-8">
            <Link to="/blog" className="text-[color:var(--accent)] hover:underline">
              ← Toate articolele
            </Link>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
