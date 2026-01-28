"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { WeatherData, weatherCodes } from "@/lib/api";
import { motion } from "framer-motion";
import { Droplets, Wind, ThermometerSun } from "lucide-react";

interface CurrentWeatherProps {
    data: WeatherData;
    city: string;
}

export function CurrentWeather({ data, city }: CurrentWeatherProps) {
    const { current } = data;
    const weatherInfo = weatherCodes[current.weather_code] || { label: "Unknown", icon: "❓" };

    return (
        <div className="flex flex-col items-center justify-center p-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center"
            >
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 drop-shadow-md">{city}</h1>
                <p className="text-xl text-white/80 mb-6">{weatherInfo.label}</p>

                <div className="flex items-center justify-center mb-8">
                    <span className="text-9xl mr-4 filter drop-shadow-lg">{weatherInfo.icon}</span>
                    <span className="text-8xl font-thin text-white drop-shadow-md">
                        {Math.round(current.temperature_2m)}°
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl mx-auto">
                    <GlassCard className="flex flex-col items-center justify-center py-6">
                        <span className="text-white/60 text-sm mb-1 uppercase tracking-wider">Feels Like</span>
                        <div className="flex items-center text-2xl font-semibold">
                            <ThermometerSun className="w-6 h-6 mr-2 text-white/80" />
                            {Math.round(current.apparent_temperature)}°
                        </div>
                    </GlassCard>

                    <GlassCard className="flex flex-col items-center justify-center py-6">
                        <span className="text-white/60 text-sm mb-1 uppercase tracking-wider">Condition</span>
                        <div className="text-xl font-semibold text-center">{weatherInfo.label}</div>
                    </GlassCard>

                    <GlassCard className="flex flex-col items-center justify-center py-6">
                        <span className="text-white/60 text-sm mb-1 uppercase tracking-wider">Time</span>
                        <div className="text-xl font-semibold">{current.is_day ? "Day" : "Night"}</div>
                    </GlassCard>
                </div>
            </motion.div>
        </div>
    );
}
