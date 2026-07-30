import { Link } from "@tanstack/react-router";
import { openConsentModal } from "@/lib/consent";
import { COMPANY } from "@/lib/shopify";

const LINKS = [
  { to: "/", label: "Acasă" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const LEGAL = [
  { to: "/termeni", label: "Termeni" },
  { to: "/confidentialitate", label: "Confidențialitate" },
  { to: "/cookies", label: "Cookies" },
  { to: "/retur", label: "Retur" },
  { to: "/anpc", label: "ANPC" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t-2 border-[color:var(--ink0)] bg-[color:var(--ink0)] text-[color:var(--paper)]">
      <div className="overflow-hidden border-b-2 border-[color:var(--paper)]/15 py-6">
        <div className="marquee flex w-max items-center gap-10">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="font-condensed text-[42px] font-bold uppercase leading-none tracking-tight text-[color:var(--paper)]/25"
            >
              VINDEM MARKETING PENTRU HORECA{" "}
              <span style={{ color: "var(--pop-red)" }}>✳</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1150px] px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-condensed text-[26px] font-bold uppercase">
              Restaurant<span style={{ color: "var(--pop-red)" }}>Kit</span>
            </p>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-[color:var(--paper)]/60">
              1.000+ creații de marketing gata făcute pentru restaurantele din România.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--pop-lime)]">
              Navigare
            </p>
            <ul className="mt-3 space-y-2">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[13px] text-[color:var(--paper)]/75 hover:text-[color:var(--paper)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--pop-lime)]">
              Legal
            </p>
            <ul className="mt-3 space-y-2">
              {LEGAL.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[13px] text-[color:var(--paper)]/75 hover:text-[color:var(--paper)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={openConsentModal}
                  className="text-[13px] text-[color:var(--paper)]/75 hover:text-[color:var(--paper)]"
                >
                  Setări cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[color:var(--paper)]/15 pt-6 text-[12px] text-[color:var(--paper)]/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} {COMPANY.brand}. Toate drepturile rezervate.</p>
          <p>{COMPANY.name} · CUI {COMPANY.cui}</p>
        </div>
      </div>
    </footer>
  );
}
