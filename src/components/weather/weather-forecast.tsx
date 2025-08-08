import { Card, CardContent } from '@/components/ui/card';

interface ForecastDay {
  day: string;
  tempHigh: number;
  tempLow: number;
  condition: string;
  icon: string;
  description: string;
}

interface WeatherForecastProps {
  cityName: string;
}

// Generate forecast data based on city name for consistency
function generateForecast(cityName: string): ForecastDay[] {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  
  // Weather patterns that can occur
  const weatherTypes = [
    { condition: 'Clear', icon: '01d', description: 'Sunny' },
    { condition: 'Clouds', icon: '02d', description: 'Partly Cloudy' },
    { condition: 'Clouds', icon: '03d', description: 'Cloudy' },
    { condition: 'Rain', icon: '10d', description: 'Rainy' },
    { condition: 'Thunderstorm', icon: '11d', description: 'Stormy' },
    { condition: 'Snow', icon: '13d', description: 'Snowy' },
    { condition: 'Mist', icon: '50d', description: 'Misty' },
  ];

  // Simple hash function for consistent randomness based on city
  const hash = (str: string, seed: number) => {
    let hash = 0;
    const combined = str + seed.toString();
    for (let i = 0; i < combined.length; i++) {
      hash = ((hash << 5) - hash) + combined.charCodeAt(i);
      hash = hash & hash;
    }
    return Math.abs(hash);
  };

  return days.map((day, index) => {
    const weatherIndex = hash(cityName, index) % weatherTypes.length;
    const weather = weatherTypes[weatherIndex];
    
    const baseTemp = 15 + (hash(cityName, index + 10) % 20); // 15-35°C range
    const tempVariation = hash(cityName, index + 20) % 10; // 0-10°C variation
    
    return {
      day,
      tempHigh: Math.round(baseTemp + tempVariation / 2),
      tempLow: Math.round(baseTemp - tempVariation / 2),
      condition: weather.condition,
      icon: weather.icon,
      description: weather.description,
    };
  });
}

export function WeatherForecast({ cityName }: WeatherForecastProps) {
  const forecast = generateForecast(cityName);

  return (
    <Card className="border-0 shadow-lg overflow-hidden">
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          5-Day Forecast
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {forecast.map((day) => (
            <div
              key={day.day}
              className="bg-gradient-to-br from-blue-100/80 to-blue-200/60 dark:from-blue-900/30 dark:to-blue-800/20 
                         backdrop-blur-sm rounded-xl p-4 text-center border border-blue-200/30 dark:border-blue-700/30
                         hover:from-blue-200/80 hover:to-blue-300/60 dark:hover:from-blue-800/40 dark:hover:to-blue-700/30
                         transition-all duration-200 hover:scale-105"
            >
              {/* Day */}
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {day.day}
              </div>
              
              {/* Weather Icon */}
              <div className="flex justify-center mb-3">
                <img
                  src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                  alt={day.description}
                  className="w-12 h-12"
                />
              </div>
              
              {/* Weather Description */}
              <div className="text-xs text-gray-600 dark:text-gray-400 mb-3 font-medium">
                {day.description}
              </div>
              
              {/* Temperature Range */}
              <div className="space-y-1">
                <div className="text-lg font-bold text-gray-900 dark:text-white">
                  {day.tempHigh}°
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {day.tempLow}°
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
