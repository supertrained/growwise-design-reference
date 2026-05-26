
import { PlantPreferences } from "@/types";
import { getWateringSensitivities } from "./utils/enhancedNutritionUtils";

interface WateringTableProps {
  preferences: PlantPreferences;
}

const WateringTable = ({ preferences }: WateringTableProps) => {
  const sensitivities = getWateringSensitivities(preferences.water_avoid);

  return (
    <div>
      <h4 className="font-semibold text-gray-800 mb-3">What I'm Fussy About (Watering)</h4>
      <div className="bg-blue-50 rounded-lg p-4">
        <ul className="space-y-2">
          {sensitivities.map((sensitivity, index) => (
            <li key={index} className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-sm text-gray-700">{sensitivity}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default WateringTable;
