/**
 * ============================================================================
 * CurrentUser — DYNAMIC Server Component (NO cache)
 * ============================================================================
 *
 * WHY NO "use cache"?
 * User profile data is personalized — it depends on the authenticated
 * session, which varies per request. Caching this would serve one user's
 * profile to another, which is incorrect.
 *
 * WHY SUSPENSE?
 * This component is wrapped in <Suspense> in the parent page. While it
 * fetches user data (1–5s random delay), the Suspense boundary renders
 * a skeleton fallback. When the data resolves, React streams the real
 * content to replace the skeleton. This is Suspense-based streaming.
 *
 * WHAT HAPPENS ON REFRESH?
 * Every refresh triggers a fresh data fetch with a new random delay.
 * You'll always see the skeleton briefly, then the profile appears.
 * The fetchedAt timestamp will be different each time.
 *
 * CONSOLE INSTRUMENTATION:
 * - "[CurrentUser] Dynamic render" logs on EVERY request.
 * - There is no cache HIT/MISS concept — it always runs.
 * ============================================================================
 */

import { getCurrentUser } from "@/lib/demo-data";
import { ComponentBadge } from "./ComponentBadge";

export async function CurrentUser() {
  console.log("[CurrentUser] Dynamic render — executing on every request");

  const data = await getCurrentUser();
  const renderedAt = new Date().toISOString();

  return (
    <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
      {/* Badge */}
      <ComponentBadge
        type="dynamic"
        name="CurrentUser"
        fetchedAt={data.fetchedAt}
        renderedAt={renderedAt}
      />

      <h3 className="mt-3 text-lg font-semibold text-white">
        👤 Current User
      </h3>

      {/* Profile card */}
      <div className="mt-4 flex items-center gap-4">
        {/* Avatar */}
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-2xl shadow-lg shadow-indigo-500/20">
          {data.user.avatar}
        </div>

        {/* User info */}
        <div className="flex-1">
          <p className="text-lg font-semibold text-white">{data.user.name}</p>
          <p className="text-sm text-slate-400">{data.user.email}</p>
          <p className="mt-0.5 text-xs text-slate-500">{data.user.role}</p>
        </div>
      </div>

      {/* Meta cards */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-700/40 p-3">
          <p className="text-xs text-slate-500">Plan</p>
          <p className="text-sm font-semibold text-indigo-400">
            {data.user.plan}
          </p>
        </div>
        <div className="rounded-lg bg-slate-700/40 p-3">
          <p className="text-xs text-slate-500">Member Since</p>
          <p className="text-sm font-semibold text-slate-300">
            {data.user.memberSince}
          </p>
        </div>
      </div>

      {/* Last login */}
      <p className="mt-3 text-xs text-slate-500">
        Last login:{" "}
        <span className="text-slate-400">
          {new Date(data.user.lastLogin).toLocaleString()}
        </span>
      </p>
    </div>
  );
}
