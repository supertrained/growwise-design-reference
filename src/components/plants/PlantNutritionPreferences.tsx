
import { PlantPreferences } from "@/types";
import { UtensilsCrossed, Droplet, Scissors } from "lucide-react";
import { getHungerLevel, getThirstinessLevel, getPruningInfo } from "./utils/nutritionUtils";
import NutritionTable from "./NutritionTable";
import WateringTable from "./WateringTable";
import PruningTable from "./PruningTable";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface PlantNutritionPreferencesProps {
  preferences: PlantPreferences;
}

const PlantNutritionPreferences = ({ preferences }: PlantNutritionPreferencesProps) => {
  const hunger = getHungerLevel(
    preferences.fertilizer_frequency_vegetative_growth, 
    preferences.fertilizer_frequency_flowering_fruiting
  );
  const thirstiness = getThirstinessLevel(preferences.when_to_water);
  const pruningInfo = getPruningInfo(
    preferences.pruning_vegetative_growth,
    preferences.pruning_flowering_fruiting,
    preferences.pruning_dormancy
  );

  return (
    <div className="space-y-6">
      {/* Nutrition Section - Only show if data available */}
      {hunger && (
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="nutrition" className="border rounded-lg bg-white">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center space-x-3">
                <UtensilsCrossed className="h-6 w-6 text-orange-500" />
                <div className="text-left">
                  <h3 className="text-xl font-bold">Nutrition Information</h3>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
              <div className="space-y-4">
                <div className="text-sm text-gray-600">
                  {hunger.description}
                </div>
                <NutritionTable preferences={preferences} />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}

      {/* Watering Section - Only show if data available */}
      {thirstiness && (
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="watering" className="border rounded-lg bg-white">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center space-x-3">
                <Droplet className="h-6 w-6 text-blue-500" />
                <div className="text-left">
                  <h3 className="text-xl font-bold">Watering Information</h3>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
              <div className="space-y-4">
                <div className="text-sm text-gray-600">
                  {thirstiness.description}
                </div>
                <WateringTable preferences={preferences} />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}

      {/* Pruning Section - Only show if data available */}
      {pruningInfo && (
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="pruning" className="border rounded-lg bg-white">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center space-x-3">
                <Scissors className="h-6 w-6 text-green-600" />
                <div className="text-left">
                  <h3 className="text-xl font-bold">Pruning Information</h3>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
              <div className="space-y-4">
                <div className="text-sm text-gray-600">
                  {pruningInfo.description}
                </div>
                <PruningTable preferences={preferences} />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}

      {/* Show message if no care data available */}
      {!hunger && !thirstiness && !pruningInfo && (
        <div className="text-center py-8 text-muted-foreground">
          <p>No specific care information available for this plant.</p>
        </div>
      )}
    </div>
  );
};

export default PlantNutritionPreferences;
