import { z } from 'zod';

// Weather API response schema
export const WeatherResponseSchema = z.object({
  name: z.string(),
  sys: z.object({
    country: z.string(),
  }),
  main: z.object({
    temp: z.number(),
    feels_like: z.number(),
    humidity: z.number(),
    pressure: z.number(),
  }),
  weather: z.array(z.object({
    id: z.number(),
    main: z.string(),
    description: z.string(),
    icon: z.string(),
  })),
  wind: z.object({
    speed: z.number(),
    deg: z.number().optional(),
  }),
  visibility: z.number().optional(),
});

export type WeatherData = z.infer<typeof WeatherResponseSchema>;

export const weatherService = {
  async getCurrentWeather(city: string): Promise<WeatherData> {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
    if (!apiKey) {
      throw new Error('OpenWeatherMap API key not configured');
    }

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found');
      }
      throw new Error('Failed to fetch weather data');
    }

    const data = await response.json();
    return WeatherResponseSchema.parse(data);
  },

  getWeatherIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  },
};
