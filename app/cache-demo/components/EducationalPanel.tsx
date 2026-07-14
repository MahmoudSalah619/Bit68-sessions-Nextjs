/**
 * ============================================================================
 * EducationalPanel — Server Component (no cache needed)
 * ============================================================================
 *
 * This panel is pure educational content — no data fetching required.
 * It explains the concepts demonstrated on this page:
 * - What PPR was
 * - How Cache Components replace PPR
 * - How Suspense enables streaming
 * - Which parts are prerendered vs per-request
 * - Why this improves performance
 * - Comparison table of rendering strategies
 *
 * Since it's static content with no async work, it renders as part of
 * the initial static shell — instantly available to the browser.
 * ============================================================================
 */

export function EducationalPanel() {
  return (
    <section className="space-y-8">
      {/* Section title */}
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 px-4 py-1.5 text-sm font-semibold text-indigo-400 ring-1 ring-indigo-500/25">
          📚 Educational Reference
        </span>
        <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
          Understanding Cache Components
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400">
          Everything you need to know about the modern rendering model in
          Next.js 16.
        </p>
      </div>

      {/* Content cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Card 1: What was PPR? */}
        <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/15 text-xl">
            🕰️
          </div>
          <h3 className="mb-2 text-lg font-semibold text-white">
            What was Partial Prerendering (PPR)?
          </h3>
          <p className="text-sm leading-relaxed text-slate-400">
            PPR was an <strong className="text-slate-300">experimental feature</strong> in
            Next.js 15 that combined static and dynamic rendering in a single
            route. It worked by prerendering a static HTML &quot;shell&quot; at
            build time and leaving &quot;holes&quot; for dynamic content that
            would stream in at request time via Suspense boundaries.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            PPR required the{" "}
            <code className="rounded bg-slate-700 px-1.5 py-0.5 text-xs text-slate-300">
              experimental.ppr
            </code>{" "}
            config flag and had limited control over what got cached vs.
            rendered dynamically. It was page-level — you couldn&apos;t easily
            control caching at the component level.
          </p>
        </div>

        {/* Card 2: How Cache Components replace PPR */}
        <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-xl">
            ⚡
          </div>
          <h3 className="mb-2 text-lg font-semibold text-white">
            How Cache Components Replace PPR
          </h3>
          <p className="text-sm leading-relaxed text-slate-400">
            In Next.js 16, the{" "}
            <code className="rounded bg-slate-700 px-1.5 py-0.5 text-xs text-emerald-400">
              &quot;use cache&quot;
            </code>{" "}
            directive provides <strong className="text-slate-300">fine-grained,
            component-level caching</strong>. Instead of a binary page-level
            decision (static vs. dynamic), you mark individual components or
            functions as cacheable.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Enable it with{" "}
            <code className="rounded bg-slate-700 px-1.5 py-0.5 text-xs text-slate-300">
              cacheComponents: true
            </code>{" "}
            in next.config.ts. This single flag replaces the old{" "}
            <code className="rounded bg-slate-700 px-1.5 py-0.5 text-xs text-slate-300">
              experimental.ppr
            </code>
            ,{" "}
            <code className="rounded bg-slate-700 px-1.5 py-0.5 text-xs text-slate-300">
              experimental.dynamicIO
            </code>
            , and{" "}
            <code className="rounded bg-slate-700 px-1.5 py-0.5 text-xs text-slate-300">
              experimental.useCache
            </code>{" "}
            flags into one unified API.
          </p>
        </div>

        {/* Card 3: How Suspense enables streaming */}
        <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/15 text-xl">
            🌊
          </div>
          <h3 className="mb-2 text-lg font-semibold text-white">
            How Suspense Enables Streaming
          </h3>
          <p className="text-sm leading-relaxed text-slate-400">
            React&apos;s{" "}
            <code className="rounded bg-slate-700 px-1.5 py-0.5 text-xs text-blue-400">
              &lt;Suspense&gt;
            </code>{" "}
            component is the boundary between the static shell and dynamic
            content. When the server encounters a Suspense boundary wrapping an
            async component, it:
          </p>
          <ol className="mt-2 space-y-1 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <span className="shrink-0 text-blue-400">1.</span>
              Immediately sends the fallback (skeleton) as part of the HTML
            </li>
            <li className="flex items-start gap-2">
              <span className="shrink-0 text-blue-400">2.</span>
              Continues rendering other parts of the page in parallel
            </li>
            <li className="flex items-start gap-2">
              <span className="shrink-0 text-blue-400">3.</span>
              When the async component resolves, streams the real content
            </li>
            <li className="flex items-start gap-2">
              <span className="shrink-0 text-blue-400">4.</span>
              React swaps the skeleton with the real content on the client
            </li>
          </ol>
        </div>

        {/* Card 4: Prerendered vs per-request */}
        <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/15 text-xl">
            🧩
          </div>
          <h3 className="mb-2 text-lg font-semibold text-white">
            This Page: What&apos;s Cached vs Dynamic
          </h3>
          <div className="mt-2 space-y-2">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                🟢 Cached (prerendered after first request)
              </p>
              <ul className="space-y-0.5 text-sm text-slate-400">
                <li>• Header & Footer — static markup, no data</li>
                <li>• Hero Banner — CMS content, cached with &quot;use cache&quot;</li>
                <li>• Statistics Cards — analytics data, cached</li>
                <li>• Latest Articles — blog content, cached</li>
                <li>• Educational Panel — static markup</li>
              </ul>
            </div>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-red-400">
                🔴 Dynamic (fresh on every request)
              </p>
              <ul className="space-y-0.5 text-sm text-slate-400">
                <li>• Current User — personalized session data</li>
                <li>• Notifications — real-time user notifications</li>
                <li>• Recent Orders — user-specific order history</li>
                <li>• Weather Widget — real-time external data</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Performance benefits */}
      <div className="rounded-xl bg-gradient-to-br from-slate-800/80 to-slate-800/40 p-6 ring-1 ring-slate-700/50">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-pink-500/15 text-xl">
          🚀
        </div>
        <h3 className="mb-2 text-lg font-semibold text-white">
          Why This Improves Performance
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-slate-300">
              ⚡ Instant TTFB
            </p>
            <p className="mt-1 text-xs text-slate-400">
              The static shell (header, skeletons, cached content) is served
              immediately. No waiting for slow database queries.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-300">
              🔍 Full SEO
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Search engines see the complete HTML including cached content.
              Dynamic content streams in progressively but the core page is
              already crawlable.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-300">
              🧠 Smart Caching
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Unlike full-page caching, you cache only what makes sense
              (public content) and keep personalized data dynamic. Best of
              both worlds.
            </p>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* COMPARISON TABLE                                                    */}
      {/* ================================================================= */}
      <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
        <h3 className="mb-4 text-lg font-semibold text-white">
          📊 Rendering Strategy Comparison
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-300">
                  Feature
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-400">
                  Traditional SSR
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-400">
                  Static Generation
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-400">
                  Old PPR (Next.js 15)
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-indigo-400">
                  Cache Components (16)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              <tr className="transition-colors hover:bg-slate-700/20">
                <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-300">
                  Time to First Byte
                </td>
                <td className="px-4 py-3 text-red-400">🔴 Slow</td>
                <td className="px-4 py-3 text-emerald-400">🟢 Fast</td>
                <td className="px-4 py-3 text-emerald-400">🟢 Fast</td>
                <td className="px-4 py-3 text-emerald-400">🟢 Fast</td>
              </tr>
              <tr className="transition-colors hover:bg-slate-700/20">
                <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-300">
                  SEO
                </td>
                <td className="px-4 py-3 text-emerald-400">✅ Full</td>
                <td className="px-4 py-3 text-emerald-400">✅ Full</td>
                <td className="px-4 py-3 text-emerald-400">✅ Full</td>
                <td className="px-4 py-3 text-emerald-400">✅ Full</td>
              </tr>
              <tr className="transition-colors hover:bg-slate-700/20">
                <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-300">
                  Streaming
                </td>
                <td className="px-4 py-3 text-red-400">❌ None</td>
                <td className="px-4 py-3 text-red-400">❌ None</td>
                <td className="px-4 py-3 text-amber-400">🟡 Partial</td>
                <td className="px-4 py-3 text-emerald-400">✅ Full</td>
              </tr>
              <tr className="transition-colors hover:bg-slate-700/20">
                <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-300">
                  Caching
                </td>
                <td className="px-4 py-3 text-red-400">❌ None</td>
                <td className="px-4 py-3 text-emerald-400">✅ Full page</td>
                <td className="px-4 py-3 text-amber-400">🟡 Shell only</td>
                <td className="px-4 py-3 text-emerald-400">
                  ✅ Per-component
                </td>
              </tr>
              <tr className="transition-colors hover:bg-slate-700/20">
                <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-300">
                  Personalization
                </td>
                <td className="px-4 py-3 text-emerald-400">✅ Full</td>
                <td className="px-4 py-3 text-red-400">❌ None</td>
                <td className="px-4 py-3 text-amber-400">
                  🟡 Holes only
                </td>
                <td className="px-4 py-3 text-emerald-400">
                  ✅ Fine-grained
                </td>
              </tr>
              <tr className="transition-colors hover:bg-slate-700/20">
                <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-300">
                  Build Time
                </td>
                <td className="px-4 py-3 text-slate-400">N/A</td>
                <td className="px-4 py-3 text-red-400">
                  🔴 Slow (many pages)
                </td>
                <td className="px-4 py-3 text-amber-400">🟡 Moderate</td>
                <td className="px-4 py-3 text-emerald-400">🟢 Fast</td>
              </tr>
              <tr className="transition-colors hover:bg-slate-700/20">
                <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-300">
                  Server Load
                </td>
                <td className="px-4 py-3 text-red-400">🔴 High</td>
                <td className="px-4 py-3 text-emerald-400">🟢 Low</td>
                <td className="px-4 py-3 text-amber-400">🟡 Medium</td>
                <td className="px-4 py-3 text-emerald-400">
                  🟢 Low (cache hits)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* How to observe the demo */}
      <div className="rounded-xl bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-6 ring-1 ring-indigo-500/20">
        <h3 className="mb-3 text-lg font-semibold text-white">
          🔬 How to Observe This Demo
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold text-indigo-300">
              First Load (Cold Cache)
            </p>
            <ol className="space-y-1 text-xs text-slate-400">
              <li>1. All components fetch data (2–5s delays)</li>
              <li>2. Skeletons appear for dynamic sections</li>
              <li>3. Cached sections may also show skeletons initially</li>
              <li>4. Server logs show ALL fetch messages</li>
              <li>5. All timestamps match the current time</li>
            </ol>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-indigo-300">
              Subsequent Refreshes (Warm Cache)
            </p>
            <ol className="space-y-1 text-xs text-slate-400">
              <li>1. Cached sections appear instantly (no delay!)</li>
              <li>2. Dynamic sections still show skeletons, then stream in</li>
              <li>3. Server logs show ONLY dynamic component messages</li>
              <li>4. Cached timestamps stay the same from first load</li>
              <li>5. Dynamic timestamps update to current time</li>
            </ol>
          </div>
        </div>
        <div className="mt-4 rounded-lg bg-slate-900/60 p-3">
          <p className="mb-1 text-xs font-semibold text-slate-300">
            💡 Pro Tip: Enable verbose cache logging
          </p>
          <code className="text-xs text-indigo-400">
            NEXT_PRIVATE_DEBUG_CACHE=1 npm run dev
          </code>
        </div>
      </div>
    </section>
  );
}
