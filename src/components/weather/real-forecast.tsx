import { Card, CardContent } from '@/components/ui/card';
import { type ForecastDay } from '@/services/real-weather';

interface RealForecastProps {
  forecast: ForecastDay[];
}

export function RealForecast({ forecast }: RealForecastProps) {
  if (!forecast.length) return null;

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
              <div className="text-xs text-gray-600 dark:text-gray-400 mb-3 font-medium capitalize">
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
