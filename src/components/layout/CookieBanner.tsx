import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { readConsent, writeConsent, type ConsentCategories } from "@/lib/consent";
import { X } from "lucide-react";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [modal, setModal] = useState(false);
  const [prefs, setPrefs] = useState<Omit<ConsentCategories, "necessary">>({
    analytics: false,
    marketing: false,
    functional: false,
  });

  useEffect(() => {
    const existing = readConsent();
    if (!existing) {
      const t = setTimeout(() => setVisible(true), 900);
      return () => clearTimeout(t);
    }
    setPrefs({
      analytics: existing.categories.analytics,
      marketing: existing.categories.marketing,
      functional: existing.categories.functional,
    });
    const open = () => setModal(true);
    window.addEventListener("open-consent-modal", open);
    return () => window.removeEventListener("open-consent-modal", open);
  }, []);

  useEffect(() => {
    const open = () => setModal(true);
    window.addEventListener("open-consent-modal", open);
    return () => window.removeEventListener("open-consent-modal", open);
  }, []);

  const acceptAll = () => {
    writeConsent({ analytics: true, marketing: true, functional: true });
    setVisible(false);
    setModal(false);
  };
  const onlyNecessary = () => {
    writeConsent({ analytics: false, marketing: false, functional: false });
    setVisible(false);
    setModal(false);
  };
  const savePrefs = () => {
    writeConsent(prefs);
    setVisible(false);
    setModal(false);
  };

  return (
    <>
      <AnimatePresence>
        {visible && !modal && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-3 z-[60] rounded-2xl border border-[color:var(--gold)]/25 bg-carbon/95 p-5 shadow-elegant backdrop-blur-xl sm:inset-x-6 sm:bottom-6 sm:p-6"
            style={{ boxShadow: "0 30px 80px -30px rgba(0,0,0,0.9)" }}
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-4 lg:flex-row lg:items-center">
              <div className="flex-1">
                <h3 className="font-display text-lg text-cream">Respectăm intimitatea ta</h3>
                <p className="mt-1 text-sm text-cream/70">
                  Folosim cookies pentru a face site-ul mai bun și pentru statistici anonime. Poți alege ce accepți. Detalii în{" "}
                  <Link to="/cookies" className="text-gold underline underline-offset-4">Politica de cookies</Link>.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setModal(true)} className="btn-ghost-gold text-sm">Personalizează</button>
                <button onClick={onlyNecessary} className="btn-ghost-gold text-sm">Doar necesare</button>
                <button onClick={acceptAll} className="btn-gold text-sm">Acceptă toate</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-ink/80 p-4 backdrop-blur"
            onClick={() => setModal(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl rounded-3xl border border-[color:var(--gold)]/25 bg-carbon p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                aria-label="Închide"
                onClick={() => setModal(false)}
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-[color:var(--gold)]/30 text-cream hover:text-gold"
              >
                <X size={16} />
              </button>
              <h2 className="font-display text-2xl text-cream">Preferințe cookies</h2>
              <p className="mt-2 text-sm text-cream/70">
                Alege ce categorii de cookies vrei să activezi. Poți schimba oricând.
              </p>

              <div className="mt-6 space-y-3">
                <CookieRow
                  title="Strict necesare"
                  desc="Fără ele, site-ul nu funcționează (sesiune, preferință consent)."
                  checked={true}
                  disabled
                />
                <CookieRow
                  title="Funcționale"
                  desc="Rețin preferințele tale (temă, limbă)."
                  checked={prefs.functional}
                  onChange={(v) => setPrefs((p) => ({ ...p, functional: v }))}
                />
                <CookieRow
                  title="Analytics"
                  desc="Ne ajută să înțelegem cum e folosit site-ul (Google Analytics, agregat)."
                  checked={prefs.analytics}
                  onChange={(v) => setPrefs((p) => ({ ...p, analytics: v }))}
                />
                <CookieRow
                  title="Marketing"
                  desc="Personalizează reclamele pe alte platforme (Meta, TikTok — opțional)."
                  checked={prefs.marketing}
                  onChange={(v) => setPrefs((p) => ({ ...p, marketing: v }))}
                />
              </div>

              <div className="mt-8 flex flex-wrap justify-end gap-2">
                <button onClick={onlyNecessary} className="btn-ghost-gold text-sm">Doar necesare</button>
                <button onClick={savePrefs} className="btn-ghost-gold text-sm">Salvează preferințele</button>
                <button onClick={acceptAll} className="btn-gold text-sm">Acceptă toate</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function CookieRow({
  title,
  desc,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  desc: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label className={`flex items-start justify-between gap-4 rounded-2xl border border-[color:var(--gold)]/15 bg-ink/60 p-4 ${disabled ? "opacity-70" : "cursor-pointer hover:border-[color:var(--gold)]/40"}`}>
      <div>
        <p className="font-medium text-cream">{title}</p>
        <p className="mt-1 text-sm text-cream/60">{desc}</p>
      </div>
      <span
        role="switch"
        aria-checked={checked}
        className={`relative mt-1 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-[color:var(--gold)]" : "bg-white/10"
        }`}
        onClick={() => !disabled && onChange?.(!checked)}
      >
        <span
          className={`inline-block h-5 w-5 rounded-full bg-ink shadow transition-transform ${
            checked ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </span>
    </label>
  );
}
