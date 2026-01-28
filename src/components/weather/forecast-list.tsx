"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { WeatherData, weatherCodes } from "@/lib/api";

interface ForecastListProps {
    data: WeatherData;
}

export function ForecastList({ data }: ForecastListProps) {
    // Get next 24 hours (slice 0-24)
    const hourly = data.hourly.time.slice(0, 24).map((t, i) => ({
        time: new Date(t).toLocaleTimeString([], { hour: '2-digit', hour12: true }),
        temp: Math.round(data.hourly.temperature_2m[i]),
        code: data.hourly.weather_code[i],
    }));

    // Get next 7 days
    const daily = data.daily.time.map((t, i) => ({
        date: new Date(t).toLocaleDateString([], { weekday: 'short' }),
        max: Math.round(data.daily.temperature_2m_max[i]),
        min: Math.round(data.daily.temperature_2m_min[i]),
        code: data.daily.weather_code[i],
    }));

    return (
        <div className="w-full max-w-4xl mx-auto mt-12 space-y-8">
            {/* Hourly Forecast */}
            <div>
                <h3 className="text-white/80 text-lg font-medium mb-4 px-2">Hourly Forecast</h3>
                <GlassCard className="p-4 overflow-x-auto">
                    <div className="flex space-x-8 min-w-max pb-2">
                        {hourly.map((h, i) => (
                            <div key={i} className="flex flex-col items-center space-y-2">
                                <span className="text-sm text-white/70 whitespace-nowrap">{h.time}</span>
                                <span className="text-2xl">{weatherCodes[h.code]?.icon || "❓"}</span>
                                <span className="text-lg font-semibold">{h.temp}°</span>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </div>

            {/* Daily Forecast */}
            <div>
                <h3 className="text-white/80 text-lg font-medium mb-4 px-2">7-Day Forecast</h3>
                <div className="space-y-3">
                    {daily.map((d, i) => (
                        <GlassCard key={i} className="flex items-center justify-between py-4 px-6 hover:bg-white/5 transition-colors">
                            <span className="w-16 font-medium text-lg">{d.date}</span>
                            <div className="flex items-center flex-1 justify-center">
                                <span className="text-2xl mr-4">{weatherCodes[d.code]?.icon || "❓"}</span>
                                <span className="text-white/60 text-sm hidden sm:block">{weatherCodes[d.code]?.label}</span>
                            </div>
                            <div className="w-24 text-right">
                                <span className="font-semibold">{d.max}°</span>
                                <span className="text-white/50 mx-2">/</span>
                                <span className="text-white/70">{d.min}°</span>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </div>
    );
}
