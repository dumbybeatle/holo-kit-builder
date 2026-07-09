import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { FadeUp } from "@/components/motion/FadeUp";

export function LegalPage({ eyebrow, title, updated, children }: {
  eyebrow: string; title: string; updated: string; children: ReactNode;
}) {
  return (
    <PageShell>
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl leading-tight text-cream sm:text-5xl">{title}</h1>
            <p className="mt-3 text-xs uppercase tracking-widest text-muted-warm">Actualizat: {updated}</p>
          </FadeUp>
          <FadeUp delay={0.05} className="mt-12 space-y-6 text-[15px] leading-relaxed text-cream/80 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-cream [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-xl [&_h3]:text-gold [&_ul]:list-disc [&_ul]:pl-6 [&_ul_li]:mt-1 [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-4">
            {children}
          </FadeUp>
        </div>
      </section>
    </PageShell>
  );
}
