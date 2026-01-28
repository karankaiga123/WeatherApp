"use client";

import { useEffect, useState } from "react";
import { SearchBar } from "@/components/features/search-bar";
import { CurrentWeather } from "@/components/weather/current-weather";
import { ForecastList } from "@/components/weather/forecast-list";
import { searchCity, getWeatherData, WeatherData } from "@/lib/api";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<WeatherData | null>(null);
  const [city, setCity] = useState("London");
  const [bgClass, setBgClass] = useState("bg-default");

  // Fetch Logic
  const fetchWeather = async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const geoData = await searchCity(query);
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found");
      }

      const location = geoData.results[0];
      setCity(`${location.name}, ${location.country}`);

      const weather = await getWeatherData(location.latitude, location.longitude);
      setData(weather);

      determineBackground(weather.current.temperature_2m, weather.current.weather_code, weather.current.is_day);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Background Logic
  const determineBackground = (temp: number, code: number, isDay: number) => {
    if (isDay === 0) {
      setBgClass("bg-night");
      return;
    }

    // Rain/Snow/Clouds
    if ([51, 53, 55, 61, 63, 65, 71, 73, 75, 80, 81, 82, 95, 96, 99].includes(code)) {
      setBgClass("bg-rainy");
      return;
    }

    if (temp > 25) {
      setBgClass("bg-sunny");
    } else if (temp < 10) {
      setBgClass("bg-cold");
    } else {
      setBgClass("bg-default");
    }
  };

  // Initial Load
  useEffect(() => {
    fetchWeather("London");
  }, []);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start pt-12 pb-12 px-4">
      {/* Dynamic Background */}
      <div className={cn("aurora-bg transition-all duration-1000", bgClass)} />

      {/* Content */}
      <div className="z-10 w-full max-w-4xl space-y-8 animate-in fade-in zoom-in duration-700">
        <SearchBar onSearch={fetchWeather} />

        {loading && (
          <div className="flex flex-col items-center justify-center p-12 text-white">
            <Loader2 className="w-12 h-12 animate-spin mb-4" />
            <p className="text-xl animate-pulse">Fetching weather...</p>
          </div>
        )}

        {error && !loading && (
          <div className="text-center p-8 text-red-100 bg-red-500/20 backdrop-blur-md rounded-xl border border-red-200/30">
            <p className="text-lg font-medium">Error: {error}</p>
          </div>
        )}

        {!loading && data && (
          <>
            <CurrentWeather data={data} city={city} />
            <ForecastList data={data} />
          </>
        )}
      </div>

      {/* Footer / Credits */}
      <footer className="mt-16 text-white/40 text-sm">
        Data provided by Open-Meteo
      </footer>
    </main>
  );
}
