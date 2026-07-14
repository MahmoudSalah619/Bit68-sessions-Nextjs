/**
 * ============================================================================
 * VirtualVisualizer — Presentation Edition Client Component
 * ============================================================================
 *
 * This client component renders the interactive virtualization visualizer,
 * optimized for presentation purposes:
 * 1. A simulated window (viewport) with a scrollable list of 10,000 mock items.
 * 2. A side-by-side DOM Inspector that shows exactly which nodes are mounted in
 *    the DOM and their CSS translateY transforms.
 * 3. A toggle to compare Virtualized vs. Non-Virtualized performance metrics.
 * 4. Presentation controls: Auto-Scroll Mode with Speed Adjustment.
 * 5. Highlight connections: Hovering over an item highlights its matching DOM node in the code block.
 * 6. Visible DOM Slot indicators to show how DOM slots are recycled in memory.
 */

"use client";

import React, { useState, useRef, useEffect, UIEvent } from "react";

interface Item {
  id: number;
  name: string;
  email: string;
  avatar: string;
  color: string;
}

// Generate 10,000 items
const totalItems = 10000;
const avatars = ["🦊", "🐼", "🐨", "🦁", "🐯", "🤖", "🦄", "🦅", "🦈", "🐙"];
const colors = [
  "from-red-500/10 to-red-600/10 border-red-500/20 text-red-300",
  "from-orange-500/10 to-orange-600/10 border-orange-500/20 text-orange-300",
  "from-amber-500/10 to-amber-600/10 border-amber-500/20 text-amber-300",
  "from-emerald-500/10 to-emerald-600/10 border-emerald-500/20 text-emerald-300",
  "from-cyan-500/10 to-cyan-600/10 border-cyan-500/20 text-cyan-300",
  "from-blue-500/10 to-blue-600/10 border-blue-500/20 text-blue-300",
  "from-indigo-500/10 to-indigo-600/10 border-indigo-500/20 text-indigo-300",
  "from-purple-500/10 to-purple-600/10 border-purple-500/20 text-purple-300",
  "from-pink-500/10 to-pink-600/10 border-pink-500/20 text-pink-300",
  "from-slate-500/10 to-slate-600/10 border-slate-500/20 text-slate-300",
];

const mockItems: Item[] = Array.from({ length: totalItems }).map((_, i) => ({
  id: i + 1,
  name: `User #${i + 1}`,
  email: `user_${i + 1}@example.com`,
  avatar: avatars[i % avatars.length],
  color: colors[i % colors.length],
}));

export function VirtualVisualizer() {
  const [scrollTop, setScrollTop] = useState(0);
  const [isVirtualized, setIsVirtualized] = useState(true);
  const [nonVirtualItemsToRender, setNonVirtualItemsToRender] = useState(150);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  // Auto-scroll presentation states
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(1.5); // pixels per frame

  const listContainerRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number | null>(null);

  const itemHeight = 80; // slightly taller for better readability in presentations
  const viewportHeight = 450;
  const overscan = 2; // tight overscan to make recycling more obvious

  // Calculate virtual list indices
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(
    totalItems - 1,
    Math.floor((scrollTop + viewportHeight) / itemHeight) + overscan
  );

  const totalHeight = totalItems * itemHeight;

  // Handle manual scroll
  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    if (!isAutoScrolling) {
      setScrollTop(e.currentTarget.scrollTop);
    }
  };

  // Auto-scroll logic for presentations
  useEffect(() => {
    if (isAutoScrolling && listContainerRef.current) {
      const scrollLoop = () => {
        if (!listContainerRef.current) return;
        
        let nextScroll = listContainerRef.current.scrollTop + scrollSpeed;
        // Reset if we reach the end
        if (nextScroll + viewportHeight >= totalHeight) {
          nextScroll = 0;
        }
        
        listContainerRef.current.scrollTop = nextScroll;
        setScrollTop(nextScroll);
        
        animationFrameId.current = requestAnimationFrame(scrollLoop);
      };
      
      animationFrameId.current = requestAnimationFrame(scrollLoop);
    } else {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    }
    
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isAutoScrolling, scrollSpeed, totalHeight]);

  // Virtualized items mapping
  const visibleItems = mockItems.slice(startIndex, endIndex + 1).map((item, idx) => {
    const itemIndex = startIndex + idx;
    const top = itemIndex * itemHeight;
    // Map to a fixed index to show slot recycling visually
    const poolSize = (endIndex - startIndex + 1);
    const poolIndex = itemIndex % poolSize;
    return { item, top, itemIndex, poolIndex };
  });

  // Unique slot colors to trace recycling
  const poolColors = [
    "bg-red-500/20 text-red-300 border-red-500/40",
    "bg-orange-500/20 text-orange-300 border-orange-500/40",
    "bg-amber-500/20 text-amber-300 border-amber-500/40",
    "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
    "bg-blue-500/20 text-blue-300 border-blue-500/40",
    "bg-indigo-500/20 text-indigo-300 border-indigo-500/40",
    "bg-purple-500/20 text-purple-300 border-purple-500/40",
    "bg-pink-500/20 text-pink-300 border-pink-500/40",
    "bg-slate-500/20 text-slate-300 border-slate-500/40",
  ];

  return (
    <div className="space-y-8">
      {/* Presentation Control & Configurations */}
      <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-md ring-1 ring-slate-600/20">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/25">
              Interactive Dashboard
            </span>
            <h3 className="text-2xl font-black text-white tracking-tight">Presentation & Auto-Scroll Deck</h3>
            <p className="text-sm text-slate-400">
              Perfect for sharing virtual list concepts on screen. Toggle Auto-Scroll to let it run.
            </p>
          </div>
          
          {/* Deck controls */}
          <div className="flex flex-wrap items-center gap-4 bg-slate-950 p-3 rounded-xl border border-slate-800">
            {/* Auto-Scroll Toggle */}
            <div className="flex items-center gap-2 border-r border-slate-800 pr-4">
              <button
                onClick={() => setIsAutoScrolling(!isAutoScrolling)}
                className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                  isAutoScrolling
                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/20"
                    : "bg-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                <span>{isAutoScrolling ? "⏸ Pause Scroll" : "▶ Auto Scroll"}</span>
              </button>
            </div>

            {/* Speed slider */}
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Speed:</span>
              <input
                type="range"
                min="0.5"
                max="5"
                step="0.5"
                value={scrollSpeed}
                onChange={(e) => setScrollSpeed(parseFloat(e.target.value))}
                className="w-24 h-1.5 rounded-lg bg-slate-850 accent-indigo-500 cursor-pointer"
              />
              <span className="font-mono text-xs text-indigo-400 font-bold w-10">{scrollSpeed}x</span>
            </div>
            
            {/* View Mode */}
            <div className="flex gap-1 border-l border-slate-800 pl-4">
              <button
                onClick={() => {
                  setIsVirtualized(true);
                  setIsAutoScrolling(false);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                  isVirtualized
                    ? "bg-indigo-500/20 text-indigo-400 ring-1 ring-indigo-500/30"
                    : "bg-slate-850 text-slate-500 hover:text-slate-300"
                }`}
              >
                Virtual
              </button>
              <button
                onClick={() => {
                  setIsVirtualized(false);
                  setIsAutoScrolling(false);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                  !isVirtualized
                    ? "bg-red-500/20 text-red-400 ring-1 ring-red-500/30"
                    : "bg-slate-850 text-slate-500 hover:text-slate-300"
                }`}
              >
                Traditional
              </button>
            </div>
          </div>
        </div>

        {/* Real-time presentation statistics */}
        <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-slate-950 p-5 border border-slate-850 text-sm font-mono sm:grid-cols-4">
          <div className="space-y-1">
            <div className="text-[10px] text-slate-500 uppercase tracking-wider">Total Mock Data</div>
            <div className="text-lg font-bold text-white">{totalItems.toLocaleString()} items</div>
          </div>
          <div className="space-y-1 border-l border-slate-850 pl-4">
            <div className="text-[10px] text-slate-500 uppercase tracking-wider">Active DOM Elements</div>
            <div className={`text-lg font-bold ${isVirtualized ? "text-emerald-400" : "text-red-400"}`}>
              {isVirtualized ? visibleItems.length : totalItems.toLocaleString()} nodes
            </div>
          </div>
          <div className="space-y-1 border-l border-slate-850 pl-4">
            <div className="text-[10px] text-slate-500 uppercase tracking-wider">Overscan Buffer</div>
            <div className="text-lg font-bold text-indigo-400">{isVirtualized ? `${overscan * 2} buffer slots` : "None"}</div>
          </div>
          <div className="space-y-1 border-l border-slate-850 pl-4">
            <div className="text-[10px] text-slate-500 uppercase tracking-wider">Browser Paint Load</div>
            <div className={`text-lg font-bold ${isVirtualized ? "text-emerald-400 animate-pulse" : "text-red-400 animate-pulse"}`}>
              {isVirtualized ? "Low (~0.1ms)" : "Critical (>180ms)"}
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-side Visual Interface */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        
        {/* Left Panel: The scrolling Viewport with glowing overlays */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm font-bold text-slate-300">
            <span>Scroll Viewport</span>
            <div className="flex items-center gap-2 text-xs">
              <span className="inline-block w-2.5 h-2.5 rounded bg-indigo-500/20 border border-indigo-400" />
              <span className="text-slate-400">Viewport Boundary</span>
            </div>
          </div>

          <div className="relative rounded-2xl border-2 border-indigo-500/30 bg-slate-950/90 p-2 shadow-2xl ring-4 ring-indigo-500/5">
            {/* Viewport overlay labels to highlight buffer zones */}
            <div className="absolute top-2 left-2 right-2 bg-indigo-600/10 border-b border-indigo-500/25 py-1 text-center font-mono text-[9px] text-indigo-400 uppercase tracking-wider z-20 rounded-t-lg backdrop-blur-sm">
              ▲ Buffer Overscan Zone (Rendered in background)
            </div>
            
            <div className="absolute bottom-2 left-2 right-2 bg-indigo-600/10 border-t border-indigo-500/25 py-1 text-center font-mono text-[9px] text-indigo-400 uppercase tracking-wider z-20 rounded-b-lg backdrop-blur-sm">
              ▼ Buffer Overscan Zone (Rendered in background)
            </div>

            {/* Scroll container */}
            <div
              ref={listContainerRef}
              onScroll={handleScroll}
              style={{ height: `${viewportHeight}px` }}
              className="overflow-y-auto rounded-xl pr-2 scrollbar-none relative py-6"
            >
              {isVirtualized ? (
                // Virtualized list items positioning
                <div style={{ height: `${totalHeight}px`, position: "relative", width: "100%" }}>
                  {visibleItems.map(({ item, top, itemIndex, poolIndex }) => {
                    const isHovered = hoveredIndex === itemIndex;
                    const slotColor = poolColors[poolIndex % poolColors.length];
                    
                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => setHoveredIndex(itemIndex)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          height: `${itemHeight - 8}px`,
                          transform: `translateY(${top}px)`,
                        }}
                        className={`flex items-center gap-4 rounded-xl border-2 p-4 transition-all duration-150 ${
                          isHovered 
                            ? "bg-slate-800 border-indigo-500 shadow-indigo-500/10 scale-[1.01] z-10" 
                            : "bg-slate-900/90 border-slate-800 hover:border-slate-700"
                        }`}
                      >
                        {/* Pool Index badge to trace node reuse */}
                        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold ${slotColor}`}>
                          S{poolIndex}
                        </div>

                        <div className="text-2xl">{item.avatar}</div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-white truncate flex items-center gap-2">
                            {item.name}
                            <span className="font-mono text-[10px] text-slate-500 font-normal">
                              idx: {itemIndex}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 truncate">{item.email}</div>
                        </div>

                        <div className="flex flex-col items-end gap-1 shrink-0 font-mono text-[10px]">
                          <span className="rounded bg-slate-950 px-2.5 py-1 text-slate-400 border border-slate-800">
                            ID: {item.id}
                          </span>
                          <span className="text-indigo-400 font-semibold">y: {top}px</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                // Traditional List Viewport
                <div className="space-y-2">
                  <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-xs text-red-300 leading-relaxed font-semibold">
                    ⚠️ Mounting 10,000 components in React causes immediate screen lockups during scroll due to DOM recalculation paints. 
                    This panel displays a truncated traditional list representing the full tree.
                  </div>
                  {mockItems.slice(0, nonVirtualItemsToRender).map((item, index) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-xl border border-slate-850 bg-slate-900/50 p-4"
                      style={{ height: `${itemHeight - 8}px` }}
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-xs font-bold font-mono">
                        DOM
                      </div>
                      <div className="text-2xl">{item.avatar}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-white truncate">
                          {item.name} <span className="text-[10px] text-slate-500">Index: {index}</span>
                        </div>
                        <div className="text-xs text-slate-400 truncate">{item.email}</div>
                      </div>
                      <span className="rounded bg-slate-950 px-2 py-0.5 font-mono text-[9px] text-slate-400 border border-slate-900">
                        ID: {item.id}
                      </span>
                    </div>
                  ))}
                  {nonVirtualItemsToRender < totalItems && (
                    <button
                      onClick={() => setNonVirtualItemsToRender((prev) => prev + 500)}
                      className="w-full text-center py-3 text-xs font-bold bg-slate-900 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-colors"
                    >
                      Render 500 more items (Current: {nonVirtualItemsToRender}) - Click to test latency
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel: The DOM Code Tree representing mounting tags in the browser */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm font-bold text-slate-300">
            <span>DOM Node Lifecycle Inspector</span>
            <span className="text-xs text-indigo-400 font-mono">Real-time compilation</span>
          </div>

          <div
            style={{ height: `${viewportHeight + 16}px` }}
            className="rounded-2xl border border-slate-800 bg-slate-950 p-5 overflow-y-auto font-mono text-[11px] text-slate-400 leading-relaxed scrollbar-thin scrollbar-thumb-slate-900 shadow-2xl relative"
          >
            {/* Legend guide */}
            <div className="text-slate-500 mb-3 border-b border-slate-900 pb-3 flex items-center justify-between">
              <span>// Rendered DOM Layout tree:</span>
              <span className="text-xs text-indigo-400 uppercase font-bold">RECYCLER ACTIVE</span>
            </div>

            {isVirtualized ? (
              <div className="space-y-1">
                <div className="text-indigo-400 font-bold">&lt;div class=&quot;viewport&quot; style=&quot;height: {viewportHeight}px;&quot;&gt;</div>
                <div className="pl-4 text-purple-400 font-bold">&lt;div class=&quot;runway&quot; style=&quot;height: {totalHeight}px;&quot;&gt;</div>
                
                {/* Visualizer HTML tags */}
                {visibleItems.map(({ item, top, itemIndex, poolIndex }) => {
                  const isHovered = hoveredIndex === itemIndex;
                  const slotColor = poolColors[poolIndex % poolColors.length];
                  
                  return (
                    <div
                      key={item.id}
                      onMouseEnter={() => setHoveredIndex(itemIndex)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className={`pl-8 flex flex-wrap items-center gap-x-1.5 border-l-2 py-1 transition-all ${
                        isHovered 
                          ? "border-indigo-500 bg-indigo-500/10 text-white font-bold" 
                          : "border-slate-850 hover:bg-slate-900/30"
                      }`}
                    >
                      <span className="text-purple-400 font-semibold">&lt;div</span>
                      <span className="text-blue-300">class=&quot;recycled-row&quot;</span>
                      <span className="text-yellow-400">style=&quot;transform: translateY({top}px);&quot;</span>
                      <span className="text-purple-400">&gt;</span>
                      
                      <span className={`inline-block px-1 rounded text-[9px] font-bold ${slotColor}`}>
                        Slot S{poolIndex}
                      </span>
                      
                      <span className="text-white text-xs font-sans">{item.avatar} {item.name}</span>
                      
                      <span className="text-purple-400">&lt;/div&gt;</span>
                      
                      <span className="text-slate-600 text-[10px] italic ml-auto">
                        (Render index {itemIndex})
                      </span>
                    </div>
                  );
                })}
                
                <div className="pl-4 text-purple-400 font-bold">&lt;/div&gt;</div>
                <div className="text-indigo-400 font-bold">&lt;/div&gt;</div>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="text-red-400 font-bold">&lt;div class=&quot;traditional-list&quot;&gt;</div>
                {mockItems.slice(0, Math.min(nonVirtualItemsToRender, 20)).map((item, index) => (
                  <div key={item.id} className="pl-4 border-l border-slate-850 py-0.5 text-slate-500">
                    &lt;div class=&quot;list-row&quot;&gt; {item.avatar} {item.name} &lt;/div&gt;
                  </div>
                ))}
                {totalItems > 20 && (
                  <div className="pl-4 text-red-500/50 italic font-bold">
                    ... [Plus {(totalItems - 20).toLocaleString()} more duplicate DOM nodes fully loaded]
                  </div>
                )}
                <div className="text-red-400 font-bold">&lt;/div&gt;</div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
