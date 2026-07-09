import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { CookieBanner } from "./CookieBanner";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-ink text-cream">
      <Nav />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
      <CookieBanner />
    </div>
  );
}
