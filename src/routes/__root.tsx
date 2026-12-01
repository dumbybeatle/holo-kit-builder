import "@fontsource/fraunces/400.css";
import { SITE_URL } from "@/lib/site";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/400-italic.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/antonio/500.css";
import "@fontsource/antonio/600.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Analytics } from "@/components/layout/Analytics";
import { Toaster } from "sonner";
import { AuthProvider } from "@/components/auth/AuthProvider";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Restaurant Marketing Kit România — 1.000+ șabloane Canva pentru HoReCa" },
      { name: "description", content: "50 modele meniuri, 365 postări, flyere, calendar marketing și AI Prompt Pack. Un an întreg de materiale pentru restaurantul tău. Livrare instant, de la 399 lei." },
      { name: "author", content: "Restaurant Marketing Kit RO" },
      { property: "og:title", content: "Restaurant Marketing Kit România — 1.000+ șabloane Canva pentru HoReCa" },
      { property: "og:description", content: "50 modele meniuri, 365 postări, flyere, calendar marketing și AI Prompt Pack. Un an întreg de materiale pentru restaurantul tău. Livrare instant, de la 399 lei." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Restaurant Marketing Kit RO" },
      { property: "og:locale", content: "ro_RO" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Restaurant Marketing Kit România — 1.000+ șabloane Canva pentru HoReCa" },
      { name: "twitter:description", content: "50 modele meniuri, 365 postări, flyere, calendar marketing și AI Prompt Pack. Un an întreg de materiale pentru restaurantul tău. Livrare instant, de la 399 lei." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/49222b8f-4208-46e1-b69f-4f0d0d49fc35/id-preview-425f629d--967271db-025c-4e53-8a4e-e5042687c5ec.lovable.app-1783627819938.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/49222b8f-4208-46e1-b69f-4f0d0d49fc35/id-preview-425f629d--967271db-025c-4e53-8a4e-e5042687c5ec.lovable.app-1783627819938.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Restaurant Marketing Kit România",
          url: SITE_URL,
          description: "Sistem complet de marketing pentru restaurante și HoReCa.",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ro">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
      <Analytics />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster position="bottom-center" />
      </AuthProvider>
    </QueryClientProvider>
  );
}

