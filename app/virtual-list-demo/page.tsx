/**
 * ============================================================================
 * /virtual-list-demo — Educational Sub-Route Page
 * ============================================================================
 *
 * Illustrates DOM Virtualization (Windowing) concepts, showing how rendering
 * 10,000 items behaves versus rendering only what is visible in the viewport.
 */

import React from "react";
import type { Metadata } from "next";
import { Header } from "../cache-demo/components/Header";
import { Footer } from "../cache-demo/components/Footer";
import { VirtualVisualizer } from "./VirtualVisualizer";

export const metadata: Metadata = {
  title: "DOM Virtualization Explorer — Next.js 16",
  description:
    "An educational visualizer explaining virtualized list rendering, DOM node recycling, and viewport windowing.",
};

export default function VirtualListDemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col font-sans">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 flex-1 space-y-8">
        {/* Title Section */}
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-400 ring-1 ring-indigo-500/20">
            🎨 DOM Windowing & Recycle
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            List Virtualization Under the Hood
          </h2>
          <p className="mx-auto max-w-3xl text-sm text-slate-400">
            Rendering thousands of DOM elements degrades page responsiveness. Virtualization limits mounts
            strictly to the visible viewport boundaries, translating and recycling elements on the fly.
          </p>
        </div>

        {/* Concept Explanation Row */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 space-y-2">
            <h4 className="font-bold text-white text-sm">♻️ DOM Recycling</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Instead of creating new HTML tags when scrolling, list items are reused. As one item moves out of the top, its position shifts to the bottom and its text shifts to the new record.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 space-y-2">
            <h4 className="font-bold text-white text-sm">📍 Absolute Shifting</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Renders items absolutely positioned relative to a container whose height equals the *total* height of all rows combined. Elements translate downwards using CSS <code className="text-indigo-400">translateY()</code>.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 space-y-2">
            <h4 className="font-bold text-white text-sm">⚙️ Overscan Buffer</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Includes a buffer (e.g. 3 nodes) above and below the viewport boundary. This hides white space delays during fast swipes or inertia scrolls before elements compile.
            </p>
          </div>
        </div>

        {/* Visualizer Component */}
        <VirtualVisualizer />
      </main>

      <Footer />
    </div>
  );
}
