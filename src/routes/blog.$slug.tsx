import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { FadeUp } from "@/components/motion/FadeUp";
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
        { title: `${loaderData.title} — Jurnal` },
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
        <p className="font-num text-[10px] uppercase tracking-[0.35em] text-gold">— 404</p>
        <h1 className="mt-6 font-condensed text-6xl uppercase text-cream">Articol negăsit</h1>
        <Link to="/blog" className="mt-10 inline-flex items-baseline gap-2 font-condensed text-[12px] uppercase tracking-[0.25em] text-gold">
          <span className="font-num">←</span> Înapoi la jurnal
        </Link>
      </div>
    </PageShell>
  ),
  errorComponent: () => (
    <PageShell>
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="font-condensed text-6xl uppercase text-cream">Ceva n-a mers</h1>
        <Link to="/blog" className="mt-10 inline-flex items-baseline gap-2 font-condensed text-[12px] uppercase tracking-[0.25em] text-gold">
          <span className="font-num">←</span> Înapoi la jurnal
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
      {/* Article header */}
      <section className="border-b border-[color:var(--gold)]/15">
        <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-16 lg:px-10">
          <FadeUp>
            <Link
              to="/blog"
              className="inline-flex items-baseline gap-2 font-condensed text-[11px] uppercase tracking-[0.25em] text-gold hover:text-gold-soft"
            >
              <span className="font-num">←</span> Jurnal
            </Link>
          </FadeUp>

          <FadeUp delay={0.05}>
            <div className="mt-16 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-2">
                <p className="font-num text-[10px] uppercase tracking-[0.3em] text-gold">
                  {post.category}
                </p>
                <p className="mt-4 font-num text-[10px] uppercase tracking-[0.25em] text-cream/50">
                  {post.date}
                  <br />
                  {post.readTime} min lectură
                </p>
              </div>

              <h1 className="font-condensed text-[9vw] uppercase leading-[0.9] tracking-[-0.02em] text-cream lg:col-span-10 sm:text-7xl">
                {post.title.split(" ").slice(0, -3).join(" ")}{" "}
                <span
                  className="italic text-gold"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 300 }}
                >
                  {post.title.split(" ").slice(-3).join(" ")}
                </span>
              </h1>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Body */}
      <article className="py-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-2">
              <div className="sticky top-28">
                <p className="font-num text-[10px] uppercase tracking-[0.3em] text-gold">
                  — Eseu
                </p>
                <p className="mt-3 font-num text-[10px] uppercase tracking-[0.25em] text-cream/50">
                  {paras.length} secțiuni
                </p>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <FadeUp>
                <p className="font-display text-2xl leading-snug text-cream sm:text-3xl">
                  <span className="italic text-gold">“</span>
                  {paras[0]}
                  <span className="italic text-gold">”</span>
                </p>
              </FadeUp>

              <div className="mt-16 space-y-8">
                {paras.slice(1).map((para: string, i: number) => (
                  <FadeUp key={i} delay={i * 0.03}>
                    <p className="whitespace-pre-line font-display text-lg leading-relaxed text-cream/85 sm:text-xl">
                      {para}
                    </p>
                  </FadeUp>
                ))}
              </div>

              <div className="mt-24 border-t border-[color:var(--gold)]/15 pt-8">
                <Link
                  to="/blog"
                  className="inline-flex items-baseline gap-2 font-condensed text-[12px] uppercase tracking-[0.25em] text-gold"
                >
                  <span className="font-num">←</span> Toate eseurile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
