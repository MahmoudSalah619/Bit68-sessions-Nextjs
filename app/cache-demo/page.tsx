/**
 * ============================================================================
 * /cache-demo — Main Page
 * ============================================================================
 *
 * This is the orchestrator page for the Cache Components educational demo.
 * It demonstrates the modern rendering model in Next.js 16:
 *
 * ┌─────────────────────────────────────────────────────────────┐
 * │  STATIC SHELL (served instantly)                            │
 * │  ┌───────────────────────────────────────────────────────┐  │
 * │  │ Header                              (static markup)   │  │
 * │  ├───────────────────────────────────────────────────────┤  │
 * │  │ Hero Banner                         ("use cache")     │  │
 * │  ├───────────────────────────────────────────────────────┤  │
 * │  │ Statistics Cards                    ("use cache")     │  │
 * │  ├───────────────────────────────────────────────────────┤  │
 * │  │ Latest Articles                     ("use cache")     │  │
 * │  ├───────────────────────────────────────────────────────┤  │
 * │  │ ┌─────────────┐ ┌─────────────────────────────────┐  │  │
 * │  │ │ User Profile │ │ Notifications                   │  │  │
 * │  │ │ <Suspense>   │ │ <Suspense>                      │  │  │
 * │  │ │ 🔴 Dynamic   │ │ 🔴 Dynamic                      │  │  │
 * │  │ └─────────────┘ └─────────────────────────────────┘  │  │
 * │  │ ┌─────────────┐ ┌─────────────────────────────────┐  │  │
 * │  │ │ Weather      │ │ Recent Orders                   │  │  │
 * │  │ │ <Suspense>   │ │ <Suspense>                      │  │  │
 * │  │ │ 🔴 Dynamic   │ │ 🔴 Dynamic                      │  │  │
 * │  │ └─────────────┘ └─────────────────────────────────┘  │  │
 * │  ├───────────────────────────────────────────────────────┤  │
 * │  │ Educational Panel                   (static markup)   │  │
 * │  ├───────────────────────────────────────────────────────┤  │
 * │  │ Footer                              (static markup)   │  │
 * │  └───────────────────────────────────────────────────────┘  │
 * └─────────────────────────────────────────────────────────────┘
 *
 * HOW RENDERING WORKS:
 *
 * 1. STATIC SHELL: The HTML structure, Header, Footer, Educational Panel,
 *    and all Suspense fallback skeletons are rendered immediately. Cached
 *    components (Hero, Stats, Articles) are also served instantly after
 *    their initial cache fill.
 *
 * 2. STREAMING: Each <Suspense> boundary wrapping a dynamic component
 *    acts as an independent streaming point. As each dynamic component
 *    finishes its async work, React streams the HTML to replace the
 *    skeleton on the client.
 *
 * 3. CACHE BEHAVIOR: Components with "use cache" only execute their
 *    function body on the first request (cache MISS). All subsequent
 *    requests receive the cached serialized output instantly.
 *
 * 4. DYNAMIC BEHAVIOR: Components without "use cache" execute their
 *    function body on every request. Each has a random 1-5s delay to
 *    demonstrate that they stream in at different times.
 *
 * WHAT HAPPENS ON NAVIGATION (from another page):
 * - The static shell renders instantly in the client.
 * - Suspense fallbacks show for dynamic sections.
 * - Cached content appears instantly (from server cache).
 * - Dynamic content streams in progressively.
 *
 * WHAT HAPPENS ON HARD REFRESH (Ctrl+F5):
 * - Same as above, but the client cache is bypassed.
 * - Server cache for "use cache" components is still valid.
 * - Only dynamic components re-fetch.
 *
 * ============================================================================
 */

import { Suspense } from "react";
import type { Metadata } from "next";

// -- Cached components (these use "use cache" internally)
import { HeroBanner } from "./components/HeroBanner";
import { StatisticsCards } from "./components/StatisticsCards";
import { LatestArticles } from "./components/LatestArticles";

// -- Dynamic components (no cache — fresh on every request)
import { CurrentUser } from "./components/CurrentUser";
import { Notifications } from "./components/Notifications";
import { RecentOrders } from "./components/RecentOrders";
import { WeatherWidget } from "./components/WeatherWidget";

// -- Static UI
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { EducationalPanel } from "./components/EducationalPanel";

// -- Loading skeletons for Suspense fallbacks
import {
  HeroBannerSkeleton,
  StatisticsCardsSkeleton,
  ArticlesSkeleton,
  UserProfileSkeleton,
  NotificationsSkeleton,
  OrdersSkeleton,
  WeatherSkeleton,
} from "./components/Skeletons";

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------
export const metadata: Metadata = {
  title: "Cache Components Demo — Next.js 16",
  description:
    'Educational demo showcasing how "use cache" (Cache Components) replaces Partial Prerendering in Next.js 16. Learn modern rendering with Suspense streaming, per-component caching, and progressive rendering.',
};

// ---------------------------------------------------------------------------
// Page Component
// ---------------------------------------------------------------------------
export default function CacheDemoPage() {
  /**
   * NOTE: This page component itself does NOT use "use cache".
   * It is a regular server component that acts as the orchestrator.
   *
   * The page renders the static shell immediately:
   * - Header, Footer, Educational Panel (static markup)
   * - Suspense fallback skeletons for dynamic sections
   *
   * Cached components (Hero, Stats, Articles) are embedded directly.
   * After their initial cache fill, they resolve instantly from cache.
   *
   * Dynamic components are each wrapped in their own <Suspense>
   * boundary so they can stream in independently.
   */

  console.log("[Page] Rendering cache-demo page...");

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* ================================================================= */}
      {/* HEADER — Static markup, renders instantly                          */}
      {/* ================================================================= */}
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="space-y-8">
          {/* =============================================================== */}
          {/* HERO BANNER — Cached component ("use cache")                    */}
          {/* =============================================================== */}
          {/*
           * The HeroBanner uses "use cache" internally. On the first request,
           * it takes 2-3s to fetch CMS data. After that, the cached output
           * is served instantly.
           *
           * We wrap it in Suspense so that on the very first cold-cache load,
           * the skeleton shows while the data fetches. On warm cache loads,
           * the cached output resolves synchronously so no skeleton appears.
           */}
          <Suspense fallback={<HeroBannerSkeleton />}>
            <HeroBanner />
          </Suspense>

          {/* =============================================================== */}
          {/* STATISTICS CARDS — Cached component ("use cache")               */}
          {/* =============================================================== */}
          {/*
           * Same caching pattern as HeroBanner. Analytics data is expensive
           * to compute but identical for all users, making it ideal for caching.
           */}
          <Suspense fallback={<StatisticsCardsSkeleton />}>
            <StatisticsCards />
          </Suspense>

          {/* =============================================================== */}
          {/* LATEST ARTICLES — Cached component ("use cache")                */}
          {/* =============================================================== */}
          <Suspense fallback={<ArticlesSkeleton />}>
            <LatestArticles />
          </Suspense>

          {/* =============================================================== */}
          {/* DYNAMIC SECTIONS — These stream in via Suspense                 */}
          {/* =============================================================== */}
          {/*
           * CRITICAL CONCEPT: Each dynamic component is wrapped in its OWN
           * <Suspense> boundary. This means they stream independently —
           * whichever finishes first appears first.
           *
           * If we wrapped them all in a single <Suspense>, they would ALL
           * wait for the slowest one before any of them appeared. Individual
           * boundaries enable progressive rendering.
           *
           * Each component has a random 1-5s delay, so you'll see them
           * pop in at different times on each page load.
           */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Row 1: User Profile + Notifications */}
            <Suspense fallback={<UserProfileSkeleton />}>
              <CurrentUser />
            </Suspense>

            <Suspense fallback={<NotificationsSkeleton />}>
              <Notifications />
            </Suspense>

            {/* Row 2: Weather + Orders */}
            <Suspense fallback={<WeatherSkeleton />}>
              <WeatherWidget />
            </Suspense>

            <Suspense fallback={<OrdersSkeleton />}>
              <RecentOrders />
            </Suspense>
          </div>

          {/* =============================================================== */}
          {/* EDUCATIONAL PANEL — Static markup                               */}
          {/* =============================================================== */}
          {/*
           * This section is pure educational content with no data fetching.
           * It renders as part of the static shell and appears instantly.
           * No Suspense needed — there's nothing async here.
           */}
          <EducationalPanel />
        </div>
      </main>

      {/* ================================================================= */}
      {/* FOOTER — Static markup                                             */}
      {/* ================================================================= */}
      <Footer />
    </div>
  );
}
