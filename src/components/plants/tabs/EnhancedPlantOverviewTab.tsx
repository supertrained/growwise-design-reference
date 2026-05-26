import { Plant } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Info, Leaf } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { organizePlantData, formatPropertyValue, PlantPropertySection } from "@/utils/plantDataOrganizer";
import { PropertyDisplay } from "../PropertyDisplay";
import PlantGrowthCard from "../PlantGrowthCard";
import InlineEditField from "../InlineEditField";
import { useOptimizedGardenStore } from "@/store/optimizedGardenStore";
import PlantNotesSection from "../notes/PlantNotesSection";

interface EnhancedPlantOverviewTabProps {
  plant: Plant;
  plantDetails: any;
  hasRealData: boolean;
  isLibraryView?: boolean;
}

const EnhancedPlantOverviewTab = ({ plant, plantDetails, hasRealData, isLibraryView = false }: EnhancedPlantOverviewTabProps) => {
  const navigate = useNavigate();

  const handleMoreFacts = () => {
    // Navigate to AI companion with plant-specific context
    const question = `Tell me some interesting and fun facts about ${plant.plant_name}${plant.scientific_name ? ` (${plant.scientific_name})` : ''}. I'd love to learn more fascinating details about this plant!`;
    const encodedQuestion = encodeURIComponent(question);
    navigate(`/ai-companion?question=${encodedQuestion}&plant=${encodeURIComponent(plant.plant_name)}`);
  };
  const { updatePlant, spaces } = useOptimizedGardenStore();

  // Check if this is a user-owned plant
  const isUserOwnedPlant = () => {
    return Boolean(
      plant.user_id &&
      plant.space_id &&
      plant.planting_date &&
      !plant.id.startsWith('temp-') &&
      !plant.id.startsWith('mock-')
    );
  };

  const handleFieldUpdate = async (field: string, value: string) => {
    try {
      const updatedPlant = { ...plant, [field]: value };
      await updatePlant(updatedPlant);
      console.log(`Plant updated - ${field.charAt(0).toUpperCase() + field.slice(1)} has been updated successfully`);
    } catch (error) {
      console.error('Failed to update plant:', error);
      throw error;
    }
  };

  // Get organized plant data from tb_plants
  const organizedData = organizePlantData(plantDetails?.raw_data);
  
  // Find spotlight section for fun facts
  const spotlightSection = organizedData.find(section => section.sectionName === 'Plant Spotlight');
  const funFactsProperty = spotlightSection?.properties.find(prop => prop.key === 'fun_facts');

  const SectionCard = ({ section }: { section: PlantPropertySection }) => (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Info className="h-5 w-5 text-primary" />
          {section.sectionName}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {section.properties.map((property) => (
          <PropertyDisplay key={property.key} property={property} />
        ))}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Fun Facts Hero Section - Prominently displayed first */}
      {funFactsProperty && Array.isArray(funFactsProperty.value) && funFactsProperty.value.length > 0 && (
        <Card className="bg-gradient-to-r from-emerald-50 to-sky-50 border-emerald-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-emerald-600" />
              Fun Plant Facts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {funFactsProperty.value.map((fact: string, index: number) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                  <span className="text-lg flex-shrink-0">✨</span>
                  <p className="text-base leading-6 text-foreground">{fact}</p>
                </div>
              ))}
            </div>
            
            {/* More Facts Button */}
            <div className="mt-4 pt-3 border-t border-emerald-200">
              <Button
                onClick={handleMoreFacts}
                variant="outline"
                className="w-full bg-white/50 hover:bg-emerald-50 border-emerald-300 text-emerald-700 hover:text-emerald-800"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                More Facts
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Personal Notes - Prominently placed for journaling */}
      {isUserOwnedPlant() && (
        <PlantNotesSection userPlantId={plant.id} />
      )}

      {/* Quick Care Guide */}
      <PlantGrowthCard 
        plant={plant} 
        isLibraryView={isLibraryView}
        spaces={spaces}
        onUpdateField={handleFieldUpdate}
      />

      {/* Plant Spotlight Information */}
      {spotlightSection && (
        <SectionCard section={{
          ...spotlightSection,
          properties: spotlightSection.properties.filter(prop => prop.key !== 'fun_facts')
        }} />
      )}
    </div>
  );
};

export default EnhancedPlantOverviewTab;
