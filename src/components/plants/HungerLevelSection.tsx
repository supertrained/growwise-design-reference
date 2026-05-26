
import { UtensilsCrossed } from "lucide-react";
import { PlantPreferences } from "@/types";
import { getHungerLevel } from "./utils/nutritionUtils";
import NutritionTable from "./NutritionTable";

interface HungerLevelSectionProps {
  preferences: PlantPreferences;
}

const HungerLevelSection = ({ preferences }: HungerLevelSectionProps) => {
  const hunger = getHungerLevel(
    preferences.fertilizer_frequency_vegetative_growth, 
    preferences.fertilizer_frequency_flowering_fruiting
  );

  // Don't render if no data available
  if (!hunger) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-3">
        <UtensilsCrossed className="h-7 w-7 text-orange-500" />
        <span className="text-xl font-bold">Nutrition Information</span>
      </div>
      
      <div className="pl-10 space-y-3">
        <div className="text-sm text-gray-600">
          {hunger.description}
        </div>

        <NutritionTable preferences={preferences} />
      </div>
    </div>
  );
};

export default HungerLevelSection;
