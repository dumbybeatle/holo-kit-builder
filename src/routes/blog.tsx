import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { FadeUp } from "@/components/motion/FadeUp";
import { BLOG_POSTS } from "@/lib/blog";

export const Route = createFileRoute("/blog")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Jurnal — idei de marketing pentru restaurante" },
      { name: "description", content: "Articole și ghiduri de marketing pentru restaurante, cafenele și baruri din România." },
      { property: "og:title", content: "Jurnal HoReCa" },
      { property: "og:description", content: "Idei, ghiduri și studii de caz pentru localul tău." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
});

function Page() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <PageShell>
      {/* Editorial header */}
      <section className="border-b border-[color:var(--gold)]/15">
        <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-12 lg:px-10">
          <div className="flex items-baseline justify-between border-b border-[color:var(--gold)]/20 pb-6">
            <span className="font-num text-[10px] uppercase tracking-[0.35em] text-gold">
              — Nr. 001 · Jurnal
            </span>
            <span className="font-num text-[10px] uppercase tracking-[0.3em] text-cream/50">
              {BLOG_POSTS.length} eseuri
            </span>
          </div>

          <FadeUp>
            <h1 className="mt-12 font-condensed text-[14vw] uppercase leading-[0.88] tracking-[-0.02em] text-cream sm:text-[110px]">
              Idei care aduc
              <br />
              <span className="italic text-gold" style={{ fontFamily: "var(--font-display)", fontWeight: 300 }}>
                mese pline
              </span>
              <span className="text-gold">.</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4 lg:col-start-8">
                <p className="font-display text-lg leading-relaxed text-cream/70">
                  Un jurnal despre <span className="italic text-cream">meniu, imagine și clienți fideli</span>. Scris pentru proprietari de localuri, fără jargon și fără promisiuni goale.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="border-b border-[color:var(--gold)]/15">
          <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
            <div className="flex items-baseline gap-3 border-b border-[color:var(--gold)]/15 pb-4">
              <span className="font-num text-[10px] text-gold">/ 00</span>
              <span className="font-condensed text-[12px] uppercase tracking-[0.25em] text-cream/60">
                Recomandare săptămâna aceasta
              </span>
            </div>

            <FadeUp>
              <Link
                to="/blog/$slug"
                params={{ slug: featured.slug }}
                className="group mt-12 grid gap-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-2">
                  <p className="font-num text-[10px] uppercase tracking-[0.3em] text-gold">
                    {featured.category}
                  </p>
                  <p className="mt-3 font-num text-[10px] uppercase tracking-[0.25em] text-cream/50">
                    {featured.date}
                    <br />
                    {featured.readTime} min
                  </p>
                </div>

                <div className="lg:col-span-10">
                  <h2 className="font-condensed text-[7vw] uppercase leading-[0.9] tracking-[-0.01em] text-cream transition-colors group-hover:text-gold sm:text-6xl lg:text-7xl">
                    {featured.title.split(" ").slice(0, -2).join(" ")}{" "}
                    <span
                      className="italic text-gold"
                      style={{ fontFamily: "var(--font-display)", fontWeight: 300 }}
                    >
                      {featured.title.split(" ").slice(-2).join(" ")}
                    </span>
                  </h2>
                  <p className="mt-8 max-w-2xl font-display text-xl leading-relaxed text-cream/70">
                    {featured.excerpt}
                  </p>
                  <p className="mt-8 inline-flex items-baseline gap-2 font-condensed text-[12px] uppercase tracking-[0.25em] text-gold">
                    <span className="font-num">→</span> Citește eseul
                  </p>
                </div>
              </Link>
            </FadeUp>
          </div>
        </section>
      )}

      {/* List */}
      <section>
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
          <div className="flex items-baseline gap-3 border-b border-[color:var(--gold)]/15 pb-4">
            <span className="font-num text-[10px] text-gold">/ 01</span>
            <span className="font-condensed text-[12px] uppercase tracking-[0.25em] text-cream/60">
              Toate eseurile
            </span>
          </div>

          <ul className="mt-4">
            {rest.map((p, i) => (
              <FadeUp key={p.slug} delay={i * 0.05}>
                <li className="border-b border-[color:var(--gold)]/15">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: p.slug }}
                    className="group grid items-baseline gap-6 py-10 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-1">
                      <span className="font-num text-[11px] text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="lg:col-span-2">
                      <p className="font-num text-[10px] uppercase tracking-[0.25em] text-cream/50">
                        {p.category}
                      </p>
                    </div>

                    <div className="lg:col-span-6">
                      <h3 className="font-condensed text-3xl uppercase leading-[0.95] tracking-[-0.005em] text-cream transition-colors group-hover:text-gold sm:text-4xl">
                        {p.title}
                      </h3>
                      <p className="mt-3 max-w-xl font-display text-base italic text-cream/60">
                        {p.excerpt}
                      </p>
                    </div>

                    <div className="lg:col-span-2">
                      <p className="font-num text-[10px] uppercase tracking-[0.25em] text-cream/50">
                        {p.date}
                        <br />
                        {p.readTime} min lectură
                      </p>
                    </div>

                    <div className="lg:col-span-1 lg:text-right">
                      <span className="font-num text-lg text-gold transition-transform group-hover:translate-x-1 inline-block">
                        →
                      </span>
                    </div>
                  </Link>
                </li>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
