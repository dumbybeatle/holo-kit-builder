import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/PageShell";

export function LegalPage({ eyebrow, title, updated, children }: {
  eyebrow: string; title: string; updated: string; children: ReactNode;
}) {
  return (
    <PageShell>
      <section className="bg-background pt-20 pb-24 sm:pt-28">
        <div className="mx-auto max-w-[720px] px-6">
          <p className="text-[13px] font-medium text-[color:var(--accent)]">{eyebrow}</p>
          <h1 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[52px]">{title}</h1>
          <p className="mt-3 text-[13px] text-foreground/50">Actualizat: {updated}</p>

          <div className="mt-12 space-y-5 text-[16px] leading-[1.7] text-foreground/80 [&_h2]:mt-10 [&_h2]:text-[22px] [&_h2]:font-semibold [&_h2]:text-foreground [&_h3]:mt-6 [&_h3]:text-[18px] [&_h3]:font-semibold [&_h3]:text-foreground [&_ul]:list-disc [&_ul]:pl-6 [&_ul_li]:mt-1 [&_a]:text-[color:var(--accent)] [&_a]:underline [&_a]:underline-offset-2">
            {children}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
