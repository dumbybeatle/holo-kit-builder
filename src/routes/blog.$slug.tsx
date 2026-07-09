import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { FadeUp } from "@/components/motion/FadeUp";
import { BLOG_POSTS } from "@/lib/blog";
import { ArrowLeft } from "lucide-react";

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
        { property: "og:url", content: `/blog/${loaderData.slug}` },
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
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="font-display text-4xl text-cream">Articol negăsit</h1>
        <Link to="/blog" className="btn-ghost-gold mt-8">Înapoi la blog</Link>
      </div>
    </PageShell>
  ),
  errorComponent: () => (
    <PageShell>
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="font-display text-4xl text-cream">Ceva n-a mers</h1>
        <Link to="/blog" className="btn-ghost-gold mt-8">Înapoi la blog</Link>
      </div>
    </PageShell>
  ),
});

function Page() {
  const post = Route.useLoaderData();
  return (
    <PageShell>
      <article className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <FadeUp>
            <Link to="/blog" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold hover:text-gold-soft">
              <ArrowLeft size={14} /> Înapoi la blog
            </Link>
            <p className="mt-8 text-xs uppercase tracking-[0.3em] text-gold">{post.category}</p>
            <h1 className="mt-4 font-display text-4xl leading-tight text-cream sm:text-5xl">{post.title}</h1>
            <p className="mt-4 text-xs uppercase tracking-widest text-muted-warm">
              {post.date} · {post.readTime} min lectură
            </p>
          </FadeUp>
          <FadeUp delay={0.1} className="prose-invert mt-12 space-y-6 text-lg leading-relaxed text-cream/80">
            {post.body.split("\n\n").map((para: string, i: number) => (
              <p key={i} className="whitespace-pre-line">{para}</p>
            ))}
          </FadeUp>
        </div>
      </article>
    </PageShell>
  );
}
