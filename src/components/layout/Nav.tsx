import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { to: "/", label: "Acasă" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b-2 transition-all duration-300 ${
        scrolled
          ? "border-[color:var(--ink0)] bg-[color:var(--paper)]/95 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <Link
          to="/"
          className="font-condensed text-[22px] font-bold uppercase tracking-tight text-[color:var(--ink0)]"
        >
          Restaurant<span style={{ color: "var(--pop-red)" }}>Kit</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)]/70 transition-colors hover:text-[color:var(--ink0)]"
              activeProps={{ className: "text-[color:var(--ink0)]" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/"
            hash="preturi"
            className="hard-card-sm bg-[color:var(--pop-red)] px-5 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--paper)] transition-transform hover:-translate-y-0.5"
          >
            Cumpără
          </Link>
        </nav>

        <button
          aria-label="Meniu"
          className="grid h-10 w-10 place-items-center rounded-full border-2 border-[color:var(--ink0)] text-[color:var(--ink0)] md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t-2 border-[color:var(--ink0)] bg-[color:var(--paper)] md:hidden">
          <nav className="mx-auto flex max-w-[1200px] flex-col gap-3 px-6 py-5">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="font-condensed text-[28px] font-bold uppercase text-[color:var(--ink0)]"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/"
              hash="preturi"
              onClick={() => setOpen(false)}
              className="hard-card-sm mt-3 inline-flex justify-center bg-[color:var(--pop-red)] px-4 py-3 text-[13px] font-bold uppercase tracking-wide text-[color:var(--paper)]"
            >
              Cumpără kit-ul
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
