import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable Cache Components — the unified successor to PPR, dynamicIO, and useCache.
  // This flag unlocks the "use cache" directive for component/function-level caching
  // and enables Partial Prerendering as default behavior in the App Router.
  cacheComponents: true,
};

export default nextConfig;
