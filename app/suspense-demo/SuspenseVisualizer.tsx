/**
 * ============================================================================
 * SuspenseVisualizer — Client Component
 * ============================================================================
 *
 * This client component drives the interactive illustrations on the
 * /suspense-demo page, demonstrating:
 *
 * 1. Blocking vs. Streaming timelines.
 * 2. An interactive hydration tester.
 * 3. An inspector showing raw chunked HTTP transmission and the React
 *    $RC (Replace Child) script execution.
 */

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

type SimulationMode = "blocking" | "streaming";

export function SuspenseVisualizer() {
  const [mode, setMode] = useState<SimulationMode>("streaming");
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // States for the rendering simulation timeline
  const [statusHero, setStatusHero] = useState<"pending" | "ready">("pending");
  const [statusComments, setStatusComments] = useState<"pending" | "ready">("pending");
  const [statusProfile, setStatusProfile] = useState<"pending" | "ready">("pending");
  
  // Interactive hydration test states
  const [hydrationTime, setHydrationTime] = useState<number | null>(null);
  const [clickCount, setClickCount] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  // Raw HTML HTTP chunk preview tab
  const [activeChunkTab, setActiveChunkTab] = useState<"shell" | "chunk1" | "chunk2">("shell");

  // Reset the timeline simulation
  const resetSimulation = () => {
    setTime(0);
    setStatusHero("pending");
    setStatusComments("pending");
    setStatusProfile("pending");
    setIsRunning(true);
  };

  // Run timeline ticking simulation
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning) {
      timer = setInterval(() => {
        setTime((prev) => {
          const next = prev + 0.1;
          
          if (mode === "streaming") {
            // Streaming mode: elements appear progressively as they resolve
            if (next >= 1.0) setStatusHero("ready");
            if (next >= 2.5) setStatusProfile("ready");
            if (next >= 4.0) {
              setStatusComments("ready");
              setIsRunning(false);
              return 4.0;
            }
          } else {
            // Blocking mode: nothing is ready until the slowest one finishes (4.0s)
            if (next >= 4.0) {
              setStatusHero("ready");
              setStatusProfile("ready");
              setStatusComments("ready");
              setIsRunning(false);
              return 4.0;
            }
          }
          return Number(next.toFixed(1));
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isRunning, mode]);

  // Simulate hydration check
  useEffect(() => {
    // Page load delay simulation before hydration occurs
    const timer = setTimeout(() => {
      setIsHydrated(true);
      setHydrationTime(1.5);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8">
      {/* Simulation Selector & Metrics */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl backdrop-blur-md">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">Interactive Lifecycle Simulator</h3>
            <p className="text-sm text-slate-400">Select a rendering model and click Start to watch how the server responds.</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => {
                setMode("blocking");
                setIsRunning(false);
                setTime(0);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                mode === "blocking"
                  ? "bg-red-500/25 text-red-400 ring-1 ring-red-500/50"
                  : "bg-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              Traditional SSR (Blocking)
            </button>
            <button
              onClick={() => {
                setMode("streaming");
                setIsRunning(false);
                setTime(0);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                mode === "streaming"
                  ? "bg-indigo-500/25 text-indigo-400 ring-1 ring-indigo-500/50"
                  : "bg-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              Next.js 16 Streaming
            </button>
          </div>
        </div>

        {/* Visual Timeline Bar */}
        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between text-sm text-slate-400 font-mono">
            <span>Server Response Timeline</span>
            <span className="text-indigo-400 font-bold">{time.toFixed(1)}s elapsed</span>
          </div>

          <div className="relative h-4 w-full rounded-full bg-slate-950 overflow-hidden ring-1 ring-slate-800">
            {/* Progress marker */}
            <div
              className={`absolute top-0 bottom-0 left-0 transition-all duration-100 ${
                mode === "blocking" ? "bg-red-500" : "bg-indigo-500"
              }`}
              style={{ width: `${(time / 4) * 100}%` }}
            />
            {/* Delay indicators */}
            <div className="absolute left-[25%] top-0 bottom-0 border-l border-dashed border-slate-700/80" />
            <div className="absolute left-[62.5%] top-0 bottom-0 border-l border-dashed border-slate-700/80" />
          </div>

          <div className="flex justify-between text-[11px] text-slate-500 font-mono">
            <span>0.0s (Request Start)</span>
            <span>1.0s (Hero Banner ready)</span>
            <span>2.5s (Profile Card ready)</span>
            <span>4.0s (Comments ready)</span>
          </div>
        </div>

        {/* Grid showing simulated components in the viewport */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Component 1: Hero Banner */}
          <div
            className={`rounded-xl p-4 transition-all duration-300 ring-1 ${
              statusHero === "ready"
                ? "bg-slate-800/80 ring-slate-700/40 text-slate-100 shadow-md"
                : "bg-slate-900/30 ring-dashed ring-slate-800 text-slate-600"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-slate-500">Component A</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                  statusHero === "ready"
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-amber-500/10 text-amber-400"
                }`}
              >
                {statusHero === "ready" ? "Rendered" : "Waiting for Server"}
              </span>
            </div>
            <h4 className="mt-3 text-sm font-semibold">Hero Banner</h4>
            {statusHero === "ready" ? (
              <div className="mt-2 text-xs text-slate-400">
                🚀 Rendered and displayed instantly.
              </div>
            ) : (
              <div className="mt-2 space-y-2">
                <div className="h-2 w-full rounded bg-slate-800 animate-pulse" />
                <div className="h-2 w-3/4 rounded bg-slate-800 animate-pulse" />
              </div>
            )}
          </div>

          {/* Component 2: User Profile */}
          <div
            className={`rounded-xl p-4 transition-all duration-300 ring-1 ${
              statusProfile === "ready"
                ? "bg-slate-800/80 ring-slate-700/40 text-slate-100 shadow-md"
                : "bg-slate-900/30 ring-dashed ring-slate-800 text-slate-600"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-slate-500">Component B</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                  statusProfile === "ready"
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-amber-500/10 text-amber-400"
                }`}
              >
                {statusProfile === "ready" ? "Rendered" : "Waiting for Server"}
              </span>
            </div>
            <h4 className="mt-3 text-sm font-semibold">User Profile</h4>
            {statusProfile === "ready" ? (
              <div className="mt-2 text-xs text-slate-400">
                👤 Resolved dynamically in 2.5s.
              </div>
            ) : (
              <div className="mt-2 space-y-2">
                <div className="h-2 w-full rounded bg-slate-800 animate-pulse" />
                <div className="h-2 w-3/4 rounded bg-slate-800 animate-pulse" />
              </div>
            )}
          </div>

          {/* Component 3: Comments Feed */}
          <div
            className={`rounded-xl p-4 transition-all duration-300 ring-1 ${
              statusComments === "ready"
                ? "bg-slate-800/80 ring-slate-700/40 text-slate-100 shadow-md"
                : "bg-slate-900/30 ring-dashed ring-slate-800 text-slate-600"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-slate-500">Component C</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                  statusComments === "ready"
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-amber-500/10 text-amber-400"
                }`}
              >
                {statusComments === "ready" ? "Rendered" : "Waiting for Server"}
              </span>
            </div>
            <h4 className="mt-3 text-sm font-semibold">Comments Feed</h4>
            {statusComments === "ready" ? (
              <div className="mt-2 text-xs text-slate-400">
                💬 Slow query completed after 4.0s.
              </div>
            ) : (
              <div className="mt-2 space-y-2">
                <div className="h-2 w-full rounded bg-slate-800 animate-pulse" />
                <div className="h-2 w-3/4 rounded bg-slate-800 animate-pulse" />
              </div>
            )}
          </div>
        </div>

        {/* Action Button & Metrics */}
        <div className="mt-6 flex flex-col gap-4 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={resetSimulation}
            disabled={isRunning}
            className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 disabled:opacity-50"
          >
            {isRunning ? "Simulating..." : "Start Simulation"}
          </button>
          
          <div className="grid grid-cols-2 gap-4 text-xs font-mono text-slate-400 sm:flex sm:gap-6">
            <div>
              Time to First Byte:{" "}
              <span className={mode === "streaming" ? "text-emerald-400" : "text-red-400"}>
                {mode === "streaming" ? "0.05s (Immediate)" : "4.0s (Blocked)"}
              </span>
            </div>
            <div>
              Browser Loading Assets:{" "}
              <span className={mode === "streaming" ? "text-emerald-400" : "text-slate-500"}>
                {mode === "streaming" ? "Starts at 0.05s" : "Starts at 4.0s"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Segment 2: Raw Network Chunk / Script Swap Inspector */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl backdrop-blur-md">
        <h3 className="text-xl font-bold text-white">HTTP Streaming & script insertion</h3>
        <p className="text-sm text-slate-400">
          How React delivers updates inside a single, continuous HTTP connection using raw script tags.
        </p>

        {/* Chunk selector tabs */}
        <div className="mt-6 flex border-b border-slate-800 text-sm">
          <button
            onClick={() => setActiveChunkTab("shell")}
            className={`pb-3 pr-4 font-mono font-medium transition-colors ${
              activeChunkTab === "shell" ? "border-b-2 border-indigo-500 text-white" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            1. Static HTML Shell (Sent immediately)
          </button>
          <button
            onClick={() => setActiveChunkTab("chunk1")}
            className={`pb-3 px-4 font-mono font-medium transition-colors ${
              activeChunkTab === "chunk1" ? "border-b-2 border-indigo-500 text-white" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            2. Stream Chunk 1 (Profile at 2.5s)
          </button>
          <button
            onClick={() => setActiveChunkTab("chunk2")}
            className={`pb-3 px-4 font-mono font-medium transition-colors ${
              activeChunkTab === "chunk2" ? "border-b-2 border-indigo-500 text-white" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            3. Stream Chunk 2 (Comments at 4.0s)
          </button>
        </div>

        {/* Code display boxes */}
        <div className="mt-4 rounded-lg bg-slate-950 p-4 ring-1 ring-slate-800">
          {activeChunkTab === "shell" && (
            <pre className="overflow-x-auto text-xs text-slate-300 font-mono leading-relaxed">
{`<!-- HTTP Header: Transfer-Encoding: chunked -->
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="/_next/static/css/styles.css" />
  <script src="/_next/static/chunks/main-app.js" async></script>
</head>
<body>
  <div id="layout-root">
    <header><h1>App Header</h1></header>
    
    <!-- React placeholder boundary for Suspense (B:1) -->
    <!-- The fallback (loading skeleton) is loaded in place immediately -->
    <!--$-->
    <template id="B:1"></template>
    <div id="skeleton-placeholder-1">
      <div class="skeleton-shimmer">Loading profile...</div>
    </div>
    <!--/$-->
  </div>
</body>
</html>`}
            </pre>
          )}

          {activeChunkTab === "chunk1" && (
            <pre className="overflow-x-auto text-xs text-slate-300 font-mono leading-relaxed">
{`<!-- Promise resolves on server: React writes this chunk to the open HTTP connection -->

<!-- 1. The payload is sent inside a template tag, hidden from screen layout -->
<div hidden id="S:1">
  <div class="profile-card border rounded p-4">
    <h2>Jordan Mitchell</h2>
    <p>Senior Systems Engineer</p>
  </div>
</div>

<!-- 2. React pushes a runtime call to swap template "S:1" into boundary "B:1" -->
<script>
  $RC("S:1", "B:1") // React Client runtime: Replace Child helper function
</script>

<!-- Note: The connection stays open! -->`}
            </pre>
          )}

          {activeChunkTab === "chunk2" && (
            <pre className="overflow-x-auto text-xs text-slate-300 font-mono leading-relaxed">
{`<!-- Final promise resolves: Comments database call completed -->

<div hidden id="S:2">
  <div class="comments-box">
    <p>💬 Great explanation of streaming SSR! — Sarah C.</p>
    <p>💬 Next.js 16 cache Components is a game changer. — Alex R.</p>
  </div>
</div>

<script>
  $RC("S:2", "B:2") // Swapping comment box html into placeholder B:2
</script>

<!-- 3. Final chunks sent, HTTP connection terminates status 200 OK -->`}
            </pre>
          )}
        </div>
        
        <div className="mt-4 rounded-lg bg-indigo-500/10 p-4 border border-indigo-500/20 text-xs text-slate-300">
          <strong className="text-indigo-400">Under the Hood:</strong> Notice that Next.js doesn&apos;t use separate AJAX calls for these sections. The React client runtime receives raw text chunks down the main HTML request channel and executes the inline swap script <code className="text-white bg-slate-800 px-1 py-0.5 rounded">$RC()</code> to dynamically replace loading skeletons with actual HTML, instantly!
        </div>
      </div>

      {/* Segment 3: Hydration & Selective Interaction Zone */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl backdrop-blur-md">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-xl font-bold text-white">Hydration & Interactive Responsiveness Test</h3>
            <p className="text-sm text-slate-400">
              Without Suspense, you cannot click or interact with *any* part of the page until the *entire* HTML document is downloaded and fully hydrated.
            </p>
            <p className="text-sm text-slate-400">
              With Suspense, static parts of the page hydrate and become interactive **while other portions are still waiting on data or loading**.
            </p>
          </div>

          {/* Hydration indicator box */}
          <div className="rounded-xl bg-slate-950 p-4 ring-1 ring-slate-800 min-w-[200px] text-center font-mono">
            <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Page Hydration Status</div>
            <div className="mt-2 flex items-center justify-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${isHydrated ? "bg-emerald-400 animate-pulse" : "bg-amber-400 animate-pulse"}`} />
              <span className={`text-sm ${isHydrated ? "text-emerald-400" : "text-amber-400"}`}>
                {isHydrated ? "HYDRATED (Interactive)" : "Hydrating..."}
              </span>
            </div>
            {hydrationTime && (
              <div className="mt-2 text-[10px] text-slate-500">Hydrated in {hydrationTime}s</div>
            )}
          </div>
        </div>

        {/* Live interaction widget */}
        <div className="mt-6 rounded-lg bg-slate-800/30 p-6 ring-1 ring-slate-700/30">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h4 className="text-sm font-semibold text-white">Interactive counter component</h4>
              <p className="text-xs text-slate-400 mt-1">
                Try clicking this counter button. With Suspense, it remains interactive even while other components load in.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setClickCount((c) => c + 1)}
                className="rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-4 py-2 hover:shadow-lg hover:shadow-emerald-600/10 transition-all"
              >
                Click Me: {clickCount}
              </button>
              <button
                onClick={() => setClickCount(0)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-300"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center bg-slate-900 border border-slate-800 rounded-xl p-4">
        <div>
          <h4 className="font-bold text-white text-sm">Want to see Cache Components in action?</h4>
          <p className="text-xs text-slate-400 mt-1">Visit our cached dashboard demo to see component level caching combined with streaming.</p>
        </div>
        <Link href="/cache-demo" className="text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-white transition-all">
          View Cache Demo →
        </Link>
      </div>
    </div>
  );
}
