import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Loader2, Check, Mail, Phone, MapPin } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { COMPANY } from "@/lib/shopify";

export const Route = createFileRoute("/contact")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Contact — Restaurant Marketing Kit" },
      { name: "description", content: "Scrie-ne. Răspundem în 24h în zilele lucrătoare." },
      { property: "og:title", content: "Contact" },
      { property: "og:description", content: "Răspundem în 24h." },
      { property: "og:type", content: "website" },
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
          source: `contact-form · ${String(data.get("message") ?? "").slice(0, 400)}`,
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
      <section className="bg-background pt-20 pb-16 sm:pt-28">
        <div className="mx-auto max-w-[760px] px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[13px] font-medium text-[color:var(--accent)]"
          >
            Contact
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-3 text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[64px]"
          >
            Scrie-ne un rând.
          </motion.h1>
          <p className="mx-auto mt-5 max-w-[520px] text-[17px] leading-relaxed text-foreground/60">
            Răspundem în 24h în zilele lucrătoare. Fără scripturi, fără chatbot — un om care înțelege ospitalitatea.
          </p>
        </div>
      </section>

      <section className="bg-background pb-24 sm:pb-32">
        <div className="mx-auto grid max-w-[1000px] gap-12 px-6 md:grid-cols-[1fr_1.2fr] md:gap-16">
          {/* Info */}
          <aside className="space-y-6">
            <InfoRow icon={Mail} label="Email" value={COMPANY.email} href={`mailto:${COMPANY.email}`} />
            <InfoRow icon={Phone} label="Telefon" value={COMPANY.phone} href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} />
            <InfoRow icon={MapPin} label="Sediu" value={COMPANY.address} />

            <div className="rounded-3xl bg-[color:var(--carbon)] p-6 text-[13px] text-foreground/70">
              <p className="font-medium text-foreground">{COMPANY.name}</p>
              <p className="mt-1">CUI {COMPANY.cui}</p>
              <p>{COMPANY.regCom}</p>
            </div>
          </aside>

          {/* Form */}
          <form onSubmit={submit} className="rounded-3xl bg-[color:var(--carbon)] p-8 sm:p-10">
            <div className="space-y-5">
              <Field label="Nume" name="name" required maxLength={100} />
              <Field label="Email" name="email" type="email" required maxLength={255} />
              <Area label="Mesaj" name="message" required maxLength={1000} />
            </div>

            <button
              type="submit"
              disabled={status === "loading" || status === "done"}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] px-6 py-3 text-[15px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {status === "loading" ? (<><Loader2 size={16} className="animate-spin" /> Se trimite</>) :
                status === "done" ? (<><Check size={16} /> Trimis</>) : "Trimite mesajul"}
            </button>

            {status === "done" && (
              <p className="mt-5 text-[13px] text-foreground/70">Mulțumim — revenim în 24h.</p>
            )}
            {status === "error" && (
              <p className="mt-5 text-[13px] text-destructive">
                Ceva n-a mers. Scrie-ne direct pe {COMPANY.email}
              </p>
            )}

            <p className="mt-6 text-[12px] text-foreground/50">
              Prin trimitere accepți{" "}
              <Link to="/confidentialitate" className="text-[color:var(--accent)] hover:underline">
                Politica de confidențialitate
              </Link>.
            </p>
          </form>
        </div>
      </section>
    </PageShell>
  );
}

function InfoRow({ icon: Icon, label, value, href }: {
  icon: typeof Mail; label: string; value: string; href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-2xl bg-[color:var(--carbon)] p-5 transition-colors hover:bg-black/[0.05]">
      <Icon size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[color:var(--accent)]" />
      <div>
        <p className="text-[12px] font-medium uppercase tracking-wider text-foreground/50">{label}</p>
        <p className="mt-1 text-[15px] text-foreground">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href}>{content}</a> : <div>{content}</div>;
}

function Field({ label, name, type = "text", required, maxLength }: {
  label: string; name: string; type?: string; required?: boolean; maxLength?: number;
}) {
  return (
    <label className="block">
      <span className="text-[12px] font-medium uppercase tracking-wider text-foreground/60">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        maxLength={maxLength}
        className="mt-2 w-full rounded-xl border border-black/[0.08] bg-white px-4 py-3 text-[15px] text-foreground placeholder:text-foreground/40 focus:border-[color:var(--accent)] focus:outline-none"
      />
    </label>
  );
}

function Area({ label, name, required, maxLength }: {
  label: string; name: string; required?: boolean; maxLength?: number;
}) {
  return (
    <label className="block">
      <span className="text-[12px] font-medium uppercase tracking-wider text-foreground/60">{label}</span>
      <textarea
        name={name}
        required={required}
        maxLength={maxLength}
        rows={5}
        className="mt-2 w-full resize-none rounded-xl border border-black/[0.08] bg-white px-4 py-3 text-[15px] text-foreground placeholder:text-foreground/40 focus:border-[color:var(--accent)] focus:outline-none"
      />
    </label>
  );
}
