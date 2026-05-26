
import { Scissors } from "lucide-react";
import { PlantPreferences } from "@/types";
import { getPruningInfo } from "./utils/nutritionUtils";
import PruningTable from "./PruningTable";

interface PruningPersonalitySectionProps {
  preferences: PlantPreferences;
}

const PruningPersonalitySection = ({ preferences }: PruningPersonalitySectionProps) => {
  const pruningInfo = getPruningInfo(
    preferences.pruning_vegetative_growth,
    preferences.pruning_flowering_fruiting,
    preferences.pruning_dormancy
  );

  // Don't render if no data available
  if (!pruningInfo) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-3">
        <Scissors className="h-7 w-7 text-green-600" />
        <span className="text-xl font-bold">Pruning Information</span>
      </div>
      
      <div className="pl-10 space-y-3">
        <div className="text-sm text-gray-600">
          {pruningInfo.description}
        </div>

        <PruningTable preferences={preferences} />
      </div>
    </div>
  );
};

export default PruningPersonalitySection;
