import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { absUrl, SITE_URL } from "@/lib/site";
import { PageShell } from "@/components/layout/PageShell";
import { Prose } from "@/components/blog/Prose";
import { LikeButton, ShareButton, CommentSection } from "@/components/blog/Interactions";
import { coverFor } from "@/lib/blog-covers";
import { getPost, relatedPosts, type BlogPost } from "@/lib/blog";
import { useWebMCP } from "use-webmcp-tool";
import { runWebMCPTool } from "@/lib/webmcp-telemetry";

const POP = ["var(--pop-sun)", "var(--pop-mint)", "var(--pop-pink)", "var(--pop-lime)"];

export const Route = createFileRoute("/blog/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post, related: relatedPosts(params.slug) };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return {
        meta: [{ title: "Articol indisponibil — Blog" }, { name: "robots", content: "noindex" }],
      };
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} — Blog HoReCa` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: absUrl(coverFor(post.slug)) },
        { name: "twitter:image", content: absUrl(coverFor(post.slug)) },
        { property: "og:url", content: absUrl(`/blog/${post.slug}`) },
      ],
      links: [{ rel: "canonical", href: absUrl(`/blog/${post.slug}`) }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.iso,
            articleSection: post.category,
            author: { "@type": "Organization", name: "Restaurant Marketing Kit RO", url: SITE_URL },
            mainEntityOfPage: absUrl(`/blog/${post.slug}`),
            image: absUrl(coverFor(post.slug)),
          }),
        },
      ],
    };
  },
  component: Page,
  notFoundComponent: NotFound,
});

function NotFound() {
  return (
    <PageShell>
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <h1 className="font-condensed text-[48px] font-bold uppercase tracking-tight text-[color:var(--ink0)]">
          Articol negăsit
        </h1>
        <Link
          to="/blog"
          className="hard-card-sm mt-8 inline-block bg-[color:var(--pop-lime)] px-5 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)]"
        >
          ← Înapoi la blog
        </Link>
      </div>
    </PageShell>
  );
}

function Page() {
  const { post, related } = Route.useLoaderData() as { post: BlogPost; related: BlogPost[] };
  useWebMCP({
    name: "read_current_article_summary",
    description: "Citește titlul, rezumatul și secțiunile articolului deschis în acest moment.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: () => runWebMCPTool("read_current_article_summary", () => `${post.slug}: ${post.title}\n${post.excerpt}\n${post.body.split("\n").filter(line => line.startsWith("## ")).join("\n")}`),
  });

  return (
    <PageShell>
      <article className="relative overflow-hidden bg-[color:var(--paper)] pt-12 pb-20 sm:pt-20">
        <div className="paper-grid absolute inset-0 opacity-50" aria-hidden />

        {/* Header */}
        <header className="relative z-10 mx-auto max-w-[760px] px-6 pt-8 sm:pt-12">
          <Link
            to="/blog"
            className="text-[12px] font-bold uppercase tracking-[0.16em] text-[color:var(--ink0)]/60 hover:text-[color:var(--ink0)]"
          >
            ← Blog
          </Link>

          <p className="hard-card-sm mt-8 inline-block -rotate-1 bg-[color:var(--pop-mint)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--ink0)]">
            {post.category}
          </p>

          <h1 className="mt-8 font-condensed text-[clamp(34px,6.5vw,68px)] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-[color:var(--ink0)]">
            {post.title}
          </h1>

          <p className="mt-6 max-w-[640px] text-[19px] leading-relaxed text-[color:var(--ink0)]/70">
            {post.excerpt}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-y-2 border-[color:var(--ink0)] py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)]/70">
            <span>{post.author}</span>
            <span aria-hidden>·</span>
            <span>{post.date}</span>
            <span aria-hidden>·</span>
            <span>{post.readTime} min lectură</span>
          </div>
        </header>

        {/* Cover */}
        <figure className="relative z-10 mx-auto mt-10 max-w-[900px] px-6">
          <img
            src={coverFor(post.slug)}
            alt={post.title}
            width={1280}
            height={800}
            className="hard-card w-full object-cover"
          />
        </figure>

        {/* Body */}
        <div className="relative z-10 mx-auto mt-10 max-w-[720px] px-6">
          <Prose body={post.body} />
        </div>

        {/* Reactions */}
        <div className="relative z-10 mx-auto mt-10 flex max-w-[720px] flex-wrap items-center gap-3 px-6">
          <LikeButton slug={post.slug} />
          <ShareButton title={post.title} />
        </div>


        {/* CTA */}
        <div className="relative z-10 mx-auto mt-16 max-w-[760px] px-6">
          <div className="hard-card flex flex-col gap-5 bg-[color:var(--pop-blue)] p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-condensed text-[28px] font-bold uppercase leading-none tracking-tight text-[color:var(--paper)]">
                Vrei materialele deja făcute?
              </h2>
              <p className="mt-2 max-w-[420px] text-[15px] leading-relaxed text-[color:var(--paper)]/80">
                Meniuri, postări, afișe și campanii — șabloane editabile pentru localul tău.
              </p>
            </div>
            <Link
              to="/preturi"
              className="hard-card-sm shrink-0 bg-[color:var(--pop-lime)] px-6 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)]"
            >
              Vezi pachetele →
            </Link>
          </div>
        </div>

        {/* Comments */}
        <div className="relative z-10">
          <CommentSection slug={post.slug} />
        </div>
      </article>


      {/* Related */}
      {related.length > 0 && (
        <section className="bg-[color:var(--paper)] pb-24">
          <div className="mx-auto max-w-[1100px] px-6">
            <h2 className="mb-8 border-b-2 border-[color:var(--ink0)] pb-3 font-condensed text-[22px] font-bold uppercase tracking-tight text-[color:var(--ink0)]">
              Citește mai departe
            </h2>
            <ul className="grid gap-6 sm:grid-cols-3">
              {related.map((p, i) => (
                <li key={p.slug}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: p.slug }}
                    className="hard-card flex h-full flex-col p-6 transition hover:-translate-y-1"
                    style={{ background: POP[i % 4] }}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--ink0)]/60">
                      {p.category}
                    </p>
                    <h3 className="mt-3 font-condensed text-[22px] font-bold uppercase leading-[0.95] tracking-tight text-[color:var(--ink0)]">
                      {p.title}
                    </h3>
                    <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)]/55">
                      {p.readTime} min lectură
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </PageShell>
  );
}
