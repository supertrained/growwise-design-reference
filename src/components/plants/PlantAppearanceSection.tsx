
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Flower, Apple, Leaf } from "lucide-react";
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { getColoredBadgeProps } from "./utils/tagColors";

interface PlantAppearanceSectionProps {
  plantDetails: PlantSpeciesDetails;
}

const PlantAppearanceSection = ({ plantDetails }: PlantAppearanceSectionProps) => {
  const getColorBadge = (color: string) => {
    const colorMap: Record<string, string> = {
      'dark-green': 'bg-green-800 text-white',
      'light-green': 'bg-green-200 text-green-800',
      'green': 'bg-green-500 text-white',
      'dark-brown': 'bg-amber-800 text-white',
      'brown': 'bg-amber-600 text-white',
      'red': 'bg-red-500 text-white',
      'yellow': 'bg-yellow-400 text-yellow-800',
      'purple': 'bg-purple-500 text-white',
      'white': 'bg-gray-100 text-gray-800 border',
      'pink': 'bg-pink-400 text-white',
    };
    
    return colorMap[color.toLowerCase()] || 'bg-gray-400 text-white';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-purple-600" />
          Physical Appearance
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Plant Anatomy */}
        {plantDetails.plant_anatomy && plantDetails.plant_anatomy.length > 0 && (
          <div>
            <h4 className="font-medium text-sm text-gray-700 mb-3">Plant Parts & Colors</h4>
            <div className="space-y-3">
              {plantDetails.plant_anatomy.map((part, index) => (
                <div key={index} className="flex items-center justify-between p-2">
                  <span className="text-sm font-medium capitalize">{part.part}</span>
                  <div className="flex gap-1">
                    {part.color.map((color, colorIndex) => (
                      <Badge 
                        key={colorIndex} 
                        className={`text-xs ${getColorBadge(color)}`}
                      >
                        {color.replace('-', ' ')}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <div className="grid grid-cols-2 gap-4">
          {plantDetails.flowers !== undefined && (
            <div className="flex items-center gap-2">
              <Flower className="h-4 w-4 text-pink-500" />
              <div className="text-xs">
                <div className="font-medium">Flowers</div>
                <div className={plantDetails.flowers ? "text-green-600" : "text-gray-500"}>
                  {plantDetails.flowers ? "Yes" : "No"}
                </div>
              </div>
            </div>
          )}

          {plantDetails.fruits !== undefined && (
            <div className="flex items-center gap-2">
              <Apple className="h-4 w-4 text-red-500" />
              <div className="text-xs">
                <div className="font-medium">Fruits</div>
                <div className={plantDetails.fruits ? "text-green-600" : "text-gray-500"}>
                  {plantDetails.fruits ? "Yes" : "No"}
                </div>
              </div>
            </div>
          )}

          {plantDetails.leaf !== undefined && (
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-green-500" />
              <div className="text-xs">
                <div className="font-medium">Leaves</div>
                <div className={plantDetails.leaf ? "text-green-600" : "text-gray-500"}>
                  {plantDetails.leaf ? "Yes" : "No"}
                </div>
              </div>
            </div>
          )}

          {plantDetails.cones !== undefined && (
            <div className="flex items-center gap-2">
              <span className="text-sm">🌲</span>
              <div className="text-xs">
                <div className="font-medium">Cones</div>
                <div className={plantDetails.cones ? "text-green-600" : "text-gray-500"}>
                  {plantDetails.cones ? "Yes" : "No"}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Special Characteristics */}
        <div className="flex flex-wrap gap-2">
          {plantDetails.thorny && (
            <Badge {...getColoredBadgeProps('Thorny', 'safety', 0)} className="text-xs">⚠️ Thorny</Badge>
          )}
          {plantDetails.edible_fruit && (
            <Badge {...getColoredBadgeProps('Edible Fruit', 'safety', 1)} className="text-xs">🍎 Edible Fruit</Badge>
          )}
          {plantDetails.edible_leaf && (
            <Badge {...getColoredBadgeProps('Edible Leaves', 'safety', 2)} className="text-xs">🌿 Edible Leaves</Badge>
          )}
          {plantDetails.cuisine && (
            <Badge {...getColoredBadgeProps('Culinary Use', 'generic', 0)} className="text-xs">👨‍🍳 Culinary Use</Badge>
          )}
        </div>

        {/* Size Information */}
        {plantDetails.dimensions && (
          <div className="text-sm text-gray-600 pt-2 border-t">
            <span className="font-medium">Expected Size:</span> {plantDetails.dimensions.min_value} - {plantDetails.dimensions.max_value} {plantDetails.dimensions.unit}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PlantAppearanceSection;
