export interface GeocodingResult {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country: string;
    admin1?: string;
}

export interface GeocodingResponse {
    results?: GeocodingResult[];
}

export interface WeatherData {
    current: {
        temperature_2m: number;
        weather_code: number;
        is_day: number;
        apparent_temperature: number;
    };
    hourly: {
        time: string[];
        temperature_2m: number[];
        weather_code: number[];
    };
    daily: {
        time: string[];
        weather_code: number[];
        temperature_2m_max: number[];
        temperature_2m_min: number[];
    };
}
