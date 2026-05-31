import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { Activity } from "lucide-react";

import appCss from "../styles.css?url";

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

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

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
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "BioPatch AI — Intelligent Biopolymer Drug-Delivery Modeling" },
      { name: "google-site-verification", content: "QKMymeO7I2ZHvCS-Sjo9MoAJ6ZG2G21XeXiN_F7MhE0" },
      { name: "description", content: "AI-powered platform for simulating, predicting and optimizing controlled drug release from biodegradable biopolymer patches." },
      { name: "keywords", content: "BioPatch AI, BioPatch, biopolymer drug delivery, drug release modeling, transdermal patch simulation, pharmacokinetics machine learning, biodegradable polymer science, Higuchi release simulator, drug release prediction" },
      { property: "og:title", content: "BioPatch AI — Intelligent Biopolymer Drug-Delivery Modeling" },
      { property: "og:description", content: "AI-powered platform for simulating, predicting and optimizing controlled drug release from biodegradable biopolymer patches." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "BioPatch AI — Intelligent Biopolymer Drug-Delivery Modeling" },
      { name: "twitter:description", content: "AI-powered platform for simulating, predicting and optimizing controlled drug release from biodegradable biopolymer patches." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/b0531257-bfcd-47cc-bc3a-21e4e949c47b/id-preview-1aa9511b--05db8738-e0eb-4abd-9ea9-be9e768f162e.lovable.app-1778513319553.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/b0531257-bfcd-47cc-bc3a-21e4e949c47b/id-preview-1aa9511b--05db8738-e0eb-4abd-9ea9-be9e768f162e.lovable.app-1778513319553.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "BioPatch AI",
    "url": "https://biopatch.ai",
    "description": "AI-powered platform for simulating, predicting and optimizing controlled drug release from biodegradable biopolymer patches.",
    "applicationCategory": "EducationalApplication, HealthApplication",
    "operatingSystem": "All",
    "genre": "Medical Modeling & Simulation",
    "creator": {
      "@type": "Organization",
      "name": "BioPatch AI Research Team"
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
        <RootLayoutContent />
      </AuthProvider>
    </QueryClientProvider>
  );
}

function RootLayoutContent() {
  const { user, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isPublicRoute = ["/", "/about", "/contact"].includes(location.pathname);

  useEffect(() => {
    if (!loading && !user && !isPublicRoute) {
      navigate({ to: "/" });
    }
  }, [user, loading, location.pathname, navigate, isPublicRoute]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin text-primary rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em]" />
      </div>
    );
  }

  if (!user) {
    if (location.pathname !== "/") {
      return (
        <div className="relative flex min-h-screen flex-col">
          <header className="sticky top-0 z-50">
            <div className="glass-strong border-b border-border/50">
              <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
                <Link to="/" className="flex items-center gap-2.5 group">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-lg bg-gradient-bio blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-bio">
                      <Activity className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
                    </div>
                  </div>
                  <div className="flex flex-col leading-none">
                    <span className="font-display text-base font-bold tracking-tight">BioPatch <span className="text-gradient-bio">AI</span></span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Bio · Predict · Deliver</span>
                  </div>
                </Link>
                <div className="flex items-center gap-2">
                  <Link to="/" className="inline-flex h-9 items-center rounded-md bg-gradient-bio px-4 text-sm font-medium text-primary-foreground ring-glow hover:opacity-95">
                    Sign In
                  </Link>
                </div>
              </div>
            </div>
          </header>
          <main className="flex-1 w-full bg-background">
            <Outlet />
          </main>
          <SiteFooter />
        </div>
      );
    }

    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-background w-full">
        <Outlet />
      </main>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1"><Outlet /></main>
      <SiteFooter />
    </div>
  );
}
