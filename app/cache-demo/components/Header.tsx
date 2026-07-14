/**
 * ============================================================================
 * Header — Server Component (no cache)
 * ============================================================================
 *
 * The header is a lightweight static component that renders immediately.
 * It does not use "use cache" because it has no slow data to cache —
 * it's pure markup. In the Cache Components model, components without
 * "use cache" and without dynamic data calls are included in the
 * static shell by default.
 * ============================================================================
 */

import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        {/* Logo and title */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-lg font-bold text-white shadow-lg shadow-indigo-500/25">
            ⚡
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              Cache Components Demo
            </h1>
            <p className="text-xs text-slate-400">Next.js 16 · App Router</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-1 sm:gap-2 md:gap-4 flex-wrap">
          <Link
            href="/cache-demo"
            className="rounded-lg px-2 py-1.5 text-xs sm:text-sm text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            Dashboard
          </Link>
          <Link
            href="/suspense-demo"
            className="rounded-lg px-2 py-1.5 text-xs sm:text-sm text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            Suspense
          </Link>
          <Link
            href="/virtual-list-demo"
            className="rounded-lg px-2 py-1.5 text-xs sm:text-sm text-slate-400 transition-colors hover:bg-slate-800 hover:text-white font-semibold"
          >
            Virtual List
          </Link>
          <span className="hidden lg:inline-block rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-400 ring-1 ring-indigo-500/25">
            Next.js 16
          </span>
        </nav>
      </div>
    </header>
  );
}
