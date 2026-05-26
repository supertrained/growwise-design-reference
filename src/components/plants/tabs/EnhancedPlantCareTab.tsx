import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sun, Droplets, Scissors, Calendar, Leaf } from "lucide-react";
import { organizePlantData, formatPropertyValue, PlantPropertySection } from "@/utils/plantDataOrganizer";
import { PropertyDisplay, PropertyList } from "../PropertyDisplay";

interface EnhancedPlantCareTabProps {
  plantDetails: any;
  hasRealData: boolean;
}

const EnhancedPlantCareTab = ({ plantDetails, hasRealData }: EnhancedPlantCareTabProps) => {
  if (!plantDetails?.raw_data) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <Leaf className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
        <p className="text-base leading-6 text-foreground">Care information not available</p>
        <p className="text-sm leading-5 text-muted-foreground">Plant data not found</p>
      </div>
    );
  }

  // Get organized plant data
  const organizedData = organizePlantData(plantDetails.raw_data);
  const careSection = organizedData.find(section => section.sectionName === 'Essential Care');

  if (!careSection || careSection.properties.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <Leaf className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
        <p className="text-base leading-6 text-foreground">No care information available</p>
      </div>
    );
  }

  // Organize care properties into logical groups
  const lightProperties = careSection.properties.filter(prop => 
    prop.key.includes('light')
  );
  
  const waterProperties = careSection.properties.filter(prop => 
    prop.key.includes('water')
  );
  
  const fertilizerProperties = careSection.properties.filter(prop => 
    prop.key.includes('fertilizer')
  );
  
  const pruningProperties = careSection.properties.filter(prop => 
    prop.key.includes('pruning')
  );
  
  const plantingProperties = careSection.properties.filter(prop => 
    prop.key.includes('planting') || prop.key.includes('harvest')
  );

  const CareGroup = ({ title, icon, properties, defaultOpen = false }: {
    title: string;
    icon: React.ReactNode;
    properties: any[];
    defaultOpen?: boolean;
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

  // Fertilizer care breakdown by growth phases
  const fertilizerByPhase = {
    vegetative: fertilizerProperties.filter(prop => prop.key.includes('vegetative')),
    flowering: fertilizerProperties.filter(prop => prop.key.includes('flowering')),
    dormancy: fertilizerProperties.filter(prop => prop.key.includes('dormancy')),
    general: fertilizerProperties.filter(prop => prop.key === 'fertilizer_avoid')
  };

  const FertilizerPhaseCard = ({ phase, properties }: { phase: string; properties: any[] }) => {
    if (properties.length === 0) return null;

    const phaseIcons: Record<string, string> = {
      vegetative: '🌱',
      flowering: '🌸',
      dormancy: '😴',
      general: '⚠️'
    };

    const phaseLabels: Record<string, string> = {
      vegetative: 'Vegetative Growth',
      flowering: 'Flowering & Fruiting',
      dormancy: 'Dormancy Period',
      general: 'General Guidelines'
    };

    return (
      <div className="space-y-3">
        <h4 className="text-sm leading-5 flex items-center gap-2">
          <span>{phaseIcons[phase]}</span>
          {phaseLabels[phase]}
        </h4>
        <div className="space-y-2">
          {properties.map((property) => (
            <div key={property.key} className="flex items-start justify-between gap-4">
              <span className="text-sm text-muted-foreground flex-shrink-0">
                {property.label.replace(` (${phaseLabels[phase]})`, '')}
              </span>
              <span className="text-sm text-foreground text-right ml-auto">
                {formatPropertyValue(property)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Light Requirements */}
      <CareGroup
        title="Light Requirements"
        icon={<Sun className="h-5 w-5 text-yellow-600" />}
        properties={lightProperties}
        defaultOpen={true}
      />

      {/* Watering Guidelines */}
      <CareGroup
        title="Watering Guidelines"
        icon={<Droplets className="h-5 w-5 text-blue-600" />}
        properties={waterProperties}
        defaultOpen={true}
      />

      {/* Fertilizer Schedule */}
      {fertilizerProperties.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Leaf className="h-5 w-5 text-green-600" />
              Fertilizer Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <FertilizerPhaseCard phase="vegetative" properties={fertilizerByPhase.vegetative} />
            <FertilizerPhaseCard phase="flowering" properties={fertilizerByPhase.flowering} />
            <FertilizerPhaseCard phase="dormancy" properties={fertilizerByPhase.dormancy} />
            <FertilizerPhaseCard phase="general" properties={fertilizerByPhase.general} />
          </CardContent>
        </Card>
      )}

      {/* Pruning Guidelines */}
      <CareGroup
        title="Pruning Guidelines"
        icon={<Scissors className="h-5 w-5 text-purple-600" />}
        properties={pruningProperties}
      />

      {/* Planting & Harvest Timing */}
      <CareGroup
        title="Planting & Harvest Timing"
        icon={<Calendar className="h-5 w-5 text-orange-600" />}
        properties={plantingProperties}
      />
    </div>
  );
};

export default EnhancedPlantCareTab;