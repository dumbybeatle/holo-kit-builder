import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { PageShell } from "@/components/layout/PageShell";
import { BLOG_POSTS } from "@/lib/blog";

export const Route = createFileRoute("/blog")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Blog — Restaurant Marketing Kit" },
      { name: "description", content: "Idei și ghiduri de marketing pentru restaurante, cafenele și baruri din România." },
      { property: "og:title", content: "Blog HoReCa" },
      { property: "og:description", content: "Idei practice pentru localul tău." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
});

function Page() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-[color:var(--paper)] pt-20 pb-16 sm:pt-28">
        <div className="paper-grid absolute inset-0 opacity-60" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[860px] px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="hard-card-sm inline-block -rotate-2 bg-[color:var(--pop-lime)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--ink0)]"
          >
            Blog
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-6 font-condensed text-[clamp(40px,9vw,96px)] font-bold uppercase leading-[0.88] tracking-[-0.03em] text-[color:var(--ink0)]"
          >
            Idei care aduc mese pline.
          </motion.h1>
          <p className="mx-auto mt-6 max-w-[520px] text-[17px] leading-relaxed text-[color:var(--ink0)]/70">
            Articole scurte pentru proprietari de restaurante — fără jargon, fără promisiuni goale.
          </p>
        </div>
      </section>

      <section className="bg-[color:var(--paper)] pb-24 sm:pb-32">
        <div className="mx-auto max-w-[900px] px-6">
          <ul className="grid gap-6 sm:grid-cols-2">
            {BLOG_POSTS.map((p, i) => (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                whileHover={{ y: -6, rotate: 0 }}
                style={{ rotate: i % 2 ? 1 : -1 }}
              >
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="hard-card group block h-full p-7"
                  style={{ background: ["var(--pop-sun)","var(--pop-mint)","var(--pop-pink)","var(--pop-lime)"][i % 4] }}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--ink0)]/60">
                    {p.category}
                  </p>
                  <h2 className="mt-3 font-condensed text-[28px] font-bold uppercase leading-none tracking-tight text-[color:var(--ink0)]">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-[14px] leading-relaxed text-[color:var(--ink0)]/75">{p.excerpt}</p>
                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)]/55">
                    {p.date} · {p.readTime} min lectură
                  </p>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
