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
    <footer className="border-t border-black/[0.06] bg-[color:var(--carbon)]">
      <div className="mx-auto max-w-[1000px] px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-[15px] font-semibold text-foreground">Restaurant Marketing Kit</p>
            <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-foreground/60">
              1.000+ șabloane editabile pentru restaurante din România.
            </p>
          </div>

          <div>
            <p className="text-[12px] font-medium uppercase tracking-wider text-foreground/50">Navigare</p>
            <ul className="mt-3 space-y-2">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[13px] text-foreground/80 hover:text-foreground">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-medium uppercase tracking-wider text-foreground/50">Legal</p>
            <ul className="mt-3 space-y-2">
              {LEGAL.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[13px] text-foreground/80 hover:text-foreground">{l.label}</Link>
                </li>
              ))}
              <li>
                <button onClick={openConsentModal} className="text-[13px] text-foreground/80 hover:text-foreground">
                  Setări cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-black/[0.06] pt-6 text-[12px] text-foreground/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} {COMPANY.brand}. Toate drepturile rezervate.</p>
          <p>{COMPANY.name} · CUI {COMPANY.cui}</p>
        </div>
      </div>
    </footer>
  );
}
