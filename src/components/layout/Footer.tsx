import { Link } from "@tanstack/react-router";
import { openConsentModal } from "@/lib/consent";
import { COMPANY } from "@/lib/shopify";

const COLS: { num: string; title: string; links: { to: string; label: string }[] }[] = [
  {
    num: "01",
    title: "Produs",
    links: [
      { to: "/ce-include", label: "Ce include" },
      { to: "/preturi", label: "Prețuri" },
      { to: "/demo", label: "Demo & mostre" },
      { to: "/faq", label: "Întrebări frecvente" },
    ],
  },
  {
    num: "02",
    title: "Companie",
    links: [
      { to: "/despre", label: "Despre noi" },
      { to: "/blog", label: "Jurnal" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    num: "03",
    title: "Legal",
    links: [
      { to: "/termeni", label: "Termeni și condiții" },
      { to: "/confidentialitate", label: "Confidențialitate (GDPR)" },
      { to: "/cookies", label: "Politica de cookies" },
      { to: "/retur", label: "Politica de retur" },
      { to: "/anpc", label: "ANPC & SAL" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-[color:var(--gold)]/15 bg-ink">
      {/* Massive editorial wordmark */}
      <div className="mx-auto max-w-[1400px] px-6 pt-24 lg:px-10">
        <div className="flex items-baseline justify-between border-b border-[color:var(--gold)]/15 pb-8">
          <span className="font-num text-[10px] uppercase tracking-[0.35em] text-gold">
            — Colofon · {year}
          </span>
          <span className="font-num text-[10px] uppercase tracking-[0.35em] text-cream/50">
            București · România
          </span>
        </div>

        <h2 className="mt-10 font-condensed text-[16vw] uppercase leading-[0.85] tracking-[-0.02em] text-cream/95 sm:text-[14vw]">
          Restaurant
          <br />
          <span className="italic text-gold" style={{ fontFamily: "var(--font-display)", fontWeight: 300 }}>
            Marketing Kit
          </span>
        </h2>
      </div>

      {/* Grid */}
      <div className="mx-auto mt-24 grid max-w-[1400px] gap-16 px-6 pb-16 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <p className="font-num text-[10px] uppercase tracking-[0.35em] text-gold">— Studio</p>
          <p className="mt-6 max-w-md font-display text-2xl leading-snug text-cream/90">
            Materiale de marketing pentru restaurante, cafenele și baruri.{" "}
            <span className="italic text-cream/60">Un an întreg, o singură plată.</span>
          </p>
          <div className="mt-10 space-y-1 font-num text-[11px] uppercase tracking-[0.2em] text-cream/50">
            <p>{COMPANY.name}</p>
            <p>CUI {COMPANY.cui} · {COMPANY.regCom}</p>
            <p>{COMPANY.address}</p>
            <p className="pt-2 text-cream/70">
              <a href={`mailto:${COMPANY.email}`} className="hover:text-gold">{COMPANY.email}</a>
              {" · "}
              <a href={`tel:${COMPANY.phone}`} className="hover:text-gold">{COMPANY.phone}</a>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 lg:col-span-7">
          {COLS.map((col) => (
            <div key={col.title}>
              <div className="flex items-baseline gap-3 border-b border-[color:var(--gold)]/15 pb-3">
                <span className="font-num text-[10px] text-gold">{col.num}</span>
                <span className="font-condensed text-[13px] uppercase tracking-[0.2em] text-cream">
                  {col.title}
                </span>
              </div>
              <ul className="mt-6 space-y-3">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group inline-flex items-baseline gap-2 text-sm text-cream/70 transition-colors hover:text-gold"
                    >
                      <span className="font-num text-[9px] text-gold/60 opacity-0 transition-opacity group-hover:opacity-100">
                        →
                      </span>
                      {l.label}
                    </Link>
                  </li>
                ))}
                {col.title === "Legal" && (
                  <li>
                    <button
                      onClick={openConsentModal}
                      className="group inline-flex items-baseline gap-2 text-sm text-cream/70 hover:text-gold"
                    >
                      <span className="font-num text-[9px] text-gold/60 opacity-0 transition-opacity group-hover:opacity-100">
                        →
                      </span>
                      Setări cookies
                    </button>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[color:var(--gold)]/15">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-3 px-6 py-6 font-num text-[10px] uppercase tracking-[0.25em] text-cream/50 lg:flex-row lg:items-center lg:px-10">
          <p>© {year} {COMPANY.brand} — Toate drepturile rezervate</p>
          <p>Plată securizată Shopify · Livrare instant · Facturare cu TVA</p>
        </div>
      </div>
    </footer>
  );
}
