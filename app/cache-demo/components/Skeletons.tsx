/**
 * ============================================================================
 * Loading Skeletons — Server Components
 * ============================================================================
 *
 * Tailwind-based pulse-animated loading skeletons for each dashboard section.
 *
 * WHY SKELETONS MATTER FOR THIS DEMO:
 * When a dynamic component is wrapped in <Suspense fallback={<Skeleton />}>,
 * the skeleton is sent as part of the initial HTML (the "static shell").
 * As each async component resolves, React streams the real content to
 * replace the skeleton. This is the core of how Cache Components + Suspense
 * enable progressive rendering.
 *
 * The skeletons appear immediately in the browser while the dynamic data
 * fetches are still in progress on the server.
 * ============================================================================
 */

/** Reusable shimmer block */
function Shimmer({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-slate-700/50 ${className}`}
    />
  );
}

// ---------------------------------------------------------------------------
// Hero Banner Skeleton
// ---------------------------------------------------------------------------
export function HeroBannerSkeleton() {
  return (
    <div className="rounded-2xl bg-slate-800/60 p-8 md:p-12">
      <Shimmer className="mb-4 h-5 w-40" />
      <Shimmer className="mb-3 h-10 w-3/4" />
      <Shimmer className="mb-6 h-6 w-2/3" />
      <Shimmer className="h-12 w-48 rounded-xl" />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Statistics Cards Skeleton
// ---------------------------------------------------------------------------
export function StatisticsCardsSkeleton() {
  return (
    <div className="space-y-3">
      <Shimmer className="h-5 w-40" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50"
          >
            <Shimmer className="mb-3 h-10 w-10 rounded-lg" />
            <Shimmer className="mb-2 h-4 w-24" />
            <Shimmer className="mb-2 h-8 w-32" />
            <Shimmer className="h-4 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Articles Skeleton
// ---------------------------------------------------------------------------
export function ArticlesSkeleton() {
  return (
    <div className="space-y-3">
      <Shimmer className="h-5 w-40" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50"
          >
            <Shimmer className="mb-4 h-40 w-full rounded-lg" />
            <Shimmer className="mb-2 h-4 w-20" />
            <Shimmer className="mb-2 h-6 w-full" />
            <Shimmer className="mb-4 h-4 w-3/4" />
            <div className="flex items-center gap-2">
              <Shimmer className="h-6 w-6 rounded-full" />
              <Shimmer className="h-4 w-24" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// User Profile Skeleton
// ---------------------------------------------------------------------------
export function UserProfileSkeleton() {
  return (
    <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
      <Shimmer className="mb-4 h-5 w-32" />
      <div className="flex items-center gap-4">
        <Shimmer className="h-16 w-16 rounded-full" />
        <div className="flex-1 space-y-2">
          <Shimmer className="h-6 w-40" />
          <Shimmer className="h-4 w-56" />
          <Shimmer className="h-4 w-32" />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Shimmer className="h-16 rounded-lg" />
        <Shimmer className="h-16 rounded-lg" />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Notifications Skeleton
// ---------------------------------------------------------------------------
export function NotificationsSkeleton() {
  return (
    <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
      <Shimmer className="mb-4 h-5 w-36" />
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex items-start gap-3 rounded-lg bg-slate-700/30 p-3"
          >
            <Shimmer className="h-8 w-8 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <Shimmer className="h-4 w-3/4" />
              <Shimmer className="h-3 w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Orders Skeleton
// ---------------------------------------------------------------------------
export function OrdersSkeleton() {
  return (
    <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
      <Shimmer className="mb-4 h-5 w-36" />
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-lg bg-slate-700/30 p-4"
          >
            <div className="space-y-2">
              <Shimmer className="h-4 w-48" />
              <Shimmer className="h-3 w-32" />
            </div>
            <Shimmer className="h-6 w-20 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Weather Skeleton
// ---------------------------------------------------------------------------
export function WeatherSkeleton() {
  return (
    <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
      <Shimmer className="mb-4 h-5 w-32" />
      <div className="flex items-center gap-4">
        <Shimmer className="h-16 w-16 rounded-full" />
        <div className="space-y-2">
          <Shimmer className="h-10 w-24" />
          <Shimmer className="h-4 w-32" />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Shimmer key={i} className="h-16 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
