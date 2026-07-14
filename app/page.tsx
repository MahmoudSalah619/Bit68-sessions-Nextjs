/**
 * ============================================================================
 * Office Sessions Hub — app/page.tsx
 * ============================================================================
 *
 * This is the homepage of the project, themed around "Office Sessions" —
 * a hands-on developer training workshop series designed to master modern
 * rendering, stream lifecycles, and front-end performance patterns.
 *
 * It features clean navigation cards linking to our three interactive modules:
 * 1. Cache Components Dashboard (/cache-demo)
 * 2. Suspense Stream Mechanics (/suspense-demo)
 * 3. List Virtualization Explorer (/virtual-list-demo)
 */

import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Decorative top lights */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 overflow-hidden">
        <div className="absolute left-1/4 -top-40 h-[350px] w-[500px] rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute right-1/4 -top-40 h-[350px] w-[500px] rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      {/* Main hero intro */}
      <header className="mx-auto max-w-7xl px-4 pt-20 pb-12 sm:px-6 text-center z-10 space-y-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-4 py-1.5 text-xs font-bold text-indigo-400 ring-1 ring-indigo-500/20">
          💻 Office Sessions Workshops
        </span>
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl max-w-3xl mx-auto leading-tight">
          Master Modern Web Engineering
        </h1>
        <p className="mx-auto max-w-2xl text-base text-slate-400">
          Interactive masterclass sessions covering component level caching, Suspense-driven network streams,
          and DOM node recycling engines. Select an office session below to start learning.
        </p>
      </header>

      {/* Interactive Deck Cards */}
      <main className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 z-10 w-full flex-1">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          
          {/* Card 1: Cache Components */}
          <div className="group relative rounded-2xl border border-slate-800 bg-slate-900/40 p-6 flex flex-col justify-between hover:bg-slate-900/70 hover:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/5 hover:-translate-y-1">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-2xl group-hover:scale-110 transition-transform">
                🟢
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] uppercase tracking-wider text-indigo-400 font-bold">Session #01</span>
                <h3 className="text-xl font-bold text-white tracking-tight">Cache Components Dashboard</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Explore the Next.js 16 rendering model where component level caching replaces PPR. 
                Witness static shell loads and dynamic widgets rendering on live delays.
              </p>
              <ul className="space-y-1.5 text-[11px] text-slate-500 font-mono">
                <li>• &quot;use cache&quot; data queries</li>
                <li>• Warm vs Cold cache checks</li>
                <li>• Server log cycle inspector</li>
              </ul>
            </div>
            
            <div className="mt-8 pt-4 border-t border-slate-850">
              <Link
                href="/cache-demo"
                className="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/10"
              >
                Join Session #01 →
              </Link>
            </div>
          </div>

          {/* Card 2: Suspense Deep Dive */}
          <div className="group relative rounded-2xl border border-slate-800 bg-slate-900/40 p-6 flex flex-col justify-between hover:bg-slate-900/70 hover:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/5 hover:-translate-y-1">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-2xl group-hover:scale-110 transition-transform">
                🌊
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] uppercase tracking-wider text-purple-400 font-bold">Session #02</span>
                <h3 className="text-xl font-bold text-white tracking-tight">Suspense Stream Deep Dive</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Understand the network layer mechanics. Demystify Time-to-First-Byte metrics, parallel asset loading, 
                progressive script swap tags, and selective element hydration.
              </p>
              <ul className="space-y-1.5 text-[11px] text-slate-500 font-mono">
                <li>• HTTP chunked streams</li>
                <li>• React $RC() node swaps</li>
                <li>• Interactive hydration test</li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-850">
              <Link
                href="/suspense-demo"
                className="inline-flex w-full items-center justify-center rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-purple-500 transition-colors shadow-lg shadow-purple-600/10"
              >
                Join Session #02 →
              </Link>
            </div>
          </div>

          {/* Card 3: List Virtualization */}
          <div className="group relative rounded-2xl border border-slate-800 bg-slate-900/40 p-6 flex flex-col justify-between hover:bg-slate-900/70 hover:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/5 hover:-translate-y-1">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-2xl group-hover:scale-110 transition-transform">
                ♻️
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-400 font-bold">Session #03</span>
                <h3 className="text-xl font-bold text-white tracking-tight">DOM List Virtualization</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Inspect how high-performance lists recycling is driven on screen. Trace absolute position translation 
                properties, active viewports, and background buffer buffers.
              </p>
              <ul className="space-y-1.5 text-[11px] text-slate-500 font-mono">
                <li>• 10k items scroll engine</li>
                <li>• Interactive presentation scroller</li>
                <li>• Live DOM tag inspector</li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-850">
              <Link
                href="/virtual-list-demo"
                className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-600/10"
              >
                Join Session #03 →
              </Link>
            </div>
          </div>

        </div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500 z-10 bg-slate-950/40">
        Office Sessions Masterclass &middot; Next.js 16 Training Lab &middot; All rights reserved.
      </footer>
    </div>
  );
}
