
import { PlantPreferences, PlantingSpace } from "@/types";
import PlantConditionsComparison from "./PlantConditionsComparison";
import PlantNutritionPreferences from "./PlantNutritionPreferences";

interface PlantPreferencesSectionProps {
  preferences: PlantPreferences;
  plantName: string;
  space?: PlantingSpace;
}

const PlantPreferencesSection = ({ preferences, plantName, space }: PlantPreferencesSectionProps) => {
  return (
    <div className="space-y-6">
      {space ? (
        <PlantConditionsComparison 
          preferences={preferences} 
          space={space}
          plantName={plantName}
        />
      ) : (
        <div className="text-center py-8 text-gray-500">
          <p>No space information available for comparison</p>
        </div>
      )}
      <PlantNutritionPreferences preferences={preferences} />
    </div>
  );
};

export default PlantPreferencesSection;
