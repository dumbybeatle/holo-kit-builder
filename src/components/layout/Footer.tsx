import { Link } from "@tanstack/react-router";
import { openConsentModal } from "@/lib/consent";
import { COMPANY } from "@/lib/shopify";

export function Footer() {
  return (
    <footer className="relative border-t border-[color:var(--gold)]/10 bg-carbon">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-5 lg:px-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[color:var(--gold)]/40 font-display text-[color:var(--gold)]">R</span>
            <span className="text-sm font-medium text-cream">
              Restaurant <span className="text-gold">Marketing Kit</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-warm">
            Un an întreg de materiale de marketing pentru restaurante, cafenele și baruri din România. Peste 1.000 de fișiere editabile, livrate instant după plată.
          </p>
          <p className="mt-6 text-xs text-muted-warm">
            {COMPANY.name} · CUI {COMPANY.cui} · {COMPANY.regCom}<br />
            {COMPANY.address}<br />
            {COMPANY.email} · {COMPANY.phone}
          </p>
        </div>

        <FooterCol title="Produs" links={[
          { to: "/ce-include", label: "Ce include" },
          { to: "/preturi", label: "Prețuri" },
          { to: "/demo", label: "Demo & mostre" },
          { to: "/faq", label: "Întrebări frecvente" },
        ]} />

        <FooterCol title="Companie" links={[
          { to: "/despre", label: "Despre noi" },
          { to: "/blog", label: "Blog" },
          { to: "/contact", label: "Contact" },
        ]} />

        <div>
          <h4 className="mb-4 font-display text-sm uppercase tracking-widest text-gold">Legal</h4>
          <ul className="space-y-3 text-sm text-cream/70">
            <li><Link to="/termeni" className="hover:text-gold">Termeni și condiții</Link></li>
            <li><Link to="/confidentialitate" className="hover:text-gold">Confidențialitate (GDPR)</Link></li>
            <li><Link to="/cookies" className="hover:text-gold">Politica de cookies</Link></li>
            <li><Link to="/retur" className="hover:text-gold">Politica de retur</Link></li>
            <li><Link to="/anpc" className="hover:text-gold">ANPC & SAL</Link></li>
            <li>
              <button onClick={openConsentModal} className="text-cream/70 hover:text-gold">
                Setări cookies
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[color:var(--gold)]/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-muted-warm lg:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} {COMPANY.brand}. Toate drepturile rezervate.</p>
          <p>Plată securizată prin Shopify · Livrare instant · Facturare cu TVA</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="mb-4 font-display text-sm uppercase tracking-widest text-gold">{title}</h4>
      <ul className="space-y-3 text-sm text-cream/70">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="hover:text-gold">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
