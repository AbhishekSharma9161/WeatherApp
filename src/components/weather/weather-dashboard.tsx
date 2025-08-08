import { useState } from 'react';
import { MapPin, Thermometer, Droplets, Wind, Eye, Gauge } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { realWeatherService as weatherService } from '@/services/real-weather';
import { type WeatherData, type ForecastDay } from '@/services/real-weather';
import { ModeToggle } from '@/components/weather/mode-toggle';
import { CityAutocomplete } from '@/components/weather/city-autocomplete';
import { RealForecast } from '@/components/weather/real-forecast';

export function WeatherDashboard() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<{ lat: number; lon: number } | null>(null);

  const handleSearch = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherService.getCurrentWeather(city),
        weatherService.getForecast(city)
      ]);
      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCitySelect = (cityData: any) => {
    setSelectedCity({ lat: cityData.lat, lon: cityData.lon });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500 rounded-lg">
              <Thermometer className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              WeatherApp
            </h1>
          </div>
          <ModeToggle />
        </div>

        {/* Search */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardContent className="p-6">
            <CityAutocomplete
              value={city}
              onChange={setCity}
              onSelect={handleCitySelect}
              loading={loading}
              onSubmit={handleSearch}
            />
          </CardContent>
        </Card>

        {/* Error */}
        {error && (
          <Card className="mb-8 border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
            <CardContent className="p-4">
              <p className="text-red-600 dark:text-red-400">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Weather Info */}
        {weather && (
          <div className="space-y-6">
            {/* Main Weather Card */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-blue-500" />
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {weather.name}, {weather.sys.country}
                    </h2>
                  </div>
                  <Badge variant="secondary" className="text-sm">
                    {weather.weather[0].description}
                  </Badge>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <img
                      src={weatherService.getWeatherIconUrl(weather.weather[0].icon)}
                      alt={weather.weather[0].description}
                      className="w-20 h-20"
                    />
                    <div>
                      <div className="text-6xl font-bold text-gray-900 dark:text-white">
                        {Math.round(weather.main.temp)}°
                      </div>
                      <div className="text-lg text-gray-600 dark:text-gray-300">
                        Feels like {Math.round(weather.main.feels_like)}°
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {weather.weather[0].main}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weather Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Droplets className="h-5 w-5 text-blue-500" />
                    Humidity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {weather.main.humidity}%
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Wind className="h-5 w-5 text-green-500" />
                    Wind Speed
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {weather.wind.speed} m/s
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Gauge className="h-5 w-5 text-purple-500" />
                    Pressure
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {weather.main.pressure} hPa
                  </div>
                </CardContent>
              </Card>

              {weather.visibility && (
                <Card className="border-0 shadow-lg">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Eye className="h-5 w-5 text-orange-500" />
                      Visibility
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                      {(weather.visibility / 1000).toFixed(1)} km
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* 5-Day Forecast */}
            <RealForecast forecast={forecast} />
          </div>
        )}

        {/* Welcome Message */}
        {!weather && !error && (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <Thermometer className="h-16 w-16 text-blue-500 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                Welcome to WeatherApp
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Enter a city name to get current weather information
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
