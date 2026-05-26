
import { WeatherData } from '@/types/weather';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import CurrentWeatherCard from './CurrentWeatherCard';
import DailyForecastCard from './DailyForecastCard';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WeatherForecastSliderProps {
  weatherData: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  onRefresh: () => void;
}

const WeatherForecastSlider = ({ 
  weatherData, 
  isLoading, 
  error, 
  onRefresh
}: WeatherForecastSliderProps) => {
  if (isLoading) {
    return (
      <Card className="p-3">
        <div className="flex gap-2 overflow-hidden">
          <Skeleton className="min-w-[200px] h-[120px]" />
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="min-w-[80px] h-[120px]" />
          ))}
        </div>
      </Card>
    );
  }

  if (error && !weatherData) {
    return (
      <Card className="p-3 text-center">
        <p className="text-red-600 mb-2 text-sm">{error}</p>
        <Button onClick={onRefresh} variant="outline" size="sm">
          <RefreshCw className="h-3 w-3 mr-1" />
          Try Again
        </Button>
      </Card>
    );
  }

  if (!weatherData) {
    return null;
  }

  // Display ALL available daily forecast data (should be 10 days total including today)
  const allForecastDays = weatherData.daily;
  const today = allForecastDays[0];
  const upcomingDays = allForecastDays.slice(1);

  console.log(`📅 Displaying ${allForecastDays.length} total forecast days:`, allForecastDays.map((day, i) => ({
    day: i,
    date: new Date(day.dt * 1000).toLocaleDateString(),
    temp: `${Math.round(day.temp.min)}°-${Math.round(day.temp.max)}°`
  })));

  return (
    <div className="relative">
      <div className="mb-3 flex justify-end items-center">
        <Button 
          onClick={onRefresh} 
          variant="ghost" 
          size="sm"
          className="text-gray-400 hover:text-gray-600 h-7 w-7 p-0"
        >
          <RefreshCw className="h-3 w-3" />
        </Button>
      </div>

      <Carousel
        opts={{
          align: "start",
          slidesToScroll: "auto",
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-1 md:-ml-2">
          {/* Current Weather Card (Today) - Mobile optimized */}
          <CarouselItem className="pl-1 md:pl-2 basis-[200px] md:basis-auto">
            <CurrentWeatherCard weather={weatherData.current} />
          </CarouselItem>

          {/* ALL Upcoming Daily Forecast Cards (Days 2-10) - Mobile optimized */}
          {upcomingDays.map((day, index) => (
            <CarouselItem key={day.dt} className="pl-1 md:pl-2 basis-[90px] md:basis-auto">
              <DailyForecastCard 
                forecast={day} 
                isToday={false}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-1 z-10 h-7 w-7 md:h-6 md:w-6" />
        <CarouselNext className="right-1 z-10 h-7 w-7 md:h-6 md:w-6" />
      </Carousel>
    </div>
  );
};

export default WeatherForecastSlider;
