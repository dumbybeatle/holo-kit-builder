import { useEffect } from "react";
import { useConsent } from "@/lib/consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function Analytics() {
  const { consent } = useConsent();
  const gaId = import.meta.env.VITE_GA_ID as string | undefined;

  useEffect(() => {
    if (!gaId || !consent?.categories.analytics) return;
    if (document.getElementById("ga4-script")) return;

    const s = document.createElement("script");
    s.id = "ga4-script";
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(s);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId, { anonymize_ip: true });
  }, [consent, gaId]);

  return null;
}
