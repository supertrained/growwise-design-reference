
import { Sun, Thermometer, Droplet, Wind, Mountain } from "lucide-react";
import { PlantPreferences, PlantingSpace } from "@/types";
import CompatibilityIcon from "./CompatibilityIcon";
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

interface ActualConditionsColumnProps {
  preferences: PlantPreferences;
  space: PlantingSpace;
}

const ActualConditionsColumn = ({ preferences, space }: ActualConditionsColumnProps) => {
  const lightCompat = getLightCompatibility(preferences, space);
  const tempCompat = getTemperatureCompatibility(space);
  const humidityCompat = getHumidityCompatibility(preferences, space);
  const windCompat = getWindCompatibility(preferences, space);
  const drainageCompat = getDrainageCompatibility(preferences, space);
  const soilCompat = getSoilCompatibility(preferences, space);

  return (
    <div>
      <h3 className="font-semibold text-lg mb-4 text-blue-700">Where I Live</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Sun className="h-4 w-4 text-amber-500" />
            <span className="font-medium">Light</span>
            <CompatibilityIcon isGood={lightCompat.good} isOk={lightCompat.ok} />
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">{formatActualLight(space)}</div>
            <div className="text-sm text-gray-600">{space.name}</div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Thermometer className="h-4 w-4 text-red-500" />
            <span className="font-medium">Temperature</span>
            <CompatibilityIcon isGood={tempCompat.good} isOk={tempCompat.ok} />
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">
              {space.is_indoor ? 'Controlled' : 'Variable'}
            </div>
            <div className="text-sm text-gray-600">
              {space.is_indoor ? 'Indoor space' : 'Outdoor space'}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Droplet className="h-4 w-4 text-blue-500" />
            <span className="font-medium">Humidity</span>
            <CompatibilityIcon isGood={humidityCompat.good} isOk={humidityCompat.ok} />
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">{formatActualHumidity(space)}</div>
            <div className="text-sm text-gray-600">Current conditions</div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Wind className="h-4 w-4 text-sky-500" />
            <span className="font-medium">Wind</span>
            <CompatibilityIcon isGood={windCompat.good} isOk={windCompat.ok} />
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">{formatActualWind(space)}</div>
            <div className="text-sm text-gray-600">Current exposure</div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Droplet className="h-4 w-4 text-cyan-500" />
            <span className="font-medium">Drainage</span>
            <CompatibilityIcon isGood={drainageCompat.good} />
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">{formatActualDrainage(space)}</div>
            <div className="text-sm text-gray-600">Container setup</div>
          </div>
        </div>

        {/* Enhanced Soil Section */}
        <div className="p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Mountain className="h-4 w-4 text-amber-600" />
            <span className="font-medium">Soil & pH</span>
            <CompatibilityIcon isGood={soilCompat.good} isOk={soilCompat.ok} />
          </div>
          <div className="space-y-1">
            <div className="text-sm font-medium">{formatActualSoil(space)}</div>
            <div className="text-sm text-gray-600">
              {space.soil_ph ? `pH ${space.soil_ph}` : 'pH unknown'}
            </div>
            {space.soil_type && (
              <div className="text-sm text-gray-600 capitalize">
                {space.soil_type.replace('_', ' ')} soil
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActualConditionsColumn;
