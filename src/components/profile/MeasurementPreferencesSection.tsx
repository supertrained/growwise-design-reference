
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from "@/components/ui/enhanced-select";

interface MeasurementPreferencesSectionProps {
  profileData: {
    measurement_preferences: {
      weight: string;
      volume: string;
      temperature: string;
      distance: string;
    };
  };
  onProfileDataChange: (data: any) => void;
  onUpdate: () => void;
  isUpdating: boolean;
}

const MeasurementPreferencesSection = ({
  profileData,
  onProfileDataChange,
  onUpdate,
  isUpdating
}: MeasurementPreferencesSectionProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Measurement Preferences</CardTitle>
        <CardDescription>
          Choose your preferred units for measurements throughout the app
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="weight">Weight</Label>
            <EnhancedSelect 
              value={profileData.measurement_preferences.weight}
              onValueChange={(value) => onProfileDataChange(prev => ({
                ...prev,
                measurement_preferences: { ...prev.measurement_preferences, weight: value as 'metric' | 'imperial' }
              }))}
            >
              <EnhancedSelectTrigger>
                <EnhancedSelectValue />
              </EnhancedSelectTrigger>
              <EnhancedSelectContent>
                <EnhancedSelectItem value="metric">Metric (kg, g)</EnhancedSelectItem>
                <EnhancedSelectItem value="imperial">Imperial (lbs, oz)</EnhancedSelectItem>
              </EnhancedSelectContent>
            </EnhancedSelect>
          </div>

          <div>
            <Label htmlFor="volume">Volume</Label>
            <EnhancedSelect 
              value={profileData.measurement_preferences.volume}
              onValueChange={(value) => onProfileDataChange(prev => ({
                ...prev,
                measurement_preferences: { ...prev.measurement_preferences, volume: value as 'metric' | 'imperial' }
              }))}
            >
              <EnhancedSelectTrigger>
                <EnhancedSelectValue />
              </EnhancedSelectTrigger>
              <EnhancedSelectContent>
                <EnhancedSelectItem value="metric">Metric (L, ml)</EnhancedSelectItem>
                <EnhancedSelectItem value="imperial">Imperial (gal, fl oz)</EnhancedSelectItem>
              </EnhancedSelectContent>
            </EnhancedSelect>
          </div>

          <div>
            <Label htmlFor="temperature">Temperature</Label>
            <EnhancedSelect 
              value={profileData.measurement_preferences.temperature}
              onValueChange={(value) => onProfileDataChange(prev => ({
                ...prev,
                measurement_preferences: { ...prev.measurement_preferences, temperature: value as 'celsius' | 'fahrenheit' }
              }))}
            >
              <EnhancedSelectTrigger>
                <EnhancedSelectValue />
              </EnhancedSelectTrigger>
              <EnhancedSelectContent>
                <EnhancedSelectItem value="celsius">Celsius (°C)</EnhancedSelectItem>
                <EnhancedSelectItem value="fahrenheit">Fahrenheit (°F)</EnhancedSelectItem>
              </EnhancedSelectContent>
            </EnhancedSelect>
          </div>

          <div>
            <Label htmlFor="distance">Distance/Area</Label>
            <EnhancedSelect 
              value={profileData.measurement_preferences.distance}
              onValueChange={(value) => onProfileDataChange(prev => ({
                ...prev,
                measurement_preferences: { ...prev.measurement_preferences, distance: value as 'metric' | 'imperial' }
              }))}
            >
              <EnhancedSelectTrigger>
                <EnhancedSelectValue />
              </EnhancedSelectTrigger>
              <EnhancedSelectContent>
                <EnhancedSelectItem value="metric">Metric (cm, sq m)</EnhancedSelectItem>
                <EnhancedSelectItem value="imperial">Imperial (inches, sq ft)</EnhancedSelectItem>
              </EnhancedSelectContent>
            </EnhancedSelect>
          </div>
        </div>

        <Button onClick={onUpdate} disabled={isUpdating}>
          {isUpdating ? "Updating..." : "Save Preferences"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default MeasurementPreferencesSection;
