import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Loader2, Check, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { COMPANY } from "@/lib/shopify";

export const Route = createFileRoute("/contact")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Contact — Restaurant Marketing Kit RO" },
      { name: "description", content: "Scrie-ne. Răspundem în 24h în zilele lucrătoare. Studio deschis pentru restaurante care vor ceva făcut cu grijă." },
      { property: "og:title", content: "Contact" },
      { property: "og:description", content: "Studio deschis. Răspuns în 24h." },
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
          source: `contact-form · ${String(data.get("subject") ?? "general")} · ${String(data.get("message") ?? "").slice(0, 400)}`,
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
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-ink pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-cream/40">
              <span className="font-num text-gold">04</span>
              <span className="h-px w-6 bg-cream/30" />
              CONTACT
            </div>
            <h1 className="mt-10 font-condensed text-[80px] font-medium uppercase leading-[0.88] tracking-[-0.02em] text-cream lg:text-[180px]">
              Scrie-ne
              <br />
              <span className="italic font-display font-normal normal-case text-cream/60">
                un rând.
              </span>
            </h1>
            <p className="mt-10 max-w-xl font-display text-[22px] italic leading-[1.4] text-cream/70 lg:text-[28px]">
              Răspundem în 24h în zilele lucrătoare.
              <span className="text-cream/40"> Fără scripturi, fără chatbot — un om care înțelege ospitalitatea.</span>
            </p>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto h-px max-w-[1400px] bg-cream/10" />

      {/* ============ FORM + INFO ============ */}
      <section className="bg-ink py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-20 lg:grid-cols-12 lg:gap-24">
            {/* Left: info */}
            <motion.aside
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-cream/40">
                <span className="font-num text-gold">A</span>
                <span className="h-px w-6 bg-cream/30" />
                COORDONATE
              </div>
              <h2 className="mt-6 font-condensed text-[42px] font-medium uppercase leading-[0.95] tracking-[-0.01em] text-cream lg:text-[56px]">
                Studio<br />deschis.
              </h2>

              <div className="mt-14 space-y-8">
                <Row icon={Mail} label="Email" value={COMPANY.email} href={`mailto:${COMPANY.email}`} />
                <Row icon={Phone} label="Telefon" value={COMPANY.phone} href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} />
                <Row icon={MapPin} label="Sediu" value={COMPANY.address} />
              </div>

              <div className="mt-16 border-t border-cream/15 pt-8">
                <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-cream/40">
                  Date companie
                </p>
                <div className="mt-5 space-y-1.5 font-display text-[15px] italic text-cream/70">
                  <p className="text-cream not-italic font-sans text-[13px] uppercase tracking-[0.15em]">{COMPANY.name}</p>
                  <p>CUI {COMPANY.cui}</p>
                  <p>{COMPANY.regCom}</p>
                </div>
              </div>

              <div className="mt-16 flex flex-col gap-4">
                <Link
                  to="/faq"
                  className="group inline-flex items-center justify-between border-b border-cream/25 pb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-cream transition-all hover:border-cream"
                >
                  Întrebări frecvente
                  <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/preturi"
                  className="group inline-flex items-center justify-between border-b border-cream/15 pb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-cream/70 transition-all hover:border-cream hover:text-cream"
                >
                  Vezi cele trei ediții
                  <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.aside>

            {/* Right: form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-cream/40">
                <span className="font-num text-gold">B</span>
                <span className="h-px w-6 bg-cream/30" />
                FORMULAR
              </div>

              <form onSubmit={submit} className="mt-8 space-y-10">
                <FieldLine label="Nume" name="name" required maxLength={100} placeholder="Andrei Popescu" />
                <FieldLine label="Email" name="email" type="email" required maxLength={255} placeholder="andrei@restaurantultau.ro" />
                <FieldLine label="Subiect" name="subject" placeholder="Vreau pachetul Pro pentru două locații" />
                <FieldArea label="Mesaj" name="message" required maxLength={1000} placeholder="Spune-ne despre restaurantul tău — capacitate, tip de bucătărie, ce vrei să obții." />

                <div className="flex flex-col gap-6 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-[10px] uppercase tracking-[0.3em] text-cream/35">
                    Prin trimitere accepți{" "}
                    <Link to="/confidentialitate" className="text-cream/60 underline underline-offset-4 hover:text-cream">
                      Politica de confidențialitate
                    </Link>
                  </p>
                  <button
                    type="submit"
                    disabled={status === "loading" || status === "done"}
                    className="group inline-flex items-center gap-3 self-start border border-cream/30 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-cream transition-all hover:border-cream hover:bg-cream hover:text-ink disabled:opacity-50 sm:self-auto"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 size={14} className="animate-spin" /> Se trimite
                      </>
                    ) : status === "done" ? (
                      <>
                        <Check size={14} /> Trimis
                      </>
                    ) : (
                      <>
                        Trimite mesajul
                        <span className="transition-transform group-hover:translate-x-1">→</span>
                      </>
                    )}
                  </button>
                </div>

                {status === "done" && (
                  <p className="border-t border-cream/15 pt-6 font-display text-[18px] italic text-cream/70">
                    Mulțumim — mesajul e la noi. Revenim în 24h.
                  </p>
                )}
                {status === "error" && (
                  <p className="border-t border-destructive/40 pt-6 text-[11px] uppercase tracking-[0.3em] text-destructive">
                    Ceva n-a mers. Scrie-ne direct pe {COMPANY.email}
                  </p>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ CLOSING LINE ============ */}
      <section className="border-t border-cream/10 bg-ink py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl font-display text-[32px] italic leading-[1.25] text-cream/80 lg:text-[52px]"
          >
            „Cele mai bune proiecte încep cu un email scurt.
            <span className="text-cream/40"> Trimite-l pe al tău.”</span>
          </motion.p>
        </div>
      </section>
    </PageShell>
  );
}

function Row({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="group flex items-start gap-6 border-b border-cream/10 pb-6 transition-colors hover:border-cream/40">
      <Icon size={16} className="mt-1 shrink-0 text-gold" strokeWidth={1.5} />
      <div className="flex-1">
        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-cream/40">{label}</p>
        <p className="mt-2 font-display text-[22px] italic text-cream transition-colors group-hover:text-gold lg:text-[26px]">
          {value}
        </p>
      </div>
      {href && (
        <ArrowUpRight
          size={18}
          className="mt-1 shrink-0 text-cream/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cream"
        />
      )}
    </div>
  );
  return href ? <a href={href}>{content}</a> : <div>{content}</div>;
}

function FieldLine({
  label,
  name,
  type = "text",
  required,
  maxLength,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  placeholder?: string;
}) {
  return (
    <label className="block border-b border-cream/20 pb-4 transition-colors focus-within:border-cream">
      <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-cream/50">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        maxLength={maxLength}
        placeholder={placeholder}
        className="mt-3 w-full bg-transparent font-display text-[22px] italic text-cream placeholder:text-cream/25 focus:outline-none lg:text-[26px]"
      />
    </label>
  );
}

function FieldArea({
  label,
  name,
  required,
  maxLength,
  placeholder,
}: {
  label: string;
  name: string;
  required?: boolean;
  maxLength?: number;
  placeholder?: string;
}) {
  return (
    <label className="block border-b border-cream/20 pb-4 transition-colors focus-within:border-cream">
      <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-cream/50">{label}</span>
      <textarea
        name={name}
        required={required}
        maxLength={maxLength}
        rows={5}
        placeholder={placeholder}
        className="mt-3 w-full resize-none bg-transparent font-display text-[20px] italic leading-[1.5] text-cream placeholder:text-cream/25 focus:outline-none lg:text-[22px]"
      />
    </label>
  );
}
