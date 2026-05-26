
import { Sun, Thermometer, Droplet, Wind, Mountain, TestTube } from "lucide-react";
import { PlantPreferences, PlantingSpace } from "@/types";
import { useMeasurements } from "@/hooks/useMeasurements";
import ConsolidatedConditionRow from "./ConsolidatedConditionRow";
import {
  getLightCompatibility,
  getTemperatureCompatibility,
  getHumidityCompatibility,
  getWindCompatibility,
  getDrainageCompatibility,
  getSoilCompatibility
} from "./utils/compatibilityUtils";
import {
  formatActualLight,
  formatActualHumidity,
  formatActualWind,
  formatActualDrainage,
  formatActualSoil
} from "./utils/conditionFormatters";

interface MobileConditionsComparisonProps {
  preferences: PlantPreferences;
  space: PlantingSpace;
}

const MobileConditionsComparison = ({ preferences, space }: MobileConditionsComparisonProps) => {
  const { formatTemperatureRange } = useMeasurements();

  const lightCompat = getLightCompatibility(preferences, space);
  const tempCompat = getTemperatureCompatibility(space);
  const humidityCompat = getHumidityCompatibility(preferences, space);
  const windCompat = getWindCompatibility(preferences, space);
  const drainageCompat = getDrainageCompatibility(preferences, space);
  const soilCompat = getSoilCompatibility(preferences, space);

  return (
    <div className="space-y-4">
      <div className="text-xs text-gray-500 mb-4 flex justify-between">
        <span className="font-medium text-emerald-700">What I Need</span>
        <span className="font-medium text-blue-700">In "{space.name}"</span>
      </div>

      <ConsolidatedConditionRow
        icon={Sun}
        iconColor="text-amber-500"
        label="Light"
        idealValue={`${preferences.light_requirements.min_hours}-${preferences.light_requirements.max_hours}h`}
        actualValue={formatActualLight(space)}
        compatibility={lightCompat}
      />

      <ConsolidatedConditionRow
        icon={Thermometer}
        iconColor="text-red-500"
        label="Temperature"
        idealValue={formatTemperatureRange(preferences.temperature.optimal_min, preferences.temperature.optimal_max)}
        actualValue={space.is_indoor ? 'Controlled' : 'Variable'}
        compatibility={tempCompat}
      />

      <ConsolidatedConditionRow
        icon={Droplet}
        iconColor="text-blue-500"
        label="Humidity"
        idealValue={`${preferences.humidity.optimal}%`}
        actualValue={formatActualHumidity(space)}
        compatibility={humidityCompat}
      />

      <ConsolidatedConditionRow
        icon={Wind}
        iconColor="text-sky-500"
        label="Wind"
        idealValue={`${preferences.wind_tolerance} tolerance`}
        actualValue={formatActualWind(space)}
        compatibility={windCompat}
      />

      <ConsolidatedConditionRow
        icon={Droplet}
        iconColor="text-cyan-500"
        label="Drainage"
        idealValue={preferences.drainage_needs}
        actualValue={formatActualDrainage(space)}
        compatibility={drainageCompat}
      />

      <ConsolidatedConditionRow
        icon={Mountain}
        iconColor="text-amber-600"
        label="Soil Types"
        idealValue={preferences.soil_types.slice(0, 2).join(', ')}
        actualValue={formatActualSoil(space)}
        compatibility={soilCompat}
      />

      <ConsolidatedConditionRow
        icon={TestTube}
        iconColor="text-green-600"
        label="pH"
        idealValue={`Optimal: ${preferences.ph_range.optimal}, Range: ${preferences.ph_range.min}-${preferences.ph_range.max}`}
        actualValue={space.soil_ph ? `pH ${space.soil_ph}` : 'pH unknown'}
        compatibility={soilCompat}
      />
    </div>
  );
};

export default MobileConditionsComparison;
