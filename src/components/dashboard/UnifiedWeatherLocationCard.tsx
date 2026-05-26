import { useState } from "react";
import { GardenLocation } from "@/types";
import { WeatherData } from "@/types/weather";
import { MapPin, ChevronDown, ChevronUp, Cloud, Sun, CloudRain, Thermometer, Wind, Droplets, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
interface UnifiedWeatherLocationCardProps {
  gardenLocation: GardenLocation | null;
  weatherData: WeatherData | null;
  isLoading?: boolean;
}
const UnifiedWeatherLocationCard = ({
  gardenLocation,
  weatherData,
  isLoading
}: UnifiedWeatherLocationCardProps) => {
  const [showForecast, setShowForecast] = useState(false);
  const getWeatherIcon = (iconCode: string) => {
    if (iconCode?.startsWith('01')) return <Sun className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500" />;
    if (iconCode?.startsWith('02') || iconCode?.startsWith('03')) return <Cloud className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />;
    if (iconCode?.startsWith('09') || iconCode?.startsWith('10')) return <CloudRain className="h-4 w-4 sm:h-5 sm:w-5 text-sky-500" />;
    return <Cloud className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />;
  };
  if (!gardenLocation) {
    return <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-3 border border-amber-200/50 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
            <MapPin className="h-4 w-4 text-amber-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-amber-800 text-sm">No garden location set</h3>
            <p className="text-xs text-amber-700">Add your location in Profile to see local weather</p>
          </div>
        </div>
      </div>;
  }
  return <div className="bg-card rounded-xl border-2 border-slate-100 shadow-iso overflow-hidden transition-all duration-150 active:scale-[0.98] active:shadow-md">
      {/* Main Card Content */}
      <div className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
          {/* Location Section */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-100 to-blue-200 flex items-center justify-center flex-shrink-0">
              <MapPin className="h-4 w-4 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-card-foreground text-base leading-tight truncate">
                {gardenLocation.address}
              </h3>
              {gardenLocation.hardiness_zone && <p className="text-sm text-muted-foreground">
                  Zone {gardenLocation.hardiness_zone}
                </p>}
            </div>
          </div>

          {/* Current Weather Section */}
          {weatherData && !isLoading ? <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="flex items-center gap-2">
                {getWeatherIcon(weatherData.current.weather[0].icon)}
                <div className="text-center md:text-left">
                  <div className="text-3xl font-bold text-card-foreground">
                    {Math.round(weatherData.current.temp)}°
                  </div>
                  <div className="text-sm text-muted-foreground capitalize leading-tight my-2">
                    {weatherData.current.weather[0].description}
                  </div>
                  <div className="text-sm text-sky-500 font-medium">
                    {(weatherData.current.precipitation_mm || 0).toFixed(1)}mm
                  </div>
                </div>
              </div>
            </div> : isLoading ? <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="w-6 h-6 rounded-full bg-muted animate-pulse" />
              <div className="space-y-1">
                <div className="w-10 h-5 bg-muted animate-pulse rounded" />
                <div className="w-14 h-3 bg-muted animate-pulse rounded" />
              </div>
            </div> : <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="w-5 h-5 rounded-full bg-muted animate-pulse" />
              <span className="text-base text-muted-foreground">Weather details loading...</span>
            </div>}

          {/* Forecast Preview Section */}
          {weatherData && !isLoading && <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Min/Max</div>
                  <div className="text-base font-medium text-card-foreground">
                    {Math.round(weatherData.daily[0].temp.min)}° / {Math.round(weatherData.daily[0].temp.max)}°
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Droplets className="h-4 w-4" />
                    <span>{weatherData.current.humidity}%</span>
                  </div>
                  {weatherData.current.wind_speed > 0 && <div className="flex items-center gap-1">
                      <Wind className="h-4 w-4" />
                      <span>{Math.round(weatherData.current.wind_speed * 3.6)} km/h</span>
                    </div>}
                </div>
              </div>
              
              <Button variant="ghost" size="sm" onClick={() => setShowForecast(!showForecast)} className={cn(
                "flex items-center gap-1 text-sm transition-colors p-1",
                showForecast 
                  ? "bg-accent text-accent-foreground" 
                  : "text-muted-foreground hover:text-card-foreground"
              )}>
                <Calendar className="h-4 w-4" />
                More
                {showForecast ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </div>}
        </div>
      </div>

      {/* Expandable Forecast Section with Animation */}
      <div className={cn("overflow-hidden transition-all duration-300 ease-in-out", showForecast ? "max-h-96 opacity-100" : "max-h-0 opacity-0")}>
        {weatherData && <div className="border-t border-border p-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-1.5 w-full bg-gradient-to-br from-sky-100 to-blue-200 p-2 rounded-lg">
              {weatherData.daily.slice(1, 7).map((day, index) => {
            const date = new Date(day.dt * 1000);
            const dayName = date.toLocaleDateString('en-US', {
              weekday: 'short'
            });
            return <div key={day.dt} className={cn("text-center p-1.5 bg-card rounded-lg border border-border shadow-sm transition-all duration-200 min-h-[100px] sm:min-h-[90px] flex flex-col justify-between", `delay-${index * 50}`, showForecast ? "transform translate-y-0" : "transform translate-y-2")}>
                    <div className="text-xs sm:text-sm text-muted-foreground mb-0.5 font-medium">{dayName}</div>
                    <div className="flex justify-center mb-0.5 flex-1 items-center">
                      {getWeatherIcon(day.weather[0].icon)}
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-xs sm:text-sm font-medium text-card-foreground leading-tight">
                        {Math.round(day.temp.max)}° / {Math.round(day.temp.min)}°
                      </div>
                      {day.pop > 0 && (
                        <div className="space-y-0.5">
                          <div className="text-[10px] sm:text-xs text-sky-500 font-medium">
                            {Math.round(day.pop * 100)}%
                          </div>
                          <div className="text-[10px] sm:text-xs text-sky-500 font-medium">
                            {(day.precipitation_mm || 0).toFixed(1)}mm
                          </div>
                        </div>
                      )}
                    </div>
                  </div>;
          })}
            </div>
          </div>}
      </div>
    </div>;
};
export default UnifiedWeatherLocationCard;