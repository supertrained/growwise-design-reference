import { WeatherData } from "@/types/weather";
import { Cloud, Sun, CloudRain, Thermometer, Wind, Droplets } from "lucide-react";

interface CompactWeatherDisplayProps {
  weatherData: WeatherData | null;
  isLoading?: boolean;
}

const CompactWeatherDisplay = ({ weatherData, isLoading }: CompactWeatherDisplayProps) => {
  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <div className="w-6 h-6 rounded-full bg-muted animate-pulse" />
        <span className="text-sm">Weather details loading...</span>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <div className="w-4 h-4 rounded-full bg-muted animate-pulse" />
        <span className="text-sm">Weather details loading...</span>
      </div>
    );
  }

  const getWeatherIcon = (iconCode: string) => {
    if (iconCode.startsWith('01')) return <Sun className="h-4 w-4 text-yellow-500" />;
    if (iconCode.startsWith('02') || iconCode.startsWith('03')) return <Cloud className="h-4 w-4 text-gray-400" />;
    if (iconCode.startsWith('09') || iconCode.startsWith('10')) return <CloudRain className="h-4 w-4 text-blue-500" />;
    return <Cloud className="h-4 w-4 text-gray-400" />;
  };

  const current = weatherData.current;
  const today = weatherData.daily[0];

  return (
    <div className="flex items-center gap-3">
      {/* Weather Icon & Temperature */}
      <div className="flex items-center gap-2">
        {getWeatherIcon(current.weather[0].icon)}
        <div className="flex flex-col">
          <span className="text-base font-medium text-gray-900">
            {Math.round(current.temp)}°
          </span>
          <span className="text-sm text-gray-600 capitalize">
            {current.weather[0].description}
          </span>
        </div>
      </div>

      {/* Additional Weather Info */}
      <div className="hidden sm:flex items-center gap-3 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <Thermometer className="h-3 w-3" />
          <span>{Math.round(today.temp.min)}°-{Math.round(today.temp.max)}°</span>
        </div>
        <div className="flex items-center gap-1">
          <Droplets className="h-3 w-3" />
          <span>{current.humidity}%</span>
        </div>
        {current.wind_speed > 0 && (
          <div className="flex items-center gap-1">
            <Wind className="h-3 w-3" />
            <span>{Math.round(current.wind_speed * 3.6)} km/h</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompactWeatherDisplay;