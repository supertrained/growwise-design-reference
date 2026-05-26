
import { CurrentWeather } from '@/types/weather';
import { Card } from '@/components/ui/card';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Sun
} from 'lucide-react';

interface CurrentWeatherCardProps {
  weather: CurrentWeather;
}

const CurrentWeatherCard = ({ weather }: CurrentWeatherCardProps) => {
  const getWeatherIcon = (iconCode: string) => {
    // Map weather icons to Lucide icons
    if (iconCode.includes('01')) return <Sun className="h-5 w-5 md:h-6 md:w-6 text-yellow-500" />;
    if (iconCode.includes('02') || iconCode.includes('03')) return <Sun className="h-5 w-5 md:h-6 md:w-6 text-yellow-400" />;
    return <Sun className="h-5 w-5 md:h-6 md:w-6 text-yellow-500" />;
  };

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-sky-100 border-none shadow-sm backdrop-blur-sm min-w-[80px] md:min-w-[120px] h-[120px] md:h-[140px]">
      <div className="p-2 md:p-4 space-y-1.5 md:space-y-3 text-center">
        {/* Header */}
        <div>
          <p className="font-medium text-gray-800 text-xs md:text-sm">Now</p>
        </div>

        {/* Weather icon */}
        <div className="flex justify-center">
          {getWeatherIcon(weather.weather[0]?.icon || '01d')}
        </div>

        {/* Temperature */}
        <div className="space-y-0">
          <p className="text-sm md:text-lg font-bold text-gray-800">
            {Math.round(weather.temp)}°
          </p>
          <p className="text-xs md:text-sm text-gray-500 capitalize truncate">
            {weather.weather[0]?.description?.split(' ')[0] || 'Clear'}
          </p>
        </div>

        {/* Basic weather details */}
        <div className="space-y-1">
          <div className="grid grid-cols-2 gap-1 md:gap-2 text-xs md:text-sm">
            <div className="flex items-center justify-center gap-0.5 md:gap-1">
              <Droplets className="h-2.5 w-2.5 md:h-4 md:w-4 text-blue-500" />
              <span>{weather.humidity}%</span>
            </div>
            <div className="flex items-center justify-center gap-0.5 md:gap-1">
              <Wind className="h-2.5 w-2.5 md:h-4 md:w-4 text-gray-500" />
              <span>{Math.round(weather.wind_speed)}m/s</span>
            </div>
          </div>
          {weather.precipitation_mm && weather.precipitation_mm > 0 && (
            <div className="text-center text-xs text-blue-600">
              {weather.precipitation_mm.toFixed(1)}mm
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default CurrentWeatherCard;
