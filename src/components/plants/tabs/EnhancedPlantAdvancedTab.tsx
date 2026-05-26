import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Microscope, Shield, Handshake, Database } from "lucide-react";
import { organizePlantData, formatPropertyValue } from "@/utils/plantDataOrganizer";
import { PropertyDisplay } from "../PropertyDisplay";

interface EnhancedPlantAdvancedTabProps {
  plantDetails: any;
  hasRealData: boolean;
}

const EnhancedPlantAdvancedTab = ({ plantDetails, hasRealData }: EnhancedPlantAdvancedTabProps) => {
  if (!plantDetails?.raw_data) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <Database className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
        <p className="text-base leading-6 text-foreground">Advanced information not available</p>
        <p className="text-sm leading-5 text-muted-foreground">Plant data not found</p>
      </div>
    );
  }

  // Get organized plant data
  const organizedData = organizePlantData(plantDetails.raw_data);
  const advancedSection = organizedData.find(section => section.sectionName === 'Advanced Information');

  if (!advancedSection || advancedSection.properties.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <Database className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
        <p className="text-base leading-6 text-foreground">No advanced information available</p>
      </div>
    );
  }

  // Organize advanced properties into logical groups
  const scientificProperties = advancedSection.properties.filter(prop => 
    prop.key === 'scientific_name'
  );
  
  
  const resistanceProperties = advancedSection.properties.filter(prop => 
    prop.key.includes('resistance')
  );
  
  const specialCareProperties = advancedSection.properties.filter(prop => 
    prop.key === 'special_care_notes'
  );

  const AdvancedGroup = ({ title, icon, properties }: {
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
            <div key={property.key} className="space-y-2">
              {property.key === 'special_care_notes' ? (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm leading-5 text-amber-800 whitespace-pre-wrap">
                    {formatPropertyValue(property)}
                  </p>
                </div>
              ) : (
                <PropertyDisplay property={property} />
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Scientific Classification */}
      <AdvancedGroup
        title="Scientific Classification"
        icon={<Microscope className="h-5 w-5 text-purple-600" />}
        properties={scientificProperties}
      />


      {/* Disease & Pest Resistance */}
      <AdvancedGroup
        title="Disease & Pest Resistance"
        icon={<Shield className="h-5 w-5 text-blue-600" />}
        properties={resistanceProperties}
      />

      {/* Special Care Notes */}
      <AdvancedGroup
        title="Special Care Notes"
        icon={<span className="text-lg">📝</span>}
        properties={specialCareProperties}
      />

    </div>
  );
};

export default EnhancedPlantAdvancedTab;