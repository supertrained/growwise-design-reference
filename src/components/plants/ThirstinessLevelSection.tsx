
import { Droplet } from "lucide-react";
import { PlantPreferences } from "@/types";
import { getThirstinessLevel } from "./utils/nutritionUtils";
import WateringTable from "./WateringTable";

interface ThirstinessLevelSectionProps {
  preferences: PlantPreferences;
}

const ThirstinessLevelSection = ({ preferences }: ThirstinessLevelSectionProps) => {
  const thirstiness = getThirstinessLevel(preferences.when_to_water);

  // Don't render if no data available
  if (!thirstiness) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-3">
        <Droplet className="h-7 w-7 text-blue-500" />
        <span className="text-xl font-bold">Watering Information</span>
      </div>
      
      <div className="pl-10 space-y-3">
        <div className="text-sm text-gray-600">
          {thirstiness.description}
        </div>

        <WateringTable preferences={preferences} />
      </div>
    </div>
  );
};

export default ThirstinessLevelSection;
