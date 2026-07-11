import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Loader2, Check } from "lucide-react";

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
    <section className="relative overflow-hidden bg-ink py-28 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-cream/40">
              <span className="h-px w-6 bg-cream/30" />
              COLOFON
            </div>
            <h2 className="mt-8 font-condensed text-[72px] font-medium uppercase leading-[0.9] tracking-[-0.02em] text-cream lg:text-[140px]">
              Ești
              <br />
              gata?
            </h2>
            <p className="mt-10 max-w-md font-display text-[22px] italic leading-[1.4] text-cream/70 lg:text-[28px]">
              Cinci șabloane trimise pe email — meniu, story, flyer.
              <span className="text-cream/40"> Fără cost. Ca să vezi calitatea înainte.</span>
            </p>
          </div>

          <div className="lg:col-span-5 lg:pt-8">
            <form onSubmit={submit} className="border-b border-cream/25 pb-5">
              <label className="block text-[10px] font-medium uppercase tracking-[0.35em] text-cream/50">
                Email
              </label>
              <div className="mt-4 flex items-center gap-4">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="numele@restaurantultau.ro"
                  className="flex-1 bg-transparent font-display text-[22px] italic text-cream placeholder:text-cream/25 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "loading" || status === "done"}
                  className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.3em] text-cream transition-colors hover:text-cream/60 disabled:opacity-50"
                >
                  {status === "loading" ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : status === "done" ? (
                    <Check size={16} />
                  ) : (
                    "Trimite →"
                  )}
                </button>
              </div>
            </form>

            {status === "done" && (
              <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-cream/70">
                Mulțumim — verifică inbox-ul.
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-destructive">
                Eroare. Încearcă din nou.
              </p>
            )}

            <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-cream/35">
              Prin trimitere accepți{" "}
              <Link to="/confidentialitate" className="text-cream/60 underline underline-offset-4 hover:text-cream">
                Politica de confidențialitate
              </Link>
            </p>

            <div className="mt-16 flex flex-col gap-4">
              <Link
                to="/preturi"
                className="group inline-flex items-center justify-between border-b border-cream/25 pb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-cream transition-all hover:border-cream"
              >
                Vezi cele trei ediții
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/demo"
                className="group inline-flex items-center justify-between border-b border-cream/15 pb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-cream/70 transition-all hover:border-cream hover:text-cream"
              >
                Vezi mostre & demo
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
