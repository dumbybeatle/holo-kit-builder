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
      <section className="bg-background pt-20 pb-16 sm:pt-28">
        <div className="mx-auto max-w-[760px] px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[13px] font-medium text-[color:var(--accent)]"
          >
            Blog
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-3 text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[64px]"
          >
            Idei care aduc mese pline.
          </motion.h1>
          <p className="mx-auto mt-5 max-w-[520px] text-[17px] leading-relaxed text-foreground/60">
            Articole scurte pentru proprietari de restaurante — fără jargon, fără promisiuni goale.
          </p>
        </div>
      </section>

      <section className="bg-background pb-24 sm:pb-32">
        <div className="mx-auto max-w-[900px] px-6">
          <ul className="grid gap-4 sm:grid-cols-2">
            {BLOG_POSTS.map((p, i) => (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
              >
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group block h-full rounded-3xl bg-[color:var(--carbon)] p-7 transition-colors hover:bg-black/[0.06]"
                >
                  <p className="text-[12px] font-medium uppercase tracking-wider text-[color:var(--accent)]">
                    {p.category}
                  </p>
                  <h2 className="mt-3 text-[22px] font-semibold leading-tight tracking-tight text-foreground group-hover:underline">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-[14px] leading-relaxed text-foreground/65">{p.excerpt}</p>
                  <p className="mt-5 text-[12px] text-foreground/50">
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
