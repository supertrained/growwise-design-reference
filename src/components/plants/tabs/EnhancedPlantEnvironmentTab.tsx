import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Thermometer, Droplets, Wind, Home, TreePine, TestTube } from "lucide-react";
import { organizePlantData, formatPropertyValue } from "@/utils/plantDataOrganizer";
import { PropertyDisplay } from "../PropertyDisplay";

interface EnhancedPlantEnvironmentTabProps {
  plantDetails: any;
  hasRealData: boolean;
}

const EnhancedPlantEnvironmentTab = ({ plantDetails, hasRealData }: EnhancedPlantEnvironmentTabProps) => {
  if (!plantDetails?.raw_data) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <TreePine className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
        <p className="text-base leading-6 text-foreground">Environment information not available</p>
        <p className="text-sm leading-5 text-muted-foreground">Plant data not found</p>
      </div>
    );
  }

  // Get organized plant data
  const organizedData = organizePlantData(plantDetails.raw_data);
  const environmentSection = organizedData.find(section => section.sectionName === 'Environment & Soil');

  if (!environmentSection || environmentSection.properties.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <TreePine className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
        <p className="text-base leading-6 text-foreground">No environment information available</p>
      </div>
    );
  }

  // Organize environment properties into logical groups
  const temperatureProperties = environmentSection.properties.filter(prop => 
    prop.key.includes('temperature')
  );
  
  const humidityProperties = environmentSection.properties.filter(prop => 
    prop.key.includes('humidity')
  );
  
  const toleranceProperties = environmentSection.properties.filter(prop => 
    prop.key.includes('tolerance')
  );
  
  const soilProperties = environmentSection.properties.filter(prop => 
    prop.key.includes('soil')
  );
  
  const hardinessProperties = environmentSection.properties.filter(prop => 
    prop.key.includes('hardiness')
  );
  
  const locationProperties = environmentSection.properties.filter(prop => 
    prop.key.includes('indoor_outdoor')
  );

  const EnvironmentGroup = ({ title, icon, properties }: {
    title: string;
    icon: React.ReactNode;
    properties: any[];
  }) => {
    if (properties.length === 0) return null;

    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            {icon}
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {properties.map((property) => (
            <PropertyDisplay key={property.key} property={property} />
          ))}
        </CardContent>
      </Card>
    );
  };

  // Create temperature range display (values already include °C from DB)
  const temperatureRange = () => {
    const minTemp = temperatureProperties.find(prop => prop.key === 'temperature_min_celsius');
    const maxTemp = temperatureProperties.find(prop => prop.key === 'temperature_max_celsius');
    
    if (minTemp && maxTemp) {
      return `${minTemp.value} - ${maxTemp.value}`;
    } else if (minTemp) {
      return `Min: ${minTemp.value}`;
    } else if (maxTemp) {
      return `Max: ${maxTemp.value}`;
    }
    return null;
  };

  // Create hardiness zone display
  const hardinessRange = () => {
    const minZone = hardinessProperties.find(prop => prop.key === 'hardiness_zone_min');
    const maxZone = hardinessProperties.find(prop => prop.key === 'hardiness_zone_max');
    
    if (minZone && maxZone && minZone.value && maxZone.value) {
      return `USDA Zones ${minZone.value} - ${maxZone.value}`;
    } else if (minZone && minZone.value) {
      return `USDA Zone ${minZone.value}+`;
    } else if (maxZone && maxZone.value) {
      return `USDA Zone ${maxZone.value} and below`;
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Temperature Requirements */}
      {(temperatureProperties.length > 0 || temperatureRange()) && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Thermometer className="h-5 w-5 text-red-600" />
              Temperature Requirements
            </CardTitle>
          </CardHeader>
          <CardContent>
            {temperatureRange() && (
              <div className="flex items-center justify-between gap-4 py-2">
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-sm">🌡️</span>
                  <span className="text-sm text-muted-foreground">Ideal Range</span>
                </div>
                <span className="text-sm text-foreground ml-auto">
                  {temperatureRange()}
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Climate Hardiness */}
      {hardinessRange() && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <span className="text-lg">❄️</span>
              Climate Hardiness
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-4 py-2">
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-sm">🗺️</span>
                <span className="text-sm text-muted-foreground">Hardiness Zones</span>
              </div>
              <span className="text-sm text-foreground ml-auto">
                {hardinessRange()}
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Humidity & Air Conditions */}
      <EnvironmentGroup
        title="Humidity & Air Conditions"
        icon={<Droplets className="h-5 w-5 text-blue-600" />}
        properties={humidityProperties}
      />

      {/* Environmental Tolerances */}
      <EnvironmentGroup
        title="Environmental Tolerances"
        icon={<Wind className="h-5 w-5 text-gray-600" />}
        properties={toleranceProperties}
      />

      {/* Indoor/Outdoor Suitability */}
      <EnvironmentGroup
        title="Location Suitability"
        icon={<Home className="h-5 w-5 text-green-600" />}
        properties={locationProperties}
      />

      {/* Soil Requirements */}
      <EnvironmentGroup
        title="Soil Requirements"
        icon={<TestTube className="h-5 w-5 text-purple-600" />}
        properties={soilProperties}
      />
    </div>
  );
};

export default EnhancedPlantEnvironmentTab;