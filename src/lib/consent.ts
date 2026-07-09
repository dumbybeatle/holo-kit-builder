import { useEffect, useState } from "react";

export type ConsentCategories = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
};

export type Consent = {
  categories: ConsentCategories;
  timestamp: number;
  version: 1;
};

const KEY = "cookie-consent-v1";

const DEFAULTS: ConsentCategories = {
  necessary: true,
  analytics: false,
  marketing: false,
  functional: false,
};

export function readConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Consent;
  } catch {
    return null;
  }
}

export function writeConsent(categories: Partial<ConsentCategories>) {
  if (typeof window === "undefined") return;
  const value: Consent = {
    categories: { ...DEFAULTS, ...categories, necessary: true },
    timestamp: Date.now(),
    version: 1,
  };
  window.localStorage.setItem(KEY, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("consent-change", { detail: value }));
}

export function clearConsent() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new CustomEvent("consent-change", { detail: null }));
}

export function useConsent() {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setConsent(readConsent());
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<Consent | null>).detail;
      setConsent(detail);
    };
    window.addEventListener("consent-change", handler);
    return () => window.removeEventListener("consent-change", handler);
  }, []);

  return { consent, mounted };
}

export function openConsentModal() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("open-consent-modal"));
}
