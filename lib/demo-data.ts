/**
 * ============================================================================
 * DEMO DATA LAYER — lib/demo-data.ts
 * ============================================================================
 *
 * This file provides all mock data for the Cache Components demo.
 *
 * KEY DESIGN DECISIONS:
 * - No external APIs or databases — everything is self-contained.
 * - Delays are simulated with setTimeout to mimic real-world latency.
 * - Cached data functions use 2–3s delays (only felt on first render).
 * - Dynamic data functions use 1–5s random delays (felt every request).
 * - Every function returns a `fetchedAt` ISO timestamp so we can visually
 *   prove whether a component is serving cached or fresh data.
 * - Console instrumentation logs every fetch start/end with timing.
 *
 * ============================================================================
 */

import { connection } from "next/server";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Simulate a slow database/network call */
async function simulateDelay(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

/** Random integer between min (inclusive) and max (inclusive) */
function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Generate a consistent random delay for cached functions (2000–3000ms) */
function cachedDelay(): number {
  return randomBetween(2000, 3000);
}

/** Generate a random delay for dynamic functions (1000–5000ms) */
function dynamicDelay(): number {
  return randomBetween(1000, 5000);
}

// ---------------------------------------------------------------------------
// Type Definitions
// ---------------------------------------------------------------------------

export interface HeroBannerData {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  backgroundGradient: string;
  fetchedAt: string;
}

export interface Statistic {
  id: string;
  label: string;
  value: string;
  change: number; // percentage change
  trend: "up" | "down" | "neutral";
  icon: string; // emoji
}

export interface StatisticsData {
  stats: Statistic[];
  fetchedAt: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  readTime: string;
  category: string;
  categoryColor: string;
}

export interface ArticlesData {
  articles: Article[];
  fetchedAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string; // emoji avatar
  lastLogin: string;
  memberSince: string;
  plan: string;
}

export interface UserData {
  user: UserProfile;
  fetchedAt: string;
}

export interface Notification {
  id: string;
  type: "info" | "warning" | "success" | "error";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface NotificationsData {
  notifications: Notification[];
  unreadCount: number;
  fetchedAt: string;
}

export interface Order {
  id: string;
  product: string;
  amount: string;
  status: "shipped" | "processing" | "delivered" | "cancelled";
  date: string;
  trackingId: string;
}

export interface OrdersData {
  orders: Order[];
  fetchedAt: string;
}

export interface WeatherInfo {
  location: string;
  temperature: number;
  condition: string;
  icon: string; // emoji
  humidity: number;
  windSpeed: number;
  feelsLike: number;
  forecast: { day: string; high: number; low: number; icon: string }[];
}

export interface WeatherData {
  weather: WeatherInfo;
  fetchedAt: string;
}

// ---------------------------------------------------------------------------
// CACHED DATA FUNCTIONS
// ---------------------------------------------------------------------------
// These functions simulate slow database calls. When used inside components
// with "use cache", they will only run once. On subsequent requests, the
// entire component output (including the result of these functions) is
// served from cache — so these functions never re-execute until the cache
// is invalidated.
// ---------------------------------------------------------------------------

/**
 * Fetch hero banner content.
 * Simulates a CMS database query (2–3s delay).
 */
export async function getHeroBanner(): Promise<HeroBannerData> {
  const label = "[HeroBanner]";
  const delay = cachedDelay();
  console.log(`${label} Fetching data... (simulated ${delay}ms delay)`);

  const start = performance.now();
  await simulateDelay(delay);
  const elapsed = Math.round(performance.now() - start);

  console.log(`${label} Data fetched in ${elapsed}ms`);

  return {
    title: "Next.js 16 Cache Components",
    subtitle:
      "Experience the future of web rendering. Cache what's static, stream what's dynamic — all in one page.",
    ctaText: "Read the Docs →",
    ctaLink: "https://nextjs.org/docs/app/api-reference/directives/use-cache",
    backgroundGradient: "from-indigo-600 via-purple-600 to-pink-500",
    fetchedAt: new Date().toISOString(),
  };
}

/**
 * Fetch site-wide statistics.
 * Simulates an analytics database aggregation (2–3s delay).
 */
export async function getStatistics(): Promise<StatisticsData> {
  const label = "[Statistics]";
  const delay = cachedDelay();
  console.log(`${label} Fetching data... (simulated ${delay}ms delay)`);

  const start = performance.now();
  await simulateDelay(delay);
  const elapsed = Math.round(performance.now() - start);

  console.log(`${label} Data fetched in ${elapsed}ms`);

  return {
    stats: [
      {
        id: "users",
        label: "Total Users",
        value: "284,391",
        change: 12.5,
        trend: "up",
        icon: "👥",
      },
      {
        id: "revenue",
        label: "Revenue",
        value: "$1.42M",
        change: 8.2,
        trend: "up",
        icon: "💰",
      },
      {
        id: "growth",
        label: "Growth Rate",
        value: "23.1%",
        change: -2.4,
        trend: "down",
        icon: "📈",
      },
      {
        id: "sessions",
        label: "Active Sessions",
        value: "12,847",
        change: 0,
        trend: "neutral",
        icon: "⚡",
      },
    ],
    fetchedAt: new Date().toISOString(),
  };
}

/**
 * Fetch latest articles.
 * Simulates a blog CMS query (2–3s delay).
 */
export async function getLatestArticles(): Promise<ArticlesData> {
  const label = "[Articles]";
  const delay = cachedDelay();
  console.log(`${label} Fetching data... (simulated ${delay}ms delay)`);

  const start = performance.now();
  await simulateDelay(delay);
  const elapsed = Math.round(performance.now() - start);

  console.log(`${label} Data fetched in ${elapsed}ms`);

  return {
    articles: [
      {
        id: "1",
        title: "Understanding Cache Components in Next.js 16",
        excerpt:
          'Learn how the new "use cache" directive transforms the way we think about server rendering and caching in modern web applications.',
        author: "Sarah Chen",
        publishedAt: "2026-07-10",
        readTime: "8 min read",
        category: "Tutorial",
        categoryColor: "bg-blue-100 text-blue-800",
      },
      {
        id: "2",
        title: "From PPR to Cache Components: A Migration Guide",
        excerpt:
          "Step-by-step guide on migrating from the experimental PPR flag to the stable Cache Components API in Next.js 16.",
        author: "Alex Rivera",
        publishedAt: "2026-07-08",
        readTime: "12 min read",
        category: "Guide",
        categoryColor: "bg-green-100 text-green-800",
      },
      {
        id: "3",
        title: "Streaming SSR: The Key to Fast Web Applications",
        excerpt:
          "Deep dive into how React Suspense and streaming server rendering work together to deliver exceptional user experiences.",
        author: "Mika Tanaka",
        publishedAt: "2026-07-05",
        readTime: "6 min read",
        category: "Deep Dive",
        categoryColor: "bg-purple-100 text-purple-800",
      },
    ],
    fetchedAt: new Date().toISOString(),
  };
}

// ---------------------------------------------------------------------------
// DYNAMIC DATA FUNCTIONS
// ---------------------------------------------------------------------------
// These functions simulate personalized or real-time data that must be
// fetched on every single request. They are used in components that do NOT
// have "use cache", so the function body runs on every render.
//
// Random delays (1–5s) demonstrate that different dynamic sections stream
// in at different times, showcasing Suspense-based progressive rendering.
//
// IMPORTANT: We call `await connection()` before using Math.random().
// In the Cache Components model, Math.random() is treated as a dynamic
// data source. Using it without first signaling dynamic intent (via
// connection(), cookies(), headers(), etc.) causes a prerender error.
// connection() tells Next.js: "this code must run at request time."
// ---------------------------------------------------------------------------

/**
 * Fetch the current authenticated user's profile.
 * Simulates a user session lookup (1–5s random delay).
 */
export async function getCurrentUser(): Promise<UserData> {
  await connection(); // Signal: this function needs request-time execution
  const label = "[CurrentUser]";
  const delay = dynamicDelay();
  console.log(`${label} Dynamic fetch started (simulated ${delay}ms delay)`);

  const start = performance.now();
  await simulateDelay(delay);
  const elapsed = Math.round(performance.now() - start);

  console.log(`${label} Dynamic fetch completed in ${elapsed}ms`);

  return {
    user: {
      id: "usr_29x7k",
      name: "Jordan Mitchell",
      email: "jordan@example.com",
      role: "Senior Engineer",
      avatar: "👤",
      lastLogin: new Date().toISOString(),
      memberSince: "2024-03-15",
      plan: "Enterprise",
    },
    fetchedAt: new Date().toISOString(),
  };
}

/**
 * Fetch user notifications.
 * Simulates a notifications service query (1–5s random delay).
 */
export async function getNotifications(): Promise<NotificationsData> {
  await connection(); // Signal: this function needs request-time execution
  const label = "[Notifications]";
  const delay = dynamicDelay();
  console.log(`${label} Dynamic fetch started (simulated ${delay}ms delay)`);

  const start = performance.now();
  await simulateDelay(delay);
  const elapsed = Math.round(performance.now() - start);

  console.log(`${label} Dynamic fetch completed in ${elapsed}ms`);

  const notifications: Notification[] = [
    {
      id: "n1",
      type: "success",
      title: "Deployment Complete",
      message: "Your app was successfully deployed to production.",
      time: "2 minutes ago",
      read: false,
    },
    {
      id: "n2",
      type: "warning",
      title: "High Memory Usage",
      message: "Server memory usage exceeded 85% threshold.",
      time: "15 minutes ago",
      read: false,
    },
    {
      id: "n3",
      type: "info",
      title: "New Team Member",
      message: "Alex Rivera joined the engineering team.",
      time: "1 hour ago",
      read: true,
    },
    {
      id: "n4",
      type: "error",
      title: "Build Failed",
      message: "CI pipeline failed on branch feature/auth.",
      time: "3 hours ago",
      read: true,
    },
    {
      id: "n5",
      type: "info",
      title: "Weekly Report Ready",
      message: "Your performance analytics report is available.",
      time: "5 hours ago",
      read: true,
    },
  ];

  return {
    notifications,
    unreadCount: notifications.filter((n) => !n.read).length,
    fetchedAt: new Date().toISOString(),
  };
}

/**
 * Fetch recent orders.
 * Simulates an e-commerce order history query (1–5s random delay).
 */
export async function getRecentOrders(): Promise<OrdersData> {
  await connection(); // Signal: this function needs request-time execution
  const label = "[RecentOrders]";
  const delay = dynamicDelay();
  console.log(`${label} Dynamic fetch started (simulated ${delay}ms delay)`);

  const start = performance.now();
  await simulateDelay(delay);
  const elapsed = Math.round(performance.now() - start);

  console.log(`${label} Dynamic fetch completed in ${elapsed}ms`);

  return {
    orders: [
      {
        id: "ORD-7829",
        product: "Next.js Enterprise License",
        amount: "$2,499.00",
        status: "delivered",
        date: "2026-07-12",
        trackingId: "TRK-889241",
      },
      {
        id: "ORD-7830",
        product: "Cloud Hosting Plan (Annual)",
        amount: "$1,199.00",
        status: "shipped",
        date: "2026-07-11",
        trackingId: "TRK-889355",
      },
      {
        id: "ORD-7831",
        product: "Premium Support Package",
        amount: "$499.00",
        status: "processing",
        date: "2026-07-10",
        trackingId: "—",
      },
      {
        id: "ORD-7832",
        product: "Developer Toolkit Pro",
        amount: "$89.00",
        status: "cancelled",
        date: "2026-07-09",
        trackingId: "—",
      },
    ],
    fetchedAt: new Date().toISOString(),
  };
}

/**
 * Fetch current weather data.
 * Simulates a third-party weather API call (1–5s random delay).
 */
export async function getWeatherData(): Promise<WeatherData> {
  await connection(); // Signal: this function needs request-time execution
  const label = "[Weather]";
  const delay = dynamicDelay();
  console.log(`${label} Dynamic fetch started (simulated ${delay}ms delay)`);

  const start = performance.now();
  await simulateDelay(delay);
  const elapsed = Math.round(performance.now() - start);

  console.log(`${label} Dynamic fetch completed in ${elapsed}ms`);

  return {
    weather: {
      location: "San Francisco, CA",
      temperature: 68 + Math.floor(Math.random() * 10),
      condition: "Partly Cloudy",
      icon: "⛅",
      humidity: 55 + Math.floor(Math.random() * 20),
      windSpeed: 8 + Math.floor(Math.random() * 12),
      feelsLike: 65 + Math.floor(Math.random() * 10),
      forecast: [
        { day: "Tue", high: 72, low: 58, icon: "☀️" },
        { day: "Wed", high: 68, low: 55, icon: "🌤️" },
        { day: "Thu", high: 65, low: 52, icon: "🌧️" },
        { day: "Fri", high: 70, low: 56, icon: "⛅" },
        { day: "Sat", high: 74, low: 60, icon: "☀️" },
      ],
    },
    fetchedAt: new Date().toISOString(),
  };
}
