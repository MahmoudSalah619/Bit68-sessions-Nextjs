/**
 * ============================================================================
 * StatisticsCards — CACHED Server Component
 * ============================================================================
 *
 * WHY "use cache"?
 * Site-wide statistics (total users, revenue, growth, active sessions) are
 * fetched from a simulated analytics database that takes 2–3 seconds.
 * These numbers don't change per-user and update infrequently, making them
 * ideal for caching. After the first request, all visitors see the cached
 * statistics instantly.
 *
 * WHAT HAPPENS ON REFRESH?
 * Same as HeroBanner: first request is slow (cache MISS), subsequent
 * requests are instant (cache HIT — no console logs appear).
 *
 * CACHE KEY:
 * Since this component takes no props, the cache key is based solely on
 * the build ID and function ID. All users share the same cache entry.
 * ============================================================================
 */

import { getStatistics } from "@/lib/demo-data";
import { ComponentBadge } from "./ComponentBadge";

// This is the cached helper function that uses the "use cache" directive.
// Because it is cached, its code will only run on a cache MISS.
async function getCachedStatistics() {
  "use cache";
  console.log("[Statistics] Cache MISS");
  const data = await getStatistics();
  return {
    ...data,
    renderedAt: new Date().toISOString(),
  };
}

export async function StatisticsCards() {
  console.log("[Statistics] Rendering...");
  console.log("[Statistics] Fetching data...");

  const start = performance.now();
  const data = await getCachedStatistics();
  const elapsed = performance.now() - start;

  console.log("[Statistics] Data fetching ended");

  // If the cached function resolves fast, it's a Cache HIT.
  const isHit = elapsed < 200;
  if (isHit) {
    console.log("[Statistics] Cache HIT");
  }

  const trendColors = {
    up: "text-emerald-400",
    down: "text-red-400",
    neutral: "text-slate-400",
  };

  const trendArrows = {
    up: "↑",
    down: "↓",
    neutral: "→",
  };

  return (
    <section>
      {/* Section header with badge */}
      <div className="mb-4">
        <ComponentBadge
          type="cached"
          name={`StatisticsCards (${isHit ? "HIT" : "MISS"})`}
          fetchedAt={data.fetchedAt}
          renderedAt={data.renderedAt}
        />
        <h3 className="mt-2 text-lg font-semibold text-white">
          Platform Statistics
        </h3>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.stats.map((stat) => (
          <div
            key={stat.id}
            className="group rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50 transition-all duration-300 hover:bg-slate-800/80 hover:ring-slate-600/50 hover:shadow-lg hover:shadow-slate-900/50"
          >
            {/* Icon */}
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700/60 text-xl transition-transform duration-300 group-hover:scale-110">
              {stat.icon}
            </div>

            {/* Label */}
            <p className="text-sm text-slate-400">{stat.label}</p>

            {/* Value */}
            <p className="mt-1 text-2xl font-bold tracking-tight text-white">
              {stat.value}
            </p>

            {/* Trend */}
            <div
              className={`mt-2 flex items-center gap-1 text-sm font-medium ${trendColors[stat.trend]}`}
            >
              <span>{trendArrows[stat.trend]}</span>
              <span>
                {stat.change > 0 ? "+" : ""}
                {stat.change}%
              </span>
              <span className="text-slate-500">vs last month</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
