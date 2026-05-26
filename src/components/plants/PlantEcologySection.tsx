
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bug, Bird, TreePine, Droplets, Sun, MapPin } from "lucide-react";
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { getColoredBadgeProps } from "./utils/tagColors";

interface PlantEcologySectionProps {
  plantDetails: PlantSpeciesDetails;
}

const PlantEcologySection = ({ plantDetails }: PlantEcologySectionProps) => {
  const getAttractIcon = (type: string) => {
    const iconMap: Record<string, JSX.Element> = {
      bees: <Bug className="h-4 w-4 text-yellow-500" />,
      birds: <Bird className="h-4 w-4 text-blue-500" />,
      butterflies: <Bug className="h-4 w-4 text-purple-500" />,
    };
    return iconMap[type.toLowerCase()] || <Bug className="h-4 w-4 text-green-500" />;
  };

  const getPropagationIcon = (method: string) => {
    const iconMap: Record<string, string> = {
      seed: "🌱",
      cutting: "✂️",
      division: "🔄",
      layering: "🌿",
    };
    return iconMap[method.toLowerCase()] || "🌱";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TreePine className="h-5 w-5 text-green-600" />
          Environmental Impact & Ecology
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Wildlife Attraction */}
        {plantDetails.attracts && plantDetails.attracts.length > 0 && (
          <div>
            <h4 className="font-medium text-sm text-gray-700 mb-2">Attracts Wildlife</h4>
            <div className="flex flex-wrap gap-2">
              {plantDetails.attracts.map((animal, index) => (
                <div key={index} className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-md text-xs">
                  {getAttractIcon(animal)}
                  <span className="capitalize">{animal}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Climate Hardiness */}
        {plantDetails.hardiness && (
          <div>
            <h4 className="font-medium text-sm text-gray-700 mb-2">Climate Zones</h4>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-blue-500" />
              <span className="text-sm">
                USDA Zones {plantDetails.hardiness.min}
                {plantDetails.hardiness.min !== plantDetails.hardiness.max && 
                  ` - ${plantDetails.hardiness.max}`}
              </span>
            </div>
          </div>
        )}

        {/* Propagation Methods */}
        {plantDetails.propagation && plantDetails.propagation.length > 0 && (
          <div>
            <h4 className="font-medium text-sm text-gray-700 mb-2">Propagation Methods</h4>
            <div className="flex flex-wrap gap-2">
              {plantDetails.propagation.map((method, index) => (
                <Badge key={index} {...getColoredBadgeProps(method, 'generic', index)} className="text-xs">
                  {getPropagationIcon(method)} {method}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Environmental Tolerances */}
        <div className="grid grid-cols-2 gap-4">
          {plantDetails.drought_tolerant !== undefined && (
            <div className="flex items-center gap-2">
              <Sun className="h-4 w-4 text-orange-500" />
              <div className="text-xs">
                <div className="font-medium">Drought</div>
                <div className={plantDetails.drought_tolerant ? "text-green-600" : "text-red-600"}>
                  {plantDetails.drought_tolerant ? "Tolerant" : "Sensitive"}
                </div>
              </div>
            </div>
          )}

          {plantDetails.salt_tolerant !== undefined && (
            <div className="flex items-center gap-2">
              <Droplets className="h-4 w-4 text-blue-500" />
              <div className="text-xs">
                <div className="font-medium">Salt</div>
                <div className={plantDetails.salt_tolerant ? "text-green-600" : "text-red-600"}>
                  {plantDetails.salt_tolerant ? "Tolerant" : "Sensitive"}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Seeds Information */}
        {plantDetails.seeds !== undefined && (
          <div className="text-xs text-gray-600">
            <span className="font-medium">Seeds:</span> {plantDetails.seeds > 0 ? `${plantDetails.seeds} available` : 'No seeds'}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PlantEcologySection;
