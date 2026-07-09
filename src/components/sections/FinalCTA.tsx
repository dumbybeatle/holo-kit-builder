import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { FadeUp } from "@/components/motion/FadeUp";
import { Mail, Loader2, Check } from "lucide-react";

export function FinalCTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/public/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "landing-cta" }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="relative overflow-hidden py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(600px 300px at 50% 50%, color-mix(in oklab, var(--gold) 18%, transparent), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <FadeUp>
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-6xl">
            Gata să oprești <em className="gold-text not-italic">bătaia de cap</em> cu marketingul?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-cream/70">
            Primești pe email 5 șabloane gratuite (meniu, story, flyer) ca să vezi calitatea înainte să cumperi.
          </p>

          <form onSubmit={submit} className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-warm" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="numele@restaurantultau.ro"
                className="h-12 w-full rounded-full border border-[color:var(--gold)]/25 bg-ink pl-11 pr-4 text-sm text-cream placeholder:text-muted-warm focus:border-gold focus:outline-none"
              />
            </div>
            <button type="submit" disabled={status === "loading" || status === "done"} className="btn-gold shrink-0">
              {status === "loading" ? <Loader2 size={16} className="animate-spin" /> : status === "done" ? <Check size={16} /> : "Trimite-mi mostrele"}
            </button>
          </form>
          {status === "done" && (
            <p className="mt-4 text-sm text-gold">Mulțumim! Verifică email-ul în următoarele minute.</p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm text-destructive">A apărut o eroare. Încearcă din nou sau scrie-ne direct.</p>
          )}

          <p className="mt-8 text-xs text-muted-warm">
            Prin trimitere accepți{" "}
            <Link to="/confidentialitate" className="underline underline-offset-4 hover:text-gold">Politica de confidențialitate</Link>.
          </p>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <Link to="/preturi" className="btn-gold gold-pulse">Vezi pachetele</Link>
            <Link to="/demo" className="btn-ghost-gold">Vezi mostre</Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
