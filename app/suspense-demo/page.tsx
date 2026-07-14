/**
 * ============================================================================
 * /suspense-demo — Educational Sub-Route Page
 * ============================================================================
 *
 * This page serves to visually and interactively illustrate how React Suspense
 * is NOT just a visual UI trick or skeleton display mechanism.
 *
 * Rather, Suspense is a crucial network and compilation technology that
 * controls how Next.js:
 * 1. Generates and caches static shells.
 * 2. Streams HTML chunks in a single TCP request.
 * 3. Preloads CSS/JS assets ahead of dynamic data.
 * 4. Hydrates and interactive-prioritizes sections of the DOM.
 */

import React from "react";
import type { Metadata } from "next";
import { Header } from "../cache-demo/components/Header";
import { Footer } from "../cache-demo/components/Footer";
import { SuspenseVisualizer } from "./SuspenseVisualizer";

export const metadata: Metadata = {
  title: "Under the Hood: React Suspense — Next.js 16",
  description:
    "An educational deep dive into the network, compilation, and hydration mechanics of React Suspense in Next.js 16.",
};

export default function SuspenseDemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 flex-1 space-y-8">
        {/* Page Title */}
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-400 ring-1 ring-indigo-500/20">
            🔧 Technical Deep Dive
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            React Suspense Under the Hood
          </h2>
          <p className="mx-auto max-w-3xl text-base text-slate-400">
            Suspense is a network stream controller and compilation boundary.
            It splits your page into independent chunks, allowing pages to load faster,
            hydrate selectively, and stream HTML natively.
          </p>
        </div>

        {/* Technical Concepts Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 space-y-2">
            <div className="text-2xl">⏳</div>
            <h4 className="font-bold text-white text-sm">1. Lowers Time-to-First-Byte</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Instead of waiting for slow API or database requests to finish on the server, Next.js flushes the static layout immediately. The browser receives the initial HTML bytes within milliseconds.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 space-y-2">
            <div className="text-2xl">📦</div>
            <h4 className="font-bold text-white text-sm">2. Parallel Asset Preloading</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Because the shell arrives instantly, the browser discovers references to styles, scripts, and fonts immediately. It downloads them in parallel while the server waits for the actual database query to resolve.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 space-y-2">
            <div className="text-2xl">📡</div>
            <h4 className="font-bold text-white text-sm">3. Zero API Fetch Overhead</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              HTML chunks stream down the main page request channel using <code className="text-indigo-400">Transfer-Encoding: chunked</code>. No secondary Ajax calls, state variables, or useEffect fetches are needed.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 space-y-2">
            <div className="text-2xl">⚡</div>
            <h4 className="font-bold text-white text-sm">4. Selective Hydration</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              React hydrates the page incrementally. If a user clicks an element in the static shell while a slow component is still loading, React immediately prioritizes hydrating that area to make it interactive.
            </p>
          </div>
        </div>

        {/* Visualizer Component */}
        <SuspenseVisualizer />
      </main>

      <Footer />
    </div>
  );
}
