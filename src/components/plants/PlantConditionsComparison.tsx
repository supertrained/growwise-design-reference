
import { PlantPreferences, PlantingSpace } from "@/types";
import { useMeasurements } from "@/hooks/useMeasurements";
import MobileConditionsComparison from "./MobileConditionsComparison";
import CompatibilitySummary from "./CompatibilitySummary";
import ConsolidatedDesktopConditionRow from "./ConsolidatedDesktopConditionRow";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Home, Sun, Thermometer, Droplet, Wind, Mountain, TestTube } from "lucide-react";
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

interface PlantConditionsComparisonProps {
  preferences: PlantPreferences;
  space: PlantingSpace;
  plantName: string;
}

const PlantConditionsComparison = ({ preferences, space, plantName }: PlantConditionsComparisonProps) => {
  const { formatTemperatureRange } = useMeasurements();

  const lightCompat = getLightCompatibility(preferences, space);
  const tempCompat = getTemperatureCompatibility(space);
  const humidityCompat = getHumidityCompatibility(preferences, space);
  const windCompat = getWindCompatibility(preferences, space);
  const drainageCompat = getDrainageCompatibility(preferences, space);
  const soilCompat = getSoilCompatibility(preferences, space);

  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="conditions" className="border rounded-lg bg-white">
        <AccordionTrigger className="px-6 py-4 hover:no-underline">
          <div className="flex items-center space-x-3">
            {space.is_indoor ? (
              <Home className="h-6 w-6 text-blue-600" />
            ) : (
              <Sun className="h-6 w-6 text-emerald-600" />
            )}
            <div className="text-left">
              <h3 className="text-xl font-bold">Living in "{space.name}"</h3>
              <p className="text-sm text-gray-600 mt-1">
                {space.is_indoor ? 'Indoor' : 'Outdoor'}
              </p>
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-4">
          <p className="text-sm text-gray-600 mb-6">
            How well does this space match my needs? Comparing my ideal conditions with the environment in {space.name}
          </p>
          
          {/* Desktop layout - consolidated table view */}
          <div className="hidden lg:block">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              {/* Header */}
              <div className="grid grid-cols-4 gap-4 p-3 border-b border-gray-200">
                <div className="font-semibold text-gray-700">Condition</div>
                <div className="font-semibold text-emerald-700">What I Need</div>
                <div className="font-semibold text-blue-700">In "{space.name}"</div>
                <div className="font-semibold text-gray-700 text-center">Match</div>
              </div>
              
              {/* Condition rows */}
              <ConsolidatedDesktopConditionRow
                icon={Sun}
                iconColor="text-amber-500"
                label="Light"
                idealValue={`${preferences.light_requirements.min_hours}-${preferences.light_requirements.max_hours}h`}
                actualValue={formatActualLight(space)}
                compatibility={lightCompat}
              />
              
              <ConsolidatedDesktopConditionRow
                icon={Thermometer}
                iconColor="text-red-500"
                label="Temperature"
                idealValue={formatTemperatureRange(preferences.temperature.optimal_min, preferences.temperature.optimal_max)}
                actualValue={space.is_indoor ? 'Controlled' : 'Variable'}
                compatibility={tempCompat}
              />
              
              <ConsolidatedDesktopConditionRow
                icon={Droplet}
                iconColor="text-blue-500"
                label="Humidity"
                idealValue={`${preferences.humidity.optimal}%`}
                actualValue={formatActualHumidity(space)}
                compatibility={humidityCompat}
              />
              
              <ConsolidatedDesktopConditionRow
                icon={Wind}
                iconColor="text-sky-500"
                label="Wind"
                idealValue={`${preferences.wind_tolerance} tolerance`}
                actualValue={formatActualWind(space)}
                compatibility={windCompat}
              />
              
              <ConsolidatedDesktopConditionRow
                icon={Droplet}
                iconColor="text-cyan-500"
                label="Drainage"
                idealValue={preferences.drainage_needs}
                actualValue={formatActualDrainage(space)}
                compatibility={drainageCompat}
              />
              
              <ConsolidatedDesktopConditionRow
                icon={Mountain}
                iconColor="text-amber-600"
                label="Soil Types"
                idealValue={preferences.soil_types.slice(0, 2).join(', ')}
                actualValue={formatActualSoil(space)}
                compatibility={soilCompat}
              />
              
              <ConsolidatedDesktopConditionRow
                icon={TestTube}
                iconColor="text-green-600"
                label="pH"
                idealValue={`Optimal: ${preferences.ph_range.optimal}, Range: ${preferences.ph_range.min}-${preferences.ph_range.max}`}
                actualValue={space.soil_ph ? `pH ${space.soil_ph}` : 'pH unknown'}
                compatibility={soilCompat}
              />
            </div>
          </div>
          
          {/* Mobile layout - use existing consolidated view */}
          <div className="block lg:hidden">
            <MobileConditionsComparison preferences={preferences} space={space} />
          </div>
          
          <CompatibilitySummary />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default PlantConditionsComparison;
