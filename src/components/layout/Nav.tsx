import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { to: "/ce-include", label: "Ce include", num: "01" },
  { to: "/preturi", label: "Prețuri", num: "02" },
  { to: "/demo", label: "Demo", num: "03" },
  { to: "/blog", label: "Jurnal", num: "04" },
  { to: "/faq", label: "FAQ", num: "05" },
  { to: "/contact", label: "Contact", num: "06" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-[color:var(--gold)]/10 backdrop-blur-2xl" : "border-b border-transparent"
      }`}
      style={{
        background: scrolled ? "color-mix(in oklab, var(--ink) 82%, transparent)" : "transparent",
      }}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-10">
        <Link to="/" className="group flex items-baseline gap-3">
          <span className="font-num text-[10px] uppercase tracking-[0.3em] text-gold">RMK</span>
          <span className="hidden font-condensed text-[15px] uppercase tracking-[0.18em] text-cream sm:block">
            Restaurant <span className="text-gold">Marketing Kit</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="group relative flex items-baseline gap-1.5 py-2"
              activeProps={{ className: "text-cream" }}
            >
              <span className="font-num text-[9px] text-gold/70">{l.num}</span>
              <span className="font-condensed text-[13px] uppercase tracking-[0.15em] text-cream/70 transition-colors group-hover:text-gold">
                {l.label}
              </span>
              <span className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/preturi"
            className="group hidden items-baseline gap-2 lg:inline-flex"
          >
            <span className="font-num text-[9px] uppercase tracking-[0.25em] text-gold">→</span>
            <span className="font-condensed text-[13px] uppercase tracking-[0.18em] text-cream group-hover:text-gold">
              Comandă
            </span>
          </Link>
          <button
            aria-label="Meniu"
            className="grid h-10 w-10 place-items-center rounded-full border border-[color:var(--gold)]/30 text-cream lg:hidden"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[color:var(--gold)]/10 bg-ink/95 backdrop-blur-xl lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-6">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-3 border-b border-[color:var(--gold)]/10 py-4"
              >
                <span className="font-num text-[10px] text-gold">{l.num}</span>
                <span className="font-condensed text-base uppercase tracking-[0.15em] text-cream">
                  {l.label}
                </span>
              </Link>
            ))}
            <Link
              to="/preturi"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-baseline gap-2"
            >
              <span className="font-num text-[10px] text-gold">→</span>
              <span className="font-condensed text-base uppercase tracking-[0.18em] text-gold">
                Comandă acum
              </span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
