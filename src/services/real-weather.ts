import { z } from 'zod';

// Geocoding response schema
export const GeocodingResponseSchema = z.array(z.object({
  name: z.string(),
  country: z.string(),
  admin1: z.string().optional(), // State/region
  latitude: z.number(),
  longitude: z.number(),
}));

// Open-Meteo weather response schema (flexible)
export const OpenMeteoResponseSchema = z.object({
  current: z.object({
    temperature_2m: z.number(),
    relative_humidity_2m: z.number(),
    apparent_temperature: z.number(),
    weather_code: z.number(),
    wind_speed_10m: z.number(),
    wind_direction_10m: z.number(),
    pressure_msl: z.number().optional(),
  }).optional(),
  daily: z.object({
    time: z.array(z.string()),
    temperature_2m_max: z.array(z.number()),
    temperature_2m_min: z.array(z.number()),
    weather_code: z.array(z.number()),
  }).optional(),
});

// Weather data format matching our existing interface
export interface WeatherData {
  name: string;
  sys: { country: string };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
    deg: number;
  };
  visibility?: number;
}

export interface ForecastDay {
  day: string;
  tempHigh: number;
  tempLow: number;
  condition: string;
  icon: string;
  description: string;
}

// WMO Weather codes to conditions mapping
const weatherCodeMap: Record<number, { main: string; description: string; icon: string }> = {
  0: { main: 'Clear', description: 'clear sky', icon: '01d' },
  1: { main: 'Clear', description: 'mainly clear', icon: '01d' },
  2: { main: 'Clouds', description: 'partly cloudy', icon: '02d' },
  3: { main: 'Clouds', description: 'overcast', icon: '03d' },
  45: { main: 'Mist', description: 'fog', icon: '50d' },
  48: { main: 'Mist', description: 'depositing rime fog', icon: '50d' },
  51: { main: 'Drizzle', description: 'light drizzle', icon: '09d' },
  53: { main: 'Drizzle', description: 'moderate drizzle', icon: '09d' },
  55: { main: 'Drizzle', description: 'dense drizzle', icon: '09d' },
  56: { main: 'Drizzle', description: 'light freezing drizzle', icon: '09d' },
  57: { main: 'Drizzle', description: 'dense freezing drizzle', icon: '09d' },
  61: { main: 'Rain', description: 'slight rain', icon: '10d' },
  63: { main: 'Rain', description: 'moderate rain', icon: '10d' },
  65: { main: 'Rain', description: 'heavy rain', icon: '10d' },
  66: { main: 'Rain', description: 'light freezing rain', icon: '13d' },
  67: { main: 'Rain', description: 'heavy freezing rain', icon: '13d' },
  71: { main: 'Snow', description: 'slight snow fall', icon: '13d' },
  73: { main: 'Snow', description: 'moderate snow fall', icon: '13d' },
  75: { main: 'Snow', description: 'heavy snow fall', icon: '13d' },
  77: { main: 'Snow', description: 'snow grains', icon: '13d' },
  80: { main: 'Rain', description: 'slight rain showers', icon: '09d' },
  81: { main: 'Rain', description: 'moderate rain showers', icon: '09d' },
  82: { main: 'Rain', description: 'violent rain showers', icon: '09d' },
  85: { main: 'Snow', description: 'slight snow showers', icon: '13d' },
  86: { main: 'Snow', description: 'heavy snow showers', icon: '13d' },
  95: { main: 'Thunderstorm', description: 'thunderstorm', icon: '11d' },
  96: { main: 'Thunderstorm', description: 'thunderstorm with slight hail', icon: '11d' },
  99: { main: 'Thunderstorm', description: 'thunderstorm with heavy hail', icon: '11d' },
};

export const realWeatherService = {
  async geocodeCity(cityName: string) {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
    );
    
    if (!response.ok) {
      throw new Error('Failed to find city');
    }
    
    const data = await response.json();
    const results = GeocodingResponseSchema.parse(data.results || []);
    
    if (results.length === 0) {
      throw new Error('City not found');
    }
    
    return results[0];
  },

  async getCurrentWeather(cityName: string): Promise<WeatherData> {
    // First, get coordinates for the city
    const location = await this.geocodeCity(cityName);

    // Then get weather data using coordinates
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=5`
    );

    if (!weatherResponse.ok) {
      throw new Error('Failed to fetch weather data');
    }

    const weatherData = await weatherResponse.json();

    // Log the actual response to debug
    console.log('Weather API Response:', weatherData);

    // Check if current data exists, if not use daily data for current weather
    let currentWeather, temp, humidity, windSpeed, pressure, feelsLike, weatherCode;

    if (weatherData.current) {
      // Use current data if available
      currentWeather = weatherCodeMap[weatherData.current.weather_code] || weatherCodeMap[0];
      temp = weatherData.current.temperature_2m;
      humidity = weatherData.current.relative_humidity_2m;
      windSpeed = weatherData.current.wind_speed_10m;
      pressure = weatherData.current.pressure_msl || 1013;
      feelsLike = weatherData.current.apparent_temperature;
      weatherCode = weatherData.current.weather_code;
    } else if (weatherData.daily && weatherData.daily.temperature_2m_max && weatherData.daily.temperature_2m_max[0]) {
      // Fall back to today's daily data
      weatherCode = weatherData.daily.weather_code[0] || 0;
      currentWeather = weatherCodeMap[weatherCode] || weatherCodeMap[0];
      temp = (weatherData.daily.temperature_2m_max[0] + weatherData.daily.temperature_2m_min[0]) / 2;
      humidity = 65; // Default value
      windSpeed = 5; // Default value
      pressure = 1013; // Default value
      feelsLike = temp;
    } else {
      throw new Error('No weather data available');
    }

    return {
      name: location.name,
      sys: { country: location.country },
      main: {
        temp: Math.round(temp),
        feels_like: Math.round(feelsLike),
        humidity: Math.round(humidity),
        pressure: Math.round(pressure),
      },
      weather: [{
        id: weatherCode,
        main: currentWeather.main,
        description: currentWeather.description,
        icon: currentWeather.icon,
      }],
      wind: {
        speed: Math.round(windSpeed * 10) / 10,
        deg: weatherData.current?.wind_direction_10m || 180,
      },
    };
  },

  async getForecast(cityName: string): Promise<ForecastDay[]> {
    const location = await this.geocodeCity(cityName);

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=5`
    );

    if (!weatherResponse.ok) {
      throw new Error('Failed to fetch forecast data');
    }

    const weatherData = await weatherResponse.json();

    if (!weatherData.daily || !weatherData.daily.time) {
      throw new Error('No forecast data available');
    }

    const dayNames = ['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday'];

    return weatherData.daily.time.slice(0, 5).map((date: string, index: number) => {
      const weatherCondition = weatherCodeMap[weatherData.daily.weather_code[index]] || weatherCodeMap[0];

      return {
        day: dayNames[index],
        tempHigh: Math.round(weatherData.daily.temperature_2m_max[index]),
        tempLow: Math.round(weatherData.daily.temperature_2m_min[index]),
        condition: weatherCondition.main,
        icon: weatherCondition.icon,
        description: weatherCondition.description,
      };
    });
  },

  getWeatherIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  },
};
