/**
 * ============================================================================
 * Notifications — DYNAMIC Server Component (NO cache)
 * ============================================================================
 *
 * WHY NO "use cache"?
 * Notifications are user-specific and real-time. They must be fetched
 * fresh on every request to show the latest unread count and messages.
 *
 * WHY SUSPENSE?
 * Wrapped in <Suspense> to enable streaming. The skeleton shows while
 * the 1–5s simulated delay completes, then the real notifications
 * stream in to replace it.
 *
 * STREAMING BEHAVIOR:
 * Because this component has a random delay (1–5s), it may appear
 * before or after other dynamic components. This demonstrates that
 * each Suspense boundary resolves independently — whichever finishes
 * first streams in first.
 * ============================================================================
 */

import { getNotifications } from "@/lib/demo-data";
import { ComponentBadge } from "./ComponentBadge";

export async function Notifications() {
  console.log("[Notifications] Dynamic render — executing on every request");

  const data = await getNotifications();
  const renderedAt = new Date().toISOString();

  const typeStyles = {
    info: {
      bg: "bg-blue-500/15",
      ring: "ring-blue-500/25",
      text: "text-blue-400",
      icon: "ℹ️",
    },
    warning: {
      bg: "bg-amber-500/15",
      ring: "ring-amber-500/25",
      text: "text-amber-400",
      icon: "⚠️",
    },
    success: {
      bg: "bg-emerald-500/15",
      ring: "ring-emerald-500/25",
      text: "text-emerald-400",
      icon: "✅",
    },
    error: {
      bg: "bg-red-500/15",
      ring: "ring-red-500/25",
      text: "text-red-400",
      icon: "❌",
    },
  };

  return (
    <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
      {/* Badge */}
      <ComponentBadge
        type="dynamic"
        name="Notifications"
        fetchedAt={data.fetchedAt}
        renderedAt={renderedAt}
      />

      {/* Header */}
      <div className="mt-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">🔔 Notifications</h3>
        {data.unreadCount > 0 && (
          <span className="rounded-full bg-red-500 px-2.5 py-0.5 text-xs font-bold text-white">
            {data.unreadCount} new
          </span>
        )}
      </div>

      {/* Notification list */}
      <div className="mt-4 space-y-2">
        {data.notifications.map((notification) => {
          const style = typeStyles[notification.type];
          return (
            <div
              key={notification.id}
              className={`flex items-start gap-3 rounded-lg p-3 ring-1 transition-colors ${style.bg} ${style.ring} ${
                !notification.read ? "bg-opacity-100" : "opacity-60"
              }`}
            >
              {/* Type icon */}
              <span className="mt-0.5 shrink-0 text-base">
                {style.icon}
              </span>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className={`text-sm font-semibold ${style.text}`}>
                    {notification.title}
                  </p>
                  {!notification.read && (
                    <span className="h-2 w-2 shrink-0 rounded-full bg-blue-400" />
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-400 line-clamp-1">
                  {notification.message}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {notification.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
