import { useWeatherData } from '@/hooks/useWeatherData';
import { useSeasonalData } from '@/hooks/useSeasonalData';
import SeasonalTimeline from './SeasonalTimeline';

interface SeasonalTimelineWithWeatherProps {
  className?: string;
}

const SeasonalTimelineWithWeather = ({ className }: SeasonalTimelineWithWeatherProps) => {
  const { weatherData } = useWeatherData();
  const seasonalData = useSeasonalData(weatherData?.timezone);

  return (
    <div className={className}>
      <SeasonalTimeline seasonalData={seasonalData} />
    </div>
  );
};

export default SeasonalTimelineWithWeather;