/**
 * ============================================================================
 * ComponentBadge — Client Component
 * ============================================================================
 *
 * Displays metadata for each dashboard section:
 * - 🟢 Cached Component / 🔴 Dynamic Component badge
 * - Render timestamp (when the component function executed)
 * - Fetch timestamp (when the data was retrieved)
 *
 * WHY CLIENT COMPONENT?
 * This is a "use client" component because it displays timestamps that
 * need to be formatted on the client. It also uses a subtle entrance
 * animation via CSS transitions, which requires client-side rendering.
 *
 * The parent server components pass data down as serializable props.
 * ============================================================================
 */

"use client";

interface ComponentBadgeProps {
  /** Whether this component uses "use cache" */
  type: "cached" | "dynamic";
  /** Human-readable component name */
  name: string;
  /** ISO timestamp of when the data was fetched */
  fetchedAt: string;
  /** ISO timestamp of when the component rendered */
  renderedAt: string;
}

export function ComponentBadge({
  type,
  name,
  fetchedAt,
  renderedAt,
}: ComponentBadgeProps) {
  const isCached = type === "cached";

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
      {/* Cache / Dynamic badge */}
      <span
        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold ${
          isCached
            ? "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/25"
            : "bg-red-500/15 text-red-400 ring-1 ring-red-500/25"
        }`}
      >
        <span className="relative flex h-2 w-2">
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
              isCached ? "bg-emerald-400" : "bg-red-400"
            }`}
          />
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              isCached ? "bg-emerald-500" : "bg-red-500"
            }`}
          />
        </span>
        {isCached ? "Cached" : "Dynamic"} Component
      </span>

      {/* Component name */}
      <span className="text-slate-500">|</span>
      <span className="text-slate-400">{name}</span>

      {/* Timestamps */}
      <span className="text-slate-500">|</span>
      <span className="text-slate-500">
        Fetched:{" "}
        <span className="text-slate-300">
          {new Date(fetchedAt).toLocaleTimeString()}
        </span>
      </span>
      <span className="text-slate-500">
        Rendered:{" "}
        <span className="text-slate-300">
          {new Date(renderedAt).toLocaleTimeString()}
        </span>
      </span>
    </div>
  );
}
