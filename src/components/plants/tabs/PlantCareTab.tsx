
import { Badge } from "@/components/ui/badge";
import { Sun, Droplets, UtensilsCrossed, Scissors, Leaf } from "lucide-react";
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { formatWateringBenchmark, getHungerLevel } from "../utils/plantCareUtils";
import { getColoredBadgeProps } from "../utils/tagColors";

interface PlantCareTabProps {
  plantDetails: PlantSpeciesDetails | null;
  hasRealData: boolean;
}

const PlantCareTab = ({ plantDetails, hasRealData }: PlantCareTabProps) => {
  const hungerLevel = plantDetails ? getHungerLevel(plantDetails.growth_rate, plantDetails.maintenance) : null;

  if (!plantDetails) {
    return (
      <div className="text-center text-gray-500 py-8">
        <Leaf className="h-12 w-12 mx-auto mb-4 text-gray-300" />
        <p>Detailed care information not available</p>
        <p className="text-sm">Plant data not found</p>
      </div>
    );
  }

  const formatWateringFrequency = () => {
    if (plantDetails.watering_general_benchmark) {
      const { value, unit } = plantDetails.watering_general_benchmark;
      return `Every ${value} ${unit}`;
    }
    return null;
  };

  // Format temperature range (values already include °C from DB)
  const formatTemperatureRange = () => {
    const rawData = plantDetails?.raw_data;
    if (!rawData) return null;
    
    const minTemp = rawData.temperature_min_celsius;
    const maxTemp = rawData.temperature_max_celsius;
    
    if (minTemp && maxTemp) {
      return `${minTemp} - ${maxTemp}`;
    } else if (minTemp) {
      return `Min: ${minTemp}`;
    } else if (maxTemp) {
      return `Max: ${maxTemp}`;
    }
    return null;
  };

  // Get fertilizer information
  const getFertilizerInfo = () => {
    const rawData = plantDetails?.raw_data;
    if (!rawData) return null;
    
    const info = [];
    if (rawData.fertilizer_suitable_types_vegetative_growth) {
      info.push({
        phase: 'Vegetative Growth',
        type: rawData.fertilizer_suitable_types_vegetative_growth,
        frequency: rawData.fertilizer_frequency_vegetative_growth
      });
    }
    if (rawData.fertilizer_suitable_types_flowering_fruiting) {
      info.push({
        phase: 'Flowering/Fruiting',
        type: rawData.fertilizer_suitable_types_flowering_fruiting,
        frequency: rawData.fertilizer_frequency_flowering_fruiting
      });
    }
    if (rawData.fertilizer_suitable_types_dormancy) {
      info.push({
        phase: 'Dormancy',
        type: rawData.fertilizer_suitable_types_dormancy,
        frequency: rawData.fertilizer_frequency_dormancy
      });
    }
    return info.length > 0 ? info : null;
  };

  return (
    <div className="space-y-6">
      {/* Sunlight */}
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-xl font-semibold">
          <Sun className="h-5 w-5 text-yellow-500" />
          Sunlight Requirements
        </h3>
        {plantDetails.sunlight && plantDetails.sunlight.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {plantDetails.sunlight.map((light, index) => (
              <Badge key={index} {...getColoredBadgeProps(light, 'generic', index)} className="text-xs">
                {light}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-600">Sunlight requirements not specified</p>
        )}
        
        {/* Detailed sunlight duration */}
        {plantDetails.xSunlightDuration && (
          <div className="text-sm text-gray-600">
            <span className="font-medium">Daily Hours:</span> {plantDetails.xSunlightDuration.min}
            {plantDetails.xSunlightDuration.max && ` - ${plantDetails.xSunlightDuration.max}`} {plantDetails.xSunlightDuration.unit}
          </div>
        )}
      </div>

      {/* Watering */}
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-xl font-semibold">
          <Droplets className="h-5 w-5 text-blue-500" />
          Watering Needs
        </h3>
        <div className="space-y-3">
          {plantDetails.watering && (
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700">Water Needs:</span>
              <Badge {...getColoredBadgeProps(plantDetails.watering, 'generic', 0)}>
                {plantDetails.watering}
              </Badge>
            </div>
          )}
          
          {formatWateringFrequency() && (
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700">Frequency:</span>
              <span className="text-sm font-semibold text-gray-900">{formatWateringFrequency()}</span>
            </div>
          )}

          {/* Advanced watering details */}
          {plantDetails.xWateringQuality && plantDetails.xWateringQuality.length > 0 && (
            <div className="space-y-2">
              <span className="text-sm font-semibold text-gray-800">Water Quality:</span>
              <div className="flex flex-wrap gap-2">
                {plantDetails.xWateringQuality.slice(0, 3).map((quality, index) => (
                  <Badge key={index} {...getColoredBadgeProps(quality, 'generic', index + 1)} className="text-xs">
                    {quality}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {plantDetails.xWateringPeriod && plantDetails.xWateringPeriod.length > 0 && (
            <div className="space-y-2">
              <span className="text-sm font-semibold text-gray-800">Best Times:</span>
              <div className="flex flex-wrap gap-2">
                {plantDetails.xWateringPeriod.map((period, index) => (
                  <Badge key={index} {...getColoredBadgeProps(period, 'generic', index + 4)} className="text-xs">
                    {period}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {plantDetails.xWateringPhLevel && (
            <div className="text-sm text-gray-600">
              <span className="font-medium">Water pH:</span> {plantDetails.xWateringPhLevel.min} - {plantDetails.xWateringPhLevel.max}
            </div>
          )}

          {plantDetails.xWateringBasedTemperature && (
            <div className="text-sm text-gray-600">
              <span className="font-medium">Water Temperature:</span> {plantDetails.xWateringBasedTemperature.min}° - {plantDetails.xWateringBasedTemperature.max}°{plantDetails.xWateringBasedTemperature.unit === 'celcius' ? 'C' : 'F'}
            </div>
          )}
        </div>
      </div>

      {/* Temperature */}
      {formatTemperatureRange() && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <span className="text-lg">🌡️</span>
            Temperature Requirements
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Optimal Range:</span>
            <span className="text-sm font-medium">{formatTemperatureRange()}</span>
          </div>
          
          {/* Humidity information */}
          {plantDetails.raw_data?.humidity_ideal_range && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Humidity:</span>
              <span className="text-sm font-medium">{plantDetails.raw_data.humidity_ideal_range}</span>
            </div>
          )}
        </div>
      )}

      {/* Nutrition */}
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-xl font-semibold">
          <UtensilsCrossed className="h-5 w-5 text-orange-500" />
          Nutrition &amp; Fertilization
        </h3>
        
        {hungerLevel && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">General Needs:</span>
              <Badge variant="outline">{hungerLevel.level}</Badge>
            </div>
            <p className="text-sm text-gray-600">{hungerLevel.description}</p>
          </div>
        )}
        
        {/* Detailed fertilizer information */}
        {getFertilizerInfo() && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-700">Fertilization by Growth Phase:</h4>
            {getFertilizerInfo()?.map((fert, index) => (
              <div key={index} className="p-3 rounded-lg space-y-2 border border-border">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{fert.phase}</span>
                  <Badge variant="secondary" className="text-xs">{fert.type}</Badge>
                </div>
                {fert.frequency && (
                  <p className="text-xs text-gray-600">Frequency: {fert.frequency}</p>
                )}
              </div>
            ))}
          </div>
        )}
        
        {/* Fertilizer to avoid */}
        {plantDetails.raw_data?.fertilizer_avoid && (
          <div className="p-3 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700">
              <span className="font-medium">Avoid:</span> {plantDetails.raw_data.fertilizer_avoid}
            </p>
          </div>
        )}
      </div>

      {/* Pruning */}
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-xl font-semibold">
          <Scissors className="h-5 w-5 text-purple-500" />
          Pruning &amp; Maintenance
        </h3>
        
        {plantDetails.pruning_month && plantDetails.pruning_month.length > 0 && (
          <div className="space-y-2">
            <span className="text-sm font-medium text-gray-700">Best Months:</span>
            <div className="flex flex-wrap gap-2">
              {plantDetails.pruning_month.map((month, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {month}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {plantDetails.pruning_count && (
          <div className="text-sm text-gray-600">
            <span className="font-medium">Frequency:</span> {plantDetails.pruning_count.amount} time{plantDetails.pruning_count.amount > 1 ? 's' : ''} {plantDetails.pruning_count.interval}
          </div>
        )}
        
        {/* Additional pruning information */}
        {plantDetails.raw_data?.pruning_description && (
          <div className="w-full p-3 border border-blue-200 rounded-lg">
            <div className="space-y-2">
              <span className="text-sm font-medium text-blue-700">Pruning Notes:</span>
              <p className="text-sm text-blue-700 leading-relaxed whitespace-pre-wrap">
                {plantDetails.raw_data.pruning_description}
              </p>
            </div>
          </div>
        )}
        
        {/* Growth rate */}
        {plantDetails.growth_rate && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Growth Rate:</span>
            <Badge variant="outline">{plantDetails.growth_rate}</Badge>
          </div>
        )}

        {!plantDetails.pruning_month && !plantDetails.pruning_count && (
          <p className="text-sm text-gray-600">Minimal pruning required</p>
        )}
      </div>

      {/* Soil Requirements */}
      {(plantDetails.soil || plantDetails.raw_data?.soil_ph_min || plantDetails.raw_data?.soil_ph_max || plantDetails.raw_data?.soil_drainage) && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <span className="text-lg">🌱</span>
            Soil Requirements
          </h3>
          
          {plantDetails.soil && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Soil Type:</span>
              <span className="text-sm font-medium">{plantDetails.soil.join(", ")}</span>
            </div>
          )}
          
          {(plantDetails.raw_data?.soil_ph_min || plantDetails.raw_data?.soil_ph_max) && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">pH Range:</span>
              <span className="text-sm font-medium">
                {plantDetails.raw_data?.soil_ph_min && plantDetails.raw_data?.soil_ph_max 
                  ? `${plantDetails.raw_data.soil_ph_min} - ${plantDetails.raw_data.soil_ph_max}`
                  : plantDetails.raw_data?.soil_ph_min 
                    ? `Min: ${plantDetails.raw_data.soil_ph_min}`
                    : `Max: ${plantDetails.raw_data.soil_ph_max}`
                }
              </span>
            </div>
          )}
          
          {plantDetails.raw_data?.soil_drainage && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Drainage:</span>
              <Badge variant="outline">{plantDetails.raw_data.soil_drainage}</Badge>
            </div>
          )}
          
          {plantDetails.raw_data?.soil_nutrients && (
            <div className="w-full p-3 border border-green-200 rounded-lg">
              <div className="space-y-2">
                <span className="text-sm font-medium text-green-700">Nutrient Requirements:</span>
                <p className="text-sm text-green-700 leading-relaxed whitespace-pre-wrap">
                  {plantDetails.raw_data.soil_nutrients}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PlantCareTab;
