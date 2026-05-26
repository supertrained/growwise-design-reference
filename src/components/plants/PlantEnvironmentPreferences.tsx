
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { 
  Sun, 
  Thermometer, 
  Droplet, 
  Wind, 
  Home, 
  TreePine
} from "lucide-react";
import { PlantPreferences } from "@/types";
import { useMeasurements } from "@/hooks/useMeasurements";

interface PlantEnvironmentPreferencesProps {
  preferences: PlantPreferences;
}

const PlantEnvironmentPreferences = ({ preferences }: PlantEnvironmentPreferencesProps) => {
  const { formatTemperatureRange } = useMeasurements();

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-xl flex items-center space-x-2">
          <Home className="h-6 w-6 text-emerald-600" />
          <span>Where I Like to Hang Out</span>
        </CardTitle>
        <p className="text-sm text-gray-600">My ideal growing environment and space preferences</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Light Requirements */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Sun className="h-5 w-5 text-amber-500" />
              <span className="font-medium">Light Needs</span>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-600">
                {preferences.light_requirements.min_hours}-{preferences.light_requirements.max_hours} hours daily
              </div>
              <div className="flex flex-wrap gap-1">
                {preferences.light_requirements.types.map((type) => (
                  <Badge key={type} variant="secondary" className="text-sm">
                    {type}
                  </Badge>
                ))}
              </div>
              <div className="w-full">
                <Slider
                  value={[preferences.light_requirements.min_hours]}
                  max={12}
                  min={0}
                  step={1}
                  disabled
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Temperature */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Thermometer className="h-5 w-5 text-red-500" />
              <span className="font-medium">Temperature</span>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-500">
                Range: {formatTemperatureRange(preferences.temperature.tolerance_min, preferences.temperature.tolerance_max)}
              </div>
              <div className="w-full bg-gradient-to-r from-blue-200 via-green-200 to-red-200 h-3 rounded-full relative">
                <div 
                  className="absolute h-full bg-green-500 rounded-full opacity-60"
                  style={{
                    left: `${(preferences.temperature.optimal_min / 40) * 100}%`,
                    width: `${((preferences.temperature.optimal_max - preferences.temperature.optimal_min) / 40) * 100}%`
                  }}
                />
              </div>
            </div>
          </div>

          {/* Humidity */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Droplet className="h-5 w-5 text-blue-500" />
              <span className="font-medium">Humidity</span>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-600">
                {preferences.humidity.optimal}%
              </div>
              <div className="text-sm text-gray-500">
                Range: {preferences.humidity.min}% - {preferences.humidity.max}%
              </div>
              <div className="w-full">
                <Slider
                  value={[preferences.humidity.optimal]}
                  max={100}
                  min={0}
                  step={5}
                  disabled
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Wind Tolerance */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Wind className="h-5 w-5 text-sky-500" />
              <span className="font-medium">Wind Tolerance</span>
            </div>
            <div className="space-y-2">
              <Badge 
                variant={preferences.wind_tolerance === 'high' ? 'default' : 'secondary'}
                className="capitalize"
              >
                {preferences.wind_tolerance}
              </Badge>
              <div className="flex space-x-1">
                {[1, 2, 3].map((level) => (
                  <div
                    key={level}
                    className={`h-3 w-8 rounded ${
                      level <= (preferences.wind_tolerance === 'low' ? 1 : preferences.wind_tolerance === 'medium' ? 2 : 3)
                        ? 'bg-emerald-500'
                        : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Space Suitability */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <div className="font-medium">Best Suited For</div>
            <div className="flex flex-wrap gap-2">
              {preferences.indoor_suitable && (
                <Badge className="flex items-center space-x-1">
                  <Home className="h-3 w-3" />
                  <span>Indoor</span>
                </Badge>
              )}
              {preferences.outdoor_suitable && (
                <Badge className="flex items-center space-x-1">
                  <TreePine className="h-3 w-3" />
                  <span>Outdoor</span>
                </Badge>
              )}
              {preferences.space_size && (
                <Badge variant="outline" className="capitalize">
                  {preferences.space_size} containers
                </Badge>
              )}
              <Badge variant="outline" className="capitalize">
                {preferences.drainage_needs} drainage
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PlantEnvironmentPreferences;
