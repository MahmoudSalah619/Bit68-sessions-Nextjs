/**
 * ============================================================================
 * LatestArticles — CACHED Server Component
 * ============================================================================
 *
 * WHY "use cache"?
 * Blog articles are fetched from a simulated CMS query (2–3s delay).
 * Articles are the same for all visitors and change infrequently, so
 * caching the entire component output is ideal. After the first request,
 * the articles grid renders instantly from cache.
 *
 * DESIGN NOTE:
 * Each article card features a gradient placeholder thumbnail (since we're
 * not using external images), category badge, reading time, and author info.
 * ============================================================================
 */

import { getLatestArticles } from "@/lib/demo-data";
import { ComponentBadge } from "./ComponentBadge";

// This is the cached helper function that uses the "use cache" directive.
// Because it is cached, its code will only run on a cache MISS.
async function getCachedArticles() {
  "use cache";
  console.log("[Articles] Cache MISS");
  const data = await getLatestArticles();
  return {
    ...data,
    renderedAt: new Date().toISOString(),
  };
}

export async function LatestArticles() {
  console.log("[Articles] Rendering...");
  console.log("[Articles] Fetching data...");

  const start = performance.now();
  const data = await getCachedArticles();
  const elapsed = performance.now() - start;

  console.log("[Articles] Data fetching ended");

  // If the cached function resolves fast, it's a Cache HIT.
  const isHit = elapsed < 200;
  if (isHit) {
    console.log("[Articles] Cache HIT");
  }

  // Gradient thumbnails to replace real images
  const gradients = [
    "from-blue-600 to-cyan-500",
    "from-emerald-600 to-teal-500",
    "from-purple-600 to-pink-500",
  ];

  return (
    <section>
      {/* Section header with badge */}
      <div className="mb-4">
        <ComponentBadge
          type="cached"
          name={`LatestArticles (${isHit ? "HIT" : "MISS"})`}
          fetchedAt={data.fetchedAt}
          renderedAt={data.renderedAt}
        />
        <h3 className="mt-2 text-lg font-semibold text-white">
          Latest Articles
        </h3>
      </div>

      {/* Articles grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {data.articles.map((article, index) => (
          <article
            key={article.id}
            className="group overflow-hidden rounded-xl bg-slate-800/60 ring-1 ring-slate-700/50 transition-all duration-300 hover:bg-slate-800/80 hover:ring-slate-600/50 hover:shadow-lg hover:shadow-slate-900/50"
          >
            {/* Thumbnail placeholder */}
            <div
              className={`h-40 bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center transition-transform duration-500 group-hover:scale-105`}
            >
              <span className="text-4xl opacity-50">📝</span>
            </div>

            {/* Content */}
            <div className="p-5">
              {/* Category + read time */}
              <div className="mb-3 flex items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${article.categoryColor}`}
                >
                  {article.category}
                </span>
                <span className="text-xs text-slate-500">
                  {article.readTime}
                </span>
              </div>

              {/* Title */}
              <h4 className="mb-2 text-base font-semibold leading-snug text-white transition-colors group-hover:text-indigo-300">
                {article.title}
              </h4>

              {/* Excerpt */}
              <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-slate-400">
                {article.excerpt}
              </p>

              {/* Author + date */}
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-700 text-xs">
                  ✍️
                </div>
                <span className="text-slate-300">{article.author}</span>
                <span>·</span>
                <span>{article.publishedAt}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
