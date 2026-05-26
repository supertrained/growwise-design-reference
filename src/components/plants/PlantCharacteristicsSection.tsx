
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { Sun, Droplet, UtensilsCrossed, Scissors } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getColoredBadgeProps } from "./utils/tagColors";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface PlantCharacteristicsSectionProps {
  plantDetails: PlantSpeciesDetails;
}

const PlantCharacteristicsSection = ({ plantDetails }: PlantCharacteristicsSectionProps) => {
  const formatWateringBenchmark = (benchmark: any) => {
    if (!benchmark) return null;
    return `Water every ${benchmark.value} ${benchmark.unit}`;
  };

  const getHungerLevel = (growthRate: string, maintenance: string) => {
    if (growthRate?.toLowerCase().includes('high')) {
      return { level: 'High', description: 'Requires regular fertilization for optimal growth' };
    } else if (growthRate?.toLowerCase().includes('low') && maintenance?.toLowerCase().includes('low')) {
      return { level: 'Low', description: 'Minimal fertilization needs' };
    } else {
      return { level: 'Moderate', description: 'Benefits from occasional fertilization' };
    }
  };

  const formatPruningInfo = () => {
    const months = plantDetails.pruning_month;
    const count = plantDetails.pruning_count;
    
    if (!months && !count) {
      return 'Minimal pruning required';
    }
    
    let info = '';
    if (count && Array.isArray(count) && count.length > 0) {
      info += `Prune ${count.length} time${count.length > 1 ? 's' : ''} yearly`;
    }
    
    if (months && Array.isArray(months) && months.length > 0) {
      const monthStr = months.slice(0, 3).join(', ');
      info += info ? ` (${monthStr})` : `Recommended in: ${monthStr}`;
    }
    
    return info || 'Minimal pruning required';
  };

  const hungerLevel = getHungerLevel(plantDetails.growth_rate, plantDetails.maintenance);

  return (
    <div className="space-y-6">
      {/* Sunlight Requirements */}
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="sunlight" className="border rounded-lg bg-white">
          <AccordionTrigger className="px-6 py-4 hover:no-underline">
            <div className="flex items-center space-x-3">
              <Sun className="h-6 w-6 text-yellow-500" />
              <div className="text-left">
                <h3 className="text-xl font-bold">Sunlight Requirements</h3>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-4">
            <div className="space-y-3">
              {plantDetails.sunlight && plantDetails.sunlight.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {plantDetails.sunlight.map((light, index) => (
                    <Badge key={index} {...getColoredBadgeProps(light, 'generic', index)}>
                      {light}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">Sunlight requirements not specified</p>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Thirstiness Level */}
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="watering" className="border rounded-lg bg-white">
          <AccordionTrigger className="px-6 py-4 hover:no-underline">
            <div className="flex items-center space-x-3">
              <Droplet className="h-6 w-6 text-blue-500" />
              <div className="text-left">
                <h3 className="text-xl font-bold">Thirstiness Level</h3>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-4">
            <div className="space-y-3">
              {plantDetails.watering && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Water Needs:</span>
                  <Badge {...getColoredBadgeProps(plantDetails.watering, 'generic', 0)}>
                    {plantDetails.watering}
                  </Badge>
                </div>
              )}
              
              {plantDetails.watering_general_benchmark && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Frequency:</span>
                  <span className="font-medium">{formatWateringBenchmark(plantDetails.watering_general_benchmark)}</span>
                </div>
              )}
              
              {!plantDetails.watering && !plantDetails.watering_general_benchmark && (
                <p className="text-gray-600">Watering information not available</p>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Hunger Level */}
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="nutrition" className="border rounded-lg bg-white">
          <AccordionTrigger className="px-6 py-4 hover:no-underline">
            <div className="flex items-center space-x-3">
              <UtensilsCrossed className="h-6 w-6 text-orange-500" />
              <div className="text-left">
                <h3 className="text-xl font-bold">Hunger Level</h3>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Fertilization Needs:</span>
                <Badge {...getColoredBadgeProps(hungerLevel.level, 'generic', 0)}>
                  {hungerLevel.level}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">{hungerLevel.description}</p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Pruning Personality */}
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="pruning" className="border rounded-lg bg-white">
          <AccordionTrigger className="px-6 py-4 hover:no-underline">
            <div className="flex items-center space-x-3">
              <Scissors className="h-6 w-6 text-green-600" />
              <div className="text-left">
                <h3 className="text-xl font-bold">Pruning Personality</h3>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-4">
            <div className="space-y-3">
              <p className="text-sm text-gray-600">{formatPruningInfo()}</p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default PlantCharacteristicsSection;
