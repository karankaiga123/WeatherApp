import { GeocodingResponse, WeatherData } from "./types";
export * from "./types";

const GEOCODING_API = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

export async function searchCity(query: string): Promise<GeocodingResponse> {
    const response = await fetch(
        `${GEOCODING_API}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
    );
    if (!response.ok) throw new Error("Failed to search city");
    return response.json();
}

export async function getWeatherData(lat: number, lon: number): Promise<WeatherData> {
    const params = new URLSearchParams({
        latitude: lat.toString(),
        longitude: lon.toString(),
        current: "temperature_2m,weather_code,is_day,apparent_temperature",
        hourly: "temperature_2m,weather_code",
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        timezone: "auto",
    });

    const response = await fetch(`${WEATHER_API}?${params.toString()}`);
    if (!response.ok) throw new Error("Failed to fetch weather data");
    return response.json();
}

// Helper to get weather icon/label from code
export const weatherCodes: Record<number, { label: string; icon: string }> = {
    0: { label: "Clear sky", icon: "☀️" },
    1: { label: "Mainly clear", icon: "🌤️" },
    2: { label: "Partly cloudy", icon: "⛅" },
    3: { label: "Overcast", icon: "☁️" },
    45: { label: "Fog", icon: "🌫️" },
    48: { label: "Depositing rime fog", icon: "🌫️" },
    51: { label: "Light drizzle", icon: "🌦️" },
    53: { label: "Moderate drizzle", icon: "🌦️" },
    55: { label: "Dense drizzle", icon: "🌦️" },
    61: { label: "Slight rain", icon: "🌧️" },
    63: { label: "Moderate rain", icon: "🌧️" },
    65: { label: "Heavy rain", icon: "🌧️" },
    71: { label: "Slight snow", icon: "❄️" },
    73: { label: "Moderate snow", icon: "❄️" },
    75: { label: "Heavy snow", icon: "❄️" },
    77: { label: "Snow grains", icon: "❄️" },
    80: { label: "Showers", icon: "🌧️" },
    81: { label: "Heavy showers", icon: "🌧️" },
    82: { label: "Violent showers", icon: "⛈️" },
    95: { label: "Thunderstorm", icon: "⚡" },
    96: { label: "Thunderstorm with hail", icon: "⚡" },
    99: { label: "Thunderstorm with heavy hail", icon: "⚡" },
};
