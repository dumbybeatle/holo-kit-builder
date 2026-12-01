import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { absUrl } from "@/lib/site";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/lib/blog";
import { coverFor } from "@/lib/blog-covers";
import { fetchCommentCounts, fetchLikeCounts } from "@/lib/blog-social";
import { useWebMCP } from "use-webmcp-tool";
import { runWebMCPTool } from "@/lib/webmcp-telemetry";

const POP = ["var(--pop-sun)", "var(--pop-mint)", "var(--pop-pink)", "var(--pop-lime)"];

export const Route = createFileRoute("/blog/")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { categorie?: string } =>
    typeof search.categorie === "string" ? { categorie: search.categorie } : {},
  component: Page,
  head: () => ({
    meta: [
      { title: "Blog HoReCa — idei de marketing pentru restaurante" },
      {
        name: "description",
        content:
          "Articole practice despre meniuri care vând, social media, recenzii, delivery și campanii sezoniere pentru restaurante, cafenele și baruri din România.",
      },
      { property: "og:title", content: "Blog HoReCa — marketing pentru restaurante" },
      {
        property: "og:description",
        content: "Ghiduri scurte și concrete pentru proprietari de localuri. Fără jargon.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: absUrl("/blog") },
    ],
    links: [{ rel: "canonical", href: absUrl("/blog") }],
  }),
});

function Page() {
  const { categorie } = Route.useSearch();
  const navigate = useNavigate({ from: "/blog/" });

  const sorted = [...BLOG_POSTS].sort((a, b) => (a.iso < b.iso ? 1 : -1));
  const [featured, ...others] = sorted;
  const list = categorie ? sorted.filter((p) => p.category === categorie) : others;
  const visible = !categorie && featured ? [featured, ...list] : list;
  useWebMCP({
    name: "read_visible_blog_posts",
    description: "Listează numai articolele afișate în categoria curentă a blogului.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: () => runWebMCPTool("read_visible_blog_posts", () => visible.length ? visible.map(p => `${p.slug}: ${p.title} (${p.category}, ${p.readTime} min)`).join("\n") : "Niciun articol afișat."),
  });

  const setCat = (c?: string) =>
    navigate({ search: () => ({ categorie: c }), resetScroll: false });

  const [likes, setLikes] = useState<Record<string, number>>({});
  const [comments, setComments] = useState<Record<string, number>>({});
  useEffect(() => {
    const slugs = BLOG_POSTS.map((p) => p.slug);
    fetchLikeCounts(slugs).then(setLikes).catch(() => {});
    fetchCommentCounts(slugs).then(setComments).catch(() => {});
  }, []);

  return (
    <PageShell>
      {/* Header */}
      <section className="relative overflow-hidden bg-[color:var(--paper)] pt-20 pb-12 sm:pt-28">
        <div className="paper-grid absolute inset-0 opacity-60" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[1100px] px-6">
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
            className="mt-6 max-w-[900px] font-condensed text-[clamp(40px,8vw,86px)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-[color:var(--ink0)]"
          >
            Idei care aduc mese pline.
          </motion.h1>
          <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-[color:var(--ink0)]/70">
            Articole scrise pentru proprietari de localuri — meniu, social media, recenzii,
            delivery, campanii. Fără jargon, fără promisiuni goale.
          </p>

          {/* Categories */}
          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCat(undefined)}
              className={`hard-card-sm px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] transition ${
                !categorie
                  ? "bg-[color:var(--ink0)] text-[color:var(--paper)]"
                  : "bg-[color:var(--paper)] text-[color:var(--ink0)] hover:bg-[color:var(--pop-sun)]"
              }`}
            >
              Toate
            </button>
            {BLOG_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`hard-card-sm px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] transition ${
                  categorie === c
                    ? "bg-[color:var(--ink0)] text-[color:var(--paper)]"
                    : "bg-[color:var(--paper)] text-[color:var(--ink0)] hover:bg-[color:var(--pop-mint)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      {!categorie && featured && (
        <section className="bg-[color:var(--paper)] pb-14">
          <div className="mx-auto max-w-[1100px] px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Link
                to="/blog/$slug"
                params={{ slug: featured.slug }}
                className="hard-card group grid gap-8 bg-[color:var(--pop-blue)] p-8 sm:p-12 md:grid-cols-[1.4fr_1fr] md:items-end"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--paper)]/70">
                    Articol nou · {featured.category}
                  </p>
                  <h2 className="mt-4 font-condensed text-[clamp(30px,5vw,58px)] font-bold uppercase leading-[0.92] tracking-[-0.02em] text-[color:var(--paper)]">
                    {featured.title}
                  </h2>
                  <p className="mt-5 max-w-[560px] text-[16px] leading-relaxed text-[color:var(--paper)]/80">
                    {featured.excerpt}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-4 md:items-end">
                  <img
                    src={coverFor(featured.slug)}
                    alt={featured.title}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="hard-card-sm w-full object-cover"
                  />
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--paper)]/70">
                    {featured.date} · {featured.readTime} min · ♥ {likes[featured.slug] ?? 0} ·{" "}
                    {comments[featured.slug] ?? 0} comentarii
                  </p>
                  <span className="hard-card-sm bg-[color:var(--pop-lime)] px-5 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)] transition group-hover:-translate-y-0.5">
                    Citește articolul →
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* List */}
      <section className="bg-[color:var(--paper)] pb-24 sm:pb-32">
        <div className="mx-auto max-w-[1100px] px-6">
          <div className="mb-8 flex items-baseline justify-between border-b-2 border-[color:var(--ink0)] pb-3">
            <h2 className="font-condensed text-[22px] font-bold uppercase tracking-tight text-[color:var(--ink0)]">
              {categorie ?? "Toate articolele"}
            </h2>
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)]/55">
              {list.length} articole
            </span>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 6) * 0.04 }}
                whileHover={{ y: -6, rotate: 0 }}
                style={{ rotate: i % 2 ? 0.8 : -0.8 }}
              >
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="hard-card group flex h-full flex-col overflow-hidden"
                  style={{ background: POP[i % 4] }}
                >
                  <img
                    src={coverFor(p.slug)}
                    alt={p.title}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="h-[170px] w-full border-b-2 border-[color:var(--ink0)] object-cover"
                  />
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--ink0)]/60">
                      {p.category}
                    </p>
                    <h3 className="mt-3 font-condensed text-[26px] font-bold uppercase leading-[0.95] tracking-tight text-[color:var(--ink0)]">
                      {p.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[color:var(--ink0)]/75">
                      {p.excerpt}
                    </p>
                    <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)]/55">
                      {p.date} · {p.readTime} min · ♥ {likes[p.slug] ?? 0} ·{" "}
                      {comments[p.slug] ?? 0} com.
                    </p>
                    <span className="mt-3 text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)] underline decoration-2 underline-offset-4">
                      Citește →
                    </span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
