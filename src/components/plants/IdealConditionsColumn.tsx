
import { Badge } from "@/components/ui/badge";
import { Sun, Thermometer, Droplet, Wind, TestTube, Mountain } from "lucide-react";
import { PlantPreferences } from "@/types";
import { useMeasurements } from "@/hooks/useMeasurements";

interface IdealConditionsColumnProps {
  preferences: PlantPreferences;
}

const IdealConditionsColumn = ({ preferences }: IdealConditionsColumnProps) => {
  const { formatTemperatureRange } = useMeasurements();

  return (
    <div>
      <h3 className="font-semibold text-lg mb-4 text-emerald-700">What I Need</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Sun className="h-4 w-4 text-amber-500" />
            <span className="font-medium">Light</span>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">
              {preferences.light_requirements.min_hours}-{preferences.light_requirements.max_hours} hours
            </div>
            <div className="text-xs text-gray-600">
              {preferences.light_requirements.types.join(', ')}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Thermometer className="h-4 w-4 text-red-500" />
            <span className="font-medium">Temperature</span>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">
              {formatTemperatureRange(preferences.temperature.optimal_min, preferences.temperature.optimal_max)}
            </div>
            <div className="text-xs text-gray-600">Optimal range</div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Droplet className="h-4 w-4 text-blue-500" />
            <span className="font-medium">Humidity</span>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">{preferences.humidity.optimal}%</div>
            <div className="text-xs text-gray-600">Optimal</div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Wind className="h-4 w-4 text-sky-500" />
            <span className="font-medium">Wind</span>
          </div>
          <div className="text-right">
            <Badge variant="secondary" className="capitalize">
              {preferences.wind_tolerance} tolerance
            </Badge>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Droplet className="h-4 w-4 text-cyan-500" />
            <span className="font-medium">Drainage</span>
          </div>
          <div className="text-right">
            <Badge variant="secondary" className="capitalize">
              {preferences.drainage_needs}
            </Badge>
          </div>
        </div>

        {/* Soil Types Section */}
        <div className="p-3 bg-emerald-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Mountain className="h-4 w-4 text-amber-600" />
            <span className="font-medium">Soil Types</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {preferences.soil_types.map((soil) => (
              <Badge key={soil} variant="secondary" className="text-xs capitalize">
                {soil.replace('_', ' ')}
              </Badge>
            ))}
          </div>
        </div>

        {/* pH Preference Section - Simplified */}
        <div className="p-3 bg-emerald-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <TestTube className="h-4 w-4 text-green-600" />
            <span className="font-medium">pH Preference</span>
          </div>
          <div className="space-y-1">
            <div className="text-sm font-medium">
              Optimal: {preferences.ph_range.optimal}
            </div>
            <div className="text-xs text-gray-600">
              Range: {preferences.ph_range.min} - {preferences.ph_range.max}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdealConditionsColumn;
