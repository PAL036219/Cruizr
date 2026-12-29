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
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

/**
 * ANALYTICS & VERIFICATION CONFIG
 * 1. Replace GA4_MEASUREMENT_ID with your Google Analytics 4 ID (e.g. "G-ABC123XYZ")
 * 2. Replace GOOGLE_SITE_VERIFICATION with your Google Search Console HTML meta tag token
 */
const GA4_MEASUREMENT_ID = "G-XXXXXXXXXX";
const GOOGLE_SITE_VERIFICATION = "GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#F3F4FF] px-5 py-24">
      <div className="max-w-lg rounded-[28px] bg-white p-8 sm:p-12 text-center shadow-card border border-[#E6E7F5]">
        <span className="inline-block rounded-full bg-[#FF6A00]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF6A00]">
          404 · Wrong Turn
        </span>
        <h1 className="mt-4 font-serif text-6xl font-bold text-[#111111] sm:text-7xl">
          Off the map.
        </h1>
        <p className="mt-3 text-base text-[#5F636E]">
          This route doesn&apos;t exist. Head back to the convoy or explore CRUIZR&apos;s key features.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#111111] px-7 text-sm font-semibold text-white hover:scale-[1.02] transition-transform"
          >
            Back to homepage
          </Link>
          <Link
            to="/bike-intercom-app"
            className="inline-flex h-12 items-center justify-center rounded-full border-2 border-[#111111] bg-white px-6 text-sm font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            Offline Intercom
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {}, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#F3F4FF] px-5">
      <div className="max-w-md rounded-[28px] bg-white p-8 text-center shadow-card border border-[#E6E7F5]">
        <h1 className="font-serif text-3xl font-bold text-[#111111]">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-[#5F636E]">
          Something went wrong. Try again or head back to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#111111] px-6 text-sm font-semibold text-white"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full border-2 border-[#111111] bg-white px-6 text-sm font-semibold text-[#111111]"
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
      { title: "CRUIZR — Bike Intercom & Group Ride App for Indian Riders" },
      {
        name: "description",
        content:
          "CRUIZR is India's bike intercom app and group ride tracking platform. Offline intercom, live convoy GPS, crash SOS & motorcycle clubs India.",
      },
      {
        name: "keywords",
        content:
          "bike intercom app, motorcycle intercom app, offline intercom app, group ride app, bike group tracking app, helmet intercom alternative, intercom without network, live location group ride, motorcycle club app India, bike ride planner app, crash detection bike app",
      },
      { name: "author", content: "CRUIZR" },
      { name: "theme-color", content: "#F3F4FF" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      // Google Search Console verification tag — replace content with your real verification code
      { name: "google-site-verification", content: GOOGLE_SITE_VERIFICATION },
      { name: "geo.region", content: "IN" },
      { name: "geo.placename", content: "India" },
      { property: "og:title", content: "CRUIZR — Bike Intercom & Group Ride App for Indian Riders" },
      {
        property: "og:description",
        content:
          "Group intercom with zero signal, live GPS convoy tracking, crash SOS, and clubs — free for Indian riders.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "CRUIZR" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: "https://www.cruizr.in/og-cruizr.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "CRUIZR — Never cruise alone. Offline bike intercom and group ride app for Indian riders",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@cruizrapp" },
      { name: "twitter:title", content: "CRUIZR — Bike Intercom & Group Ride App for Indian Riders" },
      {
        name: "twitter:description",
        content: "Group intercom with zero signal, live GPS, crash SOS — free for Indian riders.",
      },
      { name: "twitter:image", content: "https://www.cruizr.in/og-cruizr.png" },
      {
        name: "twitter:image:alt",
        content: "CRUIZR — Never cruise alone. Bike intercom and group ride app",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap",
      },
    ],
    scripts: [
      // Google Analytics 4 placeholder — active automatically once GA4_MEASUREMENT_ID is replaced
      ...(GA4_MEASUREMENT_ID !== "G-XXXXXXXXXX"
        ? [
            {
              src: `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`,
              async: true,
            },
            {
              children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_MEASUREMENT_ID}');`,
            },
          ]
        : []),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://www.cruizr.in/#organization",
              name: "CRUIZR",
              alternateName: ["Cruizr", "Cruizr App"],
              url: "https://www.cruizr.in",
              logo: {
                "@type": "ImageObject",
                url: "https://www.cruizr.in/favicon.png",
                width: 512,
                height: 512,
              },
              description:
                "CRUIZR is India's bike intercom and group riding app connecting 1,000+ riders and 42+ riding clubs.",
              email: "abhishek@cruizr.in",
              areaServed: { "@type": "Country", name: "India" },
              sameAs: [
                "https://www.instagram.com/cruizrapp",
                "https://play.google.com/store/apps/details?id=com.cruizr.app",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://www.cruizr.in/#website",
              url: "https://www.cruizr.in",
              name: "CRUIZR",
              publisher: { "@id": "https://www.cruizr.in/#organization" },
            },
            {
              "@type": "SoftwareApplication",
              "@id": "https://www.cruizr.in/#app",
              name: "CRUIZR",
              operatingSystem: "Android",
              applicationCategory: "TravelApplication",
              installUrl: "https://play.google.com/store/apps/details?id=com.cruizr.app",
              url: "https://www.cruizr.in",
              image: "https://www.cruizr.in/og-cruizr.png",
              description:
                "Offline bike intercom app, live GPS convoy tracking, crash detection SOS, riding clubs, My Riding Map, and My Garage for Indian riders. iOS coming soon.",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "INR",
                description: "Free Starter plan; optional Day Pass (₹49) and Pro (₹159/month)",
              },
              publisher: { "@id": "https://www.cruizr.in/#organization" },
            },
          ],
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
    <html lang="en-IN">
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
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
