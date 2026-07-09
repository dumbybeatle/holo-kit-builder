import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { to: "/ce-include", label: "Ce include" },
  { to: "/preturi", label: "Prețuri" },
  { to: "/demo", label: "Demo" },
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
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
        scrolled
          ? "border-b border-[color:var(--gold)]/10 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
      style={{
        background: scrolled ? "color-mix(in oklab, var(--ink) 75%, transparent)" : "transparent",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-[color:var(--gold)]/40 font-display text-[color:var(--gold)] transition-all group-hover:border-[color:var(--gold)] group-hover:shadow-[0_0_20px_var(--gold)]">
            R
          </span>
          <span className="hidden text-sm font-medium tracking-wide text-cream sm:block">
            Restaurant <span className="text-gold">Marketing Kit</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="group relative px-4 py-2 text-sm text-cream/80 transition-colors hover:text-cream"
              activeProps={{ className: "text-cream" }}
            >
              {l.label}
              <span className="pointer-events-none absolute inset-x-4 -bottom-0.5 h-px scale-x-0 bg-gradient-to-r from-transparent via-[color:var(--gold)] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/preturi" className="btn-gold hidden text-sm lg:inline-flex">
            Cumpără acum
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
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm text-cream/80"
              >
                {l.label}
              </Link>
            ))}
            <Link to="/preturi" onClick={() => setOpen(false)} className="btn-gold mt-3 self-start text-sm">
              Cumpără acum
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
