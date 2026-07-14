/**
 * ============================================================================
 * Footer — Server Component (no cache)
 * ============================================================================
 *
 * Like the Header, the Footer is static markup with no data dependencies.
 * It is part of the prerendered static shell and appears instantly.
 * ============================================================================
 */

export function Footer() {
  return (
    <footer className="border-t border-slate-700/50 bg-slate-900/50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span className="text-lg">⚡</span>
            <span>
              Built with{" "}
              <span className="font-semibold text-white">Next.js 16</span>{" "}
              &middot; Cache Components Demo
            </span>
          </div>
          <div className="text-xs text-slate-500">
            This is an educational demo. All data is mocked. No real APIs or
            databases are used.
          </div>
        </div>
      </div>
    </footer>
  );
}
