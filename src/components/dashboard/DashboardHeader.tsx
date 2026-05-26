import { Profile } from "@/types/auth";
import { GardenLocation } from "@/types";
import { Home } from "lucide-react";
import { useWeatherData } from '@/hooks/useWeatherData';
import UnifiedWeatherLocationCard from './UnifiedWeatherLocationCard';
interface DashboardHeaderProps {
  user: Profile;
  gardenLocation: GardenLocation | null;
}
const DashboardHeader = ({
  user,
  gardenLocation
}: DashboardHeaderProps) => {
  const {
    weatherData,
    isLoading: weatherLoading
  } = useWeatherData();
  const getGreeting = () => {
    const hour = new Date().getHours();
    const firstName = user.first_name || 'Gardener';

    // Enhanced greeting with weather awareness
    if (weatherData?.current) {
      const temp = weatherData.current.temp;
      const condition = weatherData.current.weather[0].main.toLowerCase();
      if (hour < 12) {
        if (condition.includes('rain')) return {
          timeGreeting: 'Good morning',
          name: firstName,
          message: 'Perfect day for indoor gardening'
        };
        if (temp > 25) return {
          timeGreeting: 'Good morning',
          name: firstName,
          message: 'Great weather for watering'
        };
        return {
          timeGreeting: 'Good morning',
          name: firstName,
          message: null
        };
      }
      if (hour < 17) {
        if (condition.includes('sun') || condition.includes('clear')) return {
          timeGreeting: 'Good afternoon',
          name: firstName,
          message: 'Perfect garden weather'
        };
        return {
          timeGreeting: 'Good afternoon',
          name: firstName,
          message: null
        };
      }
      return {
        timeGreeting: 'Good evening',
        name: firstName,
        message: 'Time to check on your plants'
      };
    }

    // Fallback greetings
    if (hour < 12) return {
      timeGreeting: 'Good morning',
      name: firstName,
      message: null
    };
    if (hour < 17) return {
      timeGreeting: 'Good afternoon',
      name: firstName,
      message: null
    };
    return {
      timeGreeting: 'Good evening',
      name: firstName,
      message: null
    };
  };
  const greeting = getGreeting();
  return <div className="space-y-4">
      {/* Unified Location + Weather Card */}
      <UnifiedWeatherLocationCard gardenLocation={gardenLocation} weatherData={weatherData} isLoading={weatherLoading} />
    </div>;
};
export default DashboardHeader;