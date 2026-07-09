import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { FadeUp } from "@/components/motion/FadeUp";
import { BLOG_POSTS } from "@/lib/blog";

export const Route = createFileRoute("/blog")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Blog — idei de marketing pentru restaurante" },
      { name: "description", content: "Articole și ghiduri de marketing pentru restaurante, cafenele și baruri din România." },
      { property: "og:title", content: "Blog HoReCa" },
      { property: "og:description", content: "Idei, ghiduri și studii de caz pentru localul tău." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
});

function Page() {
  return (
    <PageShell>
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Blog</p>
            <h1 className="mt-4 font-display text-5xl text-cream">Idei care aduc mese pline.</h1>
          </FadeUp>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {BLOG_POSTS.map((p, i) => (
              <FadeUp key={p.slug} delay={(i % 2) * 0.08}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group block h-full overflow-hidden rounded-3xl border border-[color:var(--gold)]/15 bg-carbon p-8 transition-all hover:-translate-y-1 hover:border-[color:var(--gold)]/50"
                >
                  <p className="text-xs uppercase tracking-widest text-gold">{p.category}</p>
                  <h2 className="mt-4 font-display text-2xl text-cream group-hover:text-gold">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-sm text-cream/70">{p.excerpt}</p>
                  <p className="mt-6 text-xs uppercase tracking-widest text-muted-warm">
                    {p.date} · {p.readTime} min lectură
                  </p>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
