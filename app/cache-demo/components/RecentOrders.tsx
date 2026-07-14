/**
 * ============================================================================
 * RecentOrders — DYNAMIC Server Component (NO cache)
 * ============================================================================
 *
 * WHY NO "use cache"?
 * Order history is user-specific and frequently updated. A user expects
 * to see their latest orders on every page load, including status changes
 * (processing → shipped → delivered).
 *
 * STREAMING VISUALIZATION:
 * Because the delay is random (1–5s), you can observe this component
 * appearing at a different time than other dynamic sections on each
 * refresh — proving that each Suspense boundary streams independently.
 * ============================================================================
 */

import { getRecentOrders } from "@/lib/demo-data";
import { ComponentBadge } from "./ComponentBadge";

export async function RecentOrders() {
  console.log("[RecentOrders] Dynamic render — executing on every request");

  const data = await getRecentOrders();
  const renderedAt = new Date().toISOString();

  const statusStyles: Record<
    string,
    { bg: string; text: string; dot: string }
  > = {
    delivered: {
      bg: "bg-emerald-500/15",
      text: "text-emerald-400",
      dot: "bg-emerald-400",
    },
    shipped: {
      bg: "bg-blue-500/15",
      text: "text-blue-400",
      dot: "bg-blue-400",
    },
    processing: {
      bg: "bg-amber-500/15",
      text: "text-amber-400",
      dot: "bg-amber-400",
    },
    cancelled: {
      bg: "bg-red-500/15",
      text: "text-red-400",
      dot: "bg-red-400",
    },
  };

  return (
    <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
      {/* Badge */}
      <ComponentBadge
        type="dynamic"
        name="RecentOrders"
        fetchedAt={data.fetchedAt}
        renderedAt={renderedAt}
      />

      <h3 className="mt-3 text-lg font-semibold text-white">
        📦 Recent Orders
      </h3>

      {/* Orders list */}
      <div className="mt-4 space-y-2">
        {data.orders.map((order) => {
          const style = statusStyles[order.status] ?? statusStyles.processing;
          return (
            <div
              key={order.id}
              className="flex items-center justify-between rounded-lg bg-slate-700/30 p-4 ring-1 ring-slate-700/30 transition-colors hover:bg-slate-700/50"
            >
              {/* Order info */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-slate-500">
                    {order.id}
                  </span>
                  <span className="text-slate-600">·</span>
                  <span className="text-xs text-slate-500">{order.date}</span>
                </div>
                <p className="mt-1 truncate text-sm font-medium text-white">
                  {order.product}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-300">
                  {order.amount}
                </p>
              </div>

              {/* Status badge */}
              <span
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${style.bg} ${style.text}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
