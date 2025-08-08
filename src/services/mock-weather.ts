import { WeatherData } from './weather';

// Weather conditions with their corresponding icons
const weatherConditions = [
  { main: 'Clear', description: 'clear sky', icon: '01d' },
  { main: 'Clouds', description: 'few clouds', icon: '02d' },
  { main: 'Clouds', description: 'scattered clouds', icon: '03d' },
  { main: 'Clouds', description: 'broken clouds', icon: '04d' },
  { main: 'Rain', description: 'light rain', icon: '10d' },
  { main: 'Rain', description: 'moderate rain', icon: '10d' },
  { main: 'Thunderstorm', description: 'thunderstorm', icon: '11d' },
  { main: 'Snow', description: 'light snow', icon: '13d' },
  { main: 'Mist', description: 'mist', icon: '50d' },
];

// Common cities with their country codes
const cityDatabase = {
  'delhi': { country: 'IN' },
  'mumbai': { country: 'IN' },
  'london': { country: 'GB' },
  'paris': { country: 'FR' },
  'new york': { country: 'US' },
  'tokyo': { country: 'JP' },
  'sydney': { country: 'AU' },
  'berlin': { country: 'DE' },
  'moscow': { country: 'RU' },
  'beijing': { country: 'CN' },
  'dubai': { country: 'AE' },
  'singapore': { country: 'SG' },
  'toronto': { country: 'CA' },
  'madrid': { country: 'ES' },
  'rome': { country: 'IT' },
  'amsterdam': { country: 'NL' },
  'stockholm': { country: 'SE' },
  'oslo': { country: 'NO' },
  'zurich': { country: 'CH' },
  'vienna': { country: 'AT' },
};

// Simple hash function to generate consistent random values for a city
function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

// Generate consistent random values based on city name
function getRandomValue(city: string, min: number, max: number, seed: number = 0): number {
  const hash = simpleHash(city + seed.toString());
  const normalizedHash = hash / 2147483647; // Normalize to 0-1
  return min + (normalizedHash * (max - min));
}

export const mockWeatherService = {
  async getCurrentWeather(city: string): Promise<WeatherData> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const cityLower = city.toLowerCase();
    
    // Check if city exists in our database
    const cityInfo = cityDatabase[cityLower as keyof typeof cityDatabase];
    if (!cityInfo) {
      throw new Error('City not found');
    }

    // Generate consistent weather data based on city name
    const conditionIndex = Math.floor(getRandomValue(city, 0, weatherConditions.length));
    const weather = weatherConditions[conditionIndex];
    
    const temp = getRandomValue(city, -10, 35); // Temperature range
    const humidity = getRandomValue(city, 30, 90, 1); // Humidity range
    const windSpeed = getRandomValue(city, 0, 15, 2); // Wind speed range
    const pressure = getRandomValue(city, 1000, 1030, 3); // Pressure range
    const visibility = getRandomValue(city, 5000, 10000, 4); // Visibility range

    return {
      name: city.charAt(0).toUpperCase() + city.slice(1).toLowerCase(),
      sys: {
        country: cityInfo.country,
      },
      main: {
        temp: Math.round(temp * 10) / 10,
        feels_like: Math.round((temp + getRandomValue(city, -3, 3, 5)) * 10) / 10,
        humidity: Math.round(humidity),
        pressure: Math.round(pressure),
      },
      weather: [{
        id: 800 + conditionIndex,
        main: weather.main,
        description: weather.description,
        icon: weather.icon,
      }],
      wind: {
        speed: Math.round(windSpeed * 10) / 10,
        deg: Math.round(getRandomValue(city, 0, 360, 6)),
      },
      visibility: Math.round(visibility),
    };
  },

  getWeatherIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  },
};
