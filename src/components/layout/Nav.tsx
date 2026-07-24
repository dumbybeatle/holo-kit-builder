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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-black/[0.06] backdrop-blur-xl" : "border-b border-transparent"
      }`}
      style={{
        background: scrolled ? "rgba(251,251,253,0.72)" : "rgba(251,251,253,0)",
      }}
    >
      <div className="mx-auto flex h-14 max-w-[1000px] items-center justify-between px-6">
        <Link to="/" className="text-[15px] font-semibold tracking-tight text-foreground">
          Restaurant Marketing Kit
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-[13px] text-foreground/80 transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="#preturi"
            className="rounded-full bg-foreground px-4 py-1.5 text-[13px] font-medium text-background transition-opacity hover:opacity-90"
          >
            Cumpără
          </a>
        </nav>

        <button
          aria-label="Meniu"
          className="grid h-9 w-9 place-items-center rounded-full text-foreground md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black/[0.06] bg-background/95 backdrop-blur-xl md:hidden">
          <nav className="mx-auto flex max-w-[1000px] flex-col px-6 py-4">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="border-b border-black/[0.06] py-4 text-[15px] text-foreground"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="#preturi"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex justify-center rounded-full bg-foreground px-4 py-3 text-[14px] font-medium text-background"
            >
              Cumpără kit-ul
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
