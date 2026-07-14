/**
 * ============================================================================
 * HeroBanner — CACHED Server Component
 * ============================================================================
 *
 * WHY "use cache"?
 * The hero banner content (title, subtitle, CTA) comes from a simulated CMS
 * query that takes 2–3 seconds. Since this content rarely changes, we cache
 * the entire component output with "use cache". After the first request pays
 * the 2–3s cost, all subsequent requests receive the cached HTML instantly.
 *
 * HOW IT WORKS:
 * 1. First request: React executes this function, waits for getHeroBanner(),
 *    renders the JSX, and stores the serialized output in the cache.
 * 2. Subsequent requests: React finds a cache entry (matched by build ID +
 *    function ID + serialized props) and returns the cached output without
 *    executing the function body at all.
 *
 * WHAT HAPPENS ON REFRESH?
 * - First refresh after server start: 2–3s delay (cache MISS).
 * - All further refreshes: instant (cache HIT — function body never runs,
 *   so you won't see any console logs for this component).
 *
 * CONSOLE INSTRUMENTATION:
 * - "[HeroBanner] Rendering..." logs when the function body executes.
 * - On cache HIT, you see NO logs at all — that IS the signal.
 * ============================================================================
 */

import { getHeroBanner } from "@/lib/demo-data";
import { ComponentBadge } from "./ComponentBadge";

// This is the cached helper function that uses the "use cache" directive.
// Because it is cached, its code (and console.log) will only run on a cache MISS.
async function getCachedHeroBanner() {
  "use cache";
  console.log("[Hero] Cache MISS");
  const data = await getHeroBanner();
  return {
    ...data,
    renderedAt: new Date().toISOString(),
  };
}

export async function HeroBanner() {
  console.log("[Hero] Rendering...");
  console.log("[Hero] Fetching data...");
  
  const start = performance.now();
  const data = await getCachedHeroBanner();
  const elapsed = performance.now() - start;
  
  console.log("[Hero] Data fetching ended");
  
  // If the cached function resolves fast (typically < 100ms), it's a Cache HIT.
  // Otherwise, it was a Cache MISS and simulated a slow fetch.
  const isHit = elapsed < 200;
  if (isHit) {
    console.log("[Hero] Cache HIT");
  }

  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-8 shadow-2xl shadow-indigo-500/20 md:p-12">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-40 w-40 rounded-full bg-pink-400/20 blur-2xl" />
      </div>

      <div className="relative z-10">
        {/* Badge */}
        <ComponentBadge
          type="cached"
          name={`HeroBanner (${isHit ? "HIT" : "MISS"})`}
          fetchedAt={data.fetchedAt}
          renderedAt={data.renderedAt}
        />

        {/* Content */}
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
          {data.title}
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-indigo-100/90">
          {data.subtitle}
        </p>

        {/* CTA Button */}
        <div className="mt-8">
          <a
            href={data.ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-700 shadow-lg transition-all duration-200 hover:scale-105 hover:bg-indigo-50 hover:shadow-xl"
          >
            {data.ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
