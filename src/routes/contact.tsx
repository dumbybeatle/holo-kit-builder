import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { FadeUp } from "@/components/motion/FadeUp";
import { COMPANY } from "@/lib/shopify";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Contact — Restaurant Marketing Kit RO" },
      { name: "description", content: "Contactează-ne pentru întrebări despre pachet, licență sau suport. Răspundem în 24h." },
      { property: "og:title", content: "Contact" },
      { property: "og:description", content: "Suntem aici pentru întrebările tale." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function Page() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("loading");
    try {
      const res = await fetch("/api/public/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: String(data.get("email") ?? ""),
          name: String(data.get("name") ?? ""),
          source: `contact-form: ${String(data.get("message") ?? "").slice(0, 200)}`,
        }),
      });
      setStatus(res.ok ? "done" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <PageShell>
      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Contact</p>
            <h1 className="mt-4 font-display text-5xl text-cream">Hai să vorbim.</h1>
            <p className="mt-4 text-cream/70">Răspundem în maxim 24h în zilele lucrătoare. Pentru urgențe, sună-ne direct.</p>

            <div className="mt-10 space-y-5 text-sm">
              <Info icon={Mail} label="Email" value={COMPANY.email} />
              <Info icon={Phone} label="Telefon" value={COMPANY.phone} />
              <Info icon={MapPin} label="Sediu" value={COMPANY.address} />
            </div>

            <div className="mt-10 rounded-2xl border border-[color:var(--gold)]/15 bg-carbon p-5 text-xs text-muted-warm">
              <p>{COMPANY.name}</p>
              <p>CUI {COMPANY.cui} · {COMPANY.regCom}</p>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <form onSubmit={submit} className="rounded-3xl border border-[color:var(--gold)]/20 bg-carbon p-8">
              <div className="space-y-4">
                <Field label="Nume">
                  <input name="name" required maxLength={100} className={inputClass} />
                </Field>
                <Field label="Email">
                  <input name="email" type="email" required maxLength={255} className={inputClass} />
                </Field>
                <Field label="Mesaj">
                  <textarea name="message" required maxLength={1000} rows={5} className={inputClass} />
                </Field>
              </div>
              <button type="submit" disabled={status === "loading"} className="btn-gold mt-6 w-full justify-center">
                {status === "loading" ? "Se trimite..." : status === "done" ? "Trimis ✓" : "Trimite mesajul"}
              </button>
              {status === "error" && (
                <p className="mt-4 text-sm text-destructive">Ceva n-a mers. Scrie-ne direct pe email.</p>
              )}
            </form>
          </FadeUp>
        </div>
      </section>
    </PageShell>
  );
}

const inputClass = "w-full rounded-xl border border-[color:var(--gold)]/20 bg-ink px-4 py-3 text-sm text-cream placeholder:text-muted-warm focus:border-gold focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-muted-warm">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function Info({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[color:var(--gold)]/30 text-gold">
        <Icon size={16} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-warm">{label}</p>
        <p className="text-cream">{value}</p>
      </div>
    </div>
  );
}
