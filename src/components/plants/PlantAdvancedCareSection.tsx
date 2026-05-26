
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Sun, Thermometer, Scissors, Clock } from "lucide-react";
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { getColoredBadgeProps } from "./utils/tagColors";

interface PlantAdvancedCareSectionProps {
  plantDetails: PlantSpeciesDetails;
}

const PlantAdvancedCareSection = ({ plantDetails }: PlantAdvancedCareSectionProps) => {
  const formatWateringBenchmark = () => {
    if (!plantDetails.watering_general_benchmark) return null;
    const { value, unit } = plantDetails.watering_general_benchmark;
    return `Every ${value} ${unit}`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Droplets className="h-5 w-5 text-blue-600" />
          Advanced Care Requirements
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Enhanced Watering Section */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-gray-700">Watering Details</h4>
          
          {formatWateringBenchmark() && (
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-blue-500" />
              <span>Frequency: {formatWateringBenchmark()}</span>
            </div>
          )}

          {plantDetails.xWateringQuality && plantDetails.xWateringQuality.length > 0 && (
            <div>
              <span className="text-xs font-medium text-gray-600">Preferred Water Types:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {plantDetails.xWateringQuality.slice(0, 3).map((quality, index) => (
                  <Badge key={index} {...getColoredBadgeProps(quality, 'generic', index)} className="text-xs">
                    {quality}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {plantDetails.xWateringPeriod && plantDetails.xWateringPeriod.length > 0 && (
            <div>
              <span className="text-xs font-medium text-gray-600">Best Times:</span>
              <div className="flex gap-1 mt-1">
                {plantDetails.xWateringPeriod.map((period, index) => (
                  <Badge key={index} {...getColoredBadgeProps(period, 'generic', index)} className="text-xs">
                    {period}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {plantDetails.xWateringBasedTemperature && (
            <div className="flex items-center gap-2 text-sm">
              <Thermometer className="h-4 w-4 text-red-500" />
              <span>
                Water Temperature: {plantDetails.xWateringBasedTemperature.min}° - {plantDetails.xWateringBasedTemperature.max}°{plantDetails.xWateringBasedTemperature.unit === 'celcius' ? 'C' : 'F'}
              </span>
            </div>
          )}

          {plantDetails.xWateringPhLevel && (
            <div className="text-sm text-gray-600">
              <span className="font-medium">Water pH:</span> {plantDetails.xWateringPhLevel.min} - {plantDetails.xWateringPhLevel.max}
            </div>
          )}
        </div>

        {/* Enhanced Sunlight Section */}
        {plantDetails.xSunlightDuration && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-gray-700 flex items-center gap-2">
              <Sun className="h-4 w-4 text-yellow-500" />
              Precise Light Requirements
            </h4>
            <div className="text-sm">
              <span className="font-medium">Daily Hours:</span> {plantDetails.xSunlightDuration.min}
              {plantDetails.xSunlightDuration.max && ` - ${plantDetails.xSunlightDuration.max}`} {plantDetails.xSunlightDuration.unit}
            </div>
          </div>
        )}

        {/* Pruning Information */}
        {(plantDetails.pruning_month || plantDetails.pruning_count) && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-gray-700 flex items-center gap-2">
              <Scissors className="h-4 w-4 text-green-500" />
              Pruning Schedule
            </h4>
            
            {plantDetails.pruning_month && plantDetails.pruning_month.length > 0 && (
              <div>
                <span className="text-xs font-medium text-gray-600">Best Months:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {plantDetails.pruning_month.map((month, index) => (
                    <Badge key={index} {...getColoredBadgeProps(month, 'generic', index)} className="text-xs">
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
          </div>
        )}

        {/* Seasonal Information */}
        {(plantDetails.flowering_season || plantDetails.fruiting_season || plantDetails.harvest_season) && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-gray-700">Seasonal Timeline</h4>
            <div className="grid grid-cols-1 gap-2 text-xs">
              {plantDetails.flowering_season && (
                <div><span className="font-medium">Flowering:</span> {plantDetails.flowering_season}</div>
              )}
              {plantDetails.fruiting_season && (
                <div><span className="font-medium">Fruiting:</span> {plantDetails.fruiting_season}</div>
              )}
              {plantDetails.harvest_season && (
                <div><span className="font-medium">Harvest:</span> {plantDetails.harvest_season}</div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PlantAdvancedCareSection;
