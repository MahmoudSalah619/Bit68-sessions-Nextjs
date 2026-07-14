/**
 * ============================================================================
 * WeatherWidget — DYNAMIC Server Component (NO cache)
 * ============================================================================
 *
 * WHY NO "use cache"?
 * Weather data is inherently real-time. It changes frequently and should
 * reflect current conditions on every request. Additionally, the temperature
 * includes a random variance to simulate real-time changes, making each
 * response unique.
 *
 * STREAMING NOTE:
 * This is one of four dynamic sections on the page. Because each has a
 * random delay, you can watch them stream in at different times on each
 * refresh, demonstrating that Suspense boundaries are independent.
 * ============================================================================
 */

import { getWeatherData } from "@/lib/demo-data";
import { ComponentBadge } from "./ComponentBadge";

export async function WeatherWidget() {
  console.log("[Weather] Dynamic render — executing on every request");

  const data = await getWeatherData();
  const renderedAt = new Date().toISOString();

  return (
    <div className="rounded-xl bg-slate-800/60 p-6 ring-1 ring-slate-700/50">
      {/* Badge */}
      <ComponentBadge
        type="dynamic"
        name="WeatherWidget"
        fetchedAt={data.fetchedAt}
        renderedAt={renderedAt}
      />

      <h3 className="mt-3 text-lg font-semibold text-white">
        🌤️ Weather
      </h3>

      {/* Current weather */}
      <div className="mt-4 flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-500/20 text-3xl ring-1 ring-amber-500/20">
          {data.weather.icon}
        </div>
        <div>
          <p className="text-3xl font-bold text-white">
            {data.weather.temperature}°F
          </p>
          <p className="text-sm text-slate-400">{data.weather.condition}</p>
          <p className="text-xs text-slate-500">
            {data.weather.location}
          </p>
        </div>
      </div>

      {/* Details row */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-lg bg-slate-700/40 p-2.5 text-center">
          <p className="text-xs text-slate-500">Feels Like</p>
          <p className="text-sm font-semibold text-slate-300">
            {data.weather.feelsLike}°F
          </p>
        </div>
        <div className="rounded-lg bg-slate-700/40 p-2.5 text-center">
          <p className="text-xs text-slate-500">Humidity</p>
          <p className="text-sm font-semibold text-slate-300">
            {data.weather.humidity}%
          </p>
        </div>
        <div className="rounded-lg bg-slate-700/40 p-2.5 text-center">
          <p className="text-xs text-slate-500">Wind</p>
          <p className="text-sm font-semibold text-slate-300">
            {data.weather.windSpeed} mph
          </p>
        </div>
      </div>

      {/* 5-day forecast */}
      <div className="mt-4 grid grid-cols-5 gap-2">
        {data.weather.forecast.map((day) => (
          <div
            key={day.day}
            className="rounded-lg bg-slate-700/30 p-2 text-center ring-1 ring-slate-700/30"
          >
            <p className="text-xs font-medium text-slate-400">{day.day}</p>
            <p className="my-1 text-lg">{day.icon}</p>
            <p className="text-xs text-slate-300">{day.high}°</p>
            <p className="text-xs text-slate-500">{day.low}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}
