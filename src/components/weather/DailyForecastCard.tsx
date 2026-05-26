
import { DailyForecast } from '@/types/weather';
import { Card } from '@/components/ui/card';
import { Sun, Cloud, CloudRain, Droplets } from 'lucide-react';
import { format } from 'date-fns';

interface DailyForecastCardProps {
  forecast: DailyForecast;
  isToday?: boolean;
}

const DailyForecastCard = ({ forecast, isToday }: DailyForecastCardProps) => {
  const getWeatherIcon = (iconCode: string) => {
    if (iconCode.includes('01')) return <Sun className="h-5 w-5 md:h-6 md:w-6 text-yellow-500" />;
    if (iconCode.includes('02') || iconCode.includes('03')) return <Cloud className="h-5 w-5 md:h-6 md:w-6 text-gray-500" />;
    if (iconCode.includes('09') || iconCode.includes('10')) return <CloudRain className="h-5 w-5 md:h-6 md:w-6 text-blue-500" />;
    return <Sun className="h-5 w-5 md:h-6 md:w-6 text-yellow-500" />;
  };

  const date = new Date(forecast.dt * 1000);
  const dayName = isToday ? 'Today' : format(date, 'EEE');

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-gray-200 hover:shadow-sm transition-all duration-200 min-w-[80px] md:min-w-[120px] h-[120px] md:h-[140px]">
      <div className="p-2 md:p-4 space-y-1.5 md:space-y-3 text-center">
        {/* Date */}
        <div>
          <p className="font-medium text-gray-800 text-xs md:text-sm">{dayName}</p>
        </div>

        {/* Weather icon */}
        <div className="flex justify-center">
          {getWeatherIcon(forecast.weather[0]?.icon || '01d')}
        </div>

        {/* Temperature */}
        <div className="space-y-0">
          <p className="text-sm md:text-lg font-bold text-gray-800">
            {Math.round(forecast.temp.max)}°
          </p>
          <p className="text-xs md:text-sm text-gray-500">
            {Math.round(forecast.temp.min)}°
          </p>
        </div>

        {/* Precipitation */}
        {forecast.pop > 0.1 && (
          <div className="flex flex-col items-center justify-center gap-0.5 text-xs md:text-sm text-blue-600">
            <div className="flex items-center gap-0.5 md:gap-1">
              <Droplets className="h-2.5 w-2.5 md:h-4 md:w-4" />
              <span>{Math.round(forecast.pop * 100)}%</span>
            </div>
            {forecast.precipitation_mm && forecast.precipitation_mm > 0 && (
              <span className="text-xs text-blue-600">{forecast.precipitation_mm.toFixed(1)}mm</span>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default DailyForecastCard;
