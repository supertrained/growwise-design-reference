import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sprout, Calendar, Ruler, Clock, Handshake, Shield } from "lucide-react";
import { organizePlantData, formatPropertyValue } from "@/utils/plantDataOrganizer";
import { PropertyDisplay } from "../PropertyDisplay";

interface EnhancedPlantGrowthTabProps {
  plantDetails: any;
  hasRealData: boolean;
}

const EnhancedPlantGrowthTab = ({ plantDetails, hasRealData }: EnhancedPlantGrowthTabProps) => {
  if (!plantDetails?.raw_data) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <Sprout className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
        <p className="text-base leading-6 text-foreground">Growth information not available</p>
        <p className="text-sm leading-5 text-muted-foreground">Plant data not found</p>
      </div>
    );
  }

  // Get organized plant data
  const organizedData = organizePlantData(plantDetails.raw_data);
  const growthSection = organizedData.find(section => section.sectionName === 'Growth & Development');
  const advancedSection = organizedData.find(section => section.sectionName === 'Advanced Information');

  if (!growthSection || growthSection.properties.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <Sprout className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
        <p className="text-base leading-6 text-foreground">No growth information available</p>
      </div>
    );
  }

  // Organize growth properties into logical groups
  const lifecycleProperties = growthSection.properties.filter(prop => 
    prop.key.includes('_to_') || prop.key === 'total_lifecycle_months'
  );
  
  const physicalProperties = growthSection.properties.filter(prop => 
    prop.key.includes('mature_') || prop.key.includes('growth_habit') || prop.key.includes('root_type')
  );
  
  const periodProperties = growthSection.properties.filter(prop => 
    prop.key.includes('_period') && !prop.key.includes('_to_')
  );

  // Get moved properties from advanced section
  const companionProperties = advancedSection?.properties.filter(prop => 
    prop.key === 'companion_plants'
  ) || [];
  
  const propagationProperties = advancedSection?.properties.filter(prop => 
    prop.key === 'propagation_methods'
  ) || [];
  
  const containerProperties = advancedSection?.properties.filter(prop => 
    prop.key === 'container_suitable' || prop.key === 'staking_support_needs'
  ) || [];

  // Create lifecycle timeline data
  const lifecycleStages = [
    { key: 'seed_to_germination_weeks', label: 'Seed → Germination', unit: 'weeks', icon: '🌱' },
    { key: 'germination_to_seedling_weeks', label: 'Germination → Seedling', unit: 'weeks', icon: '🌿' },
    { key: 'seedling_to_juvenile_months', label: 'Seedling → Juvenile', unit: 'months', icon: '🌿' },
    { key: 'juvenile_to_adult_vegetative_months', label: 'Juvenile → Adult', unit: 'months', icon: '🌳' },
    { key: 'adult_vegetative_to_budding_months', label: 'Adult → Budding', unit: 'months', icon: '🌸' },
    { key: 'budding_to_flowering_months', label: 'Budding → Flowering', unit: 'months', icon: '🌺' },
    { key: 'flowering_to_fruit_set_months', label: 'Flowering → Fruit Set', unit: 'months', icon: '🍎' },
    { key: 'fruit_set_to_ripening_months', label: 'Fruit Set → Ripening', unit: 'months', icon: '🍇' },
    { key: 'ripening_to_maturity_months', label: 'Ripening → Maturity', unit: 'months', icon: '🍊' },
  ];

  const availableLifecycleStages = lifecycleStages.filter(stage => 
    lifecycleProperties.some(prop => prop.key === stage.key)
  );

  const totalLifecycle = lifecycleProperties.find(prop => prop.key === 'total_lifecycle_months');

  const LifecycleTimeline = () => {
    if (availableLifecycleStages.length === 0) return null;

    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Clock className="h-5 w-5 text-green-600" />
            Lifecycle Timeline
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {totalLifecycle && (
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg border border-green-200">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg">⏳</span>
                  <span className="text-sm font-medium text-foreground">Total Lifecycle</span>
                </div>
                <span className="text-sm text-foreground/80 pl-7">
                  {totalLifecycle.value}
                </span>
              </div>
            </div>
          )}
          
          <div className="space-y-3">
            {availableLifecycleStages.map((stage, index) => {
              const property = lifecycleProperties.find(prop => prop.key === stage.key);
              if (!property) return null;

              return (
                <div key={stage.key} className="flex flex-col gap-1 py-2 border-l-2 border-green-200 pl-4">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{stage.icon}</span>
                    <span className="text-sm text-muted-foreground">{stage.label}</span>
                  </div>
                  <span className="text-xs text-foreground/80 pl-6">
                    {property.value}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    );
  };

  const GrowthGroup = ({ title, icon, properties }: {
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

  // Create mature size display
  const matureSize = () => {
    const height = physicalProperties.find(prop => prop.key === 'mature_height_cm');
    const width = physicalProperties.find(prop => prop.key === 'mature_width_cm');
    
    if (height && width) {
      return `${height.value}cm H × ${width.value}cm W`;
    } else if (height) {
      return `Height: ${height.value}cm`;
    } else if (width) {
      return `Width: ${width.value}cm`;
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Lifecycle Timeline */}
      <LifecycleTimeline />

      {/* Mature Size Display */}
      {matureSize() && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Ruler className="h-5 w-5 text-blue-600" />
              Mature Size
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-4 py-2">
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-sm">📏</span>
                <span className="text-sm text-muted-foreground">Dimensions</span>
              </div>
              <span className="text-sm text-foreground ml-auto">
                {matureSize()}
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Physical Characteristics */}
      <GrowthGroup
        title="Physical Characteristics"
        icon={<Sprout className="h-5 w-5 text-green-600" />}
        properties={physicalProperties.filter(prop => 
          !prop.key.includes('mature_height') && !prop.key.includes('mature_width')
        )}
      />

      {/* Growth Periods */}
      <GrowthGroup
        title="Growth Periods"
        icon={<Calendar className="h-5 w-5 text-purple-600" />}
        properties={periodProperties}
      />

      {/* Companion Plants */}
      <GrowthGroup
        title="Companion Plants"
        icon={<Handshake className="h-5 w-5 text-green-600" />}
        properties={companionProperties}
      />

      {/* Propagation Methods */}
      <GrowthGroup
        title="Propagation Methods"
        icon={<span className="text-lg">🌱</span>}
        properties={propagationProperties}
      />

      {/* Container Growing */}
      <GrowthGroup
        title="Container Growing"
        icon={<span className="text-lg">🪴</span>}
        properties={containerProperties}
      />
    </div>
  );
};

export default EnhancedPlantGrowthTab;