import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function AuthShell({ children }: { children: ReactNode }) {
  return <main className="min-h-screen bg-background px-6 py-12 text-foreground">
    <div className="mx-auto max-w-lg">
      <Link to="/" className="text-sm font-semibold text-primary">← Restaurant Kit</Link>
      <div className="mt-10 space-y-6">{children}</div>
    </div>
  </main>;
}