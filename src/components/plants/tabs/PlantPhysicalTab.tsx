
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Eye, Flower, Apple } from "lucide-react";
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { formatDimensions, getColorBadge } from "../utils/plantCareUtils";
import { getColoredBadgeProps } from "../utils/tagColors";

interface PlantPhysicalTabProps {
  plantDetails: PlantSpeciesDetails | null;
  hasRealData: boolean;
}

const PlantPhysicalTab = ({ plantDetails, hasRealData }: PlantPhysicalTabProps) => {
  if (!plantDetails) {
    return (
      <div className="text-center text-gray-500 py-8">
        <Eye className="h-12 w-12 mx-auto mb-4 text-gray-300" />
        <p>Physical characteristics not available</p>
        <p className="text-sm">Plant data not found</p>
      </div>
    );
  }

  const formatPlantDimensions = () => {
    if (!plantDetails.dimensions) return null;
    const { min_value, max_value, unit } = plantDetails.dimensions;
    if (min_value && max_value) {
      return `${min_value} - ${max_value} ${unit}`;
    } else if (min_value) {
      return `${min_value} ${unit}`;
    }
    return null;
  };

  // Format spread dimensions
  const formatSpreadDimensions = () => {
    const rawData = plantDetails?.raw_data;
    if (!rawData) return null;
    
    const minSpread = rawData.spread_min_cm;
    const maxSpread = rawData.spread_max_cm;
    
    if (minSpread && maxSpread) {
      return `${minSpread} - ${maxSpread} cm`;
    } else if (minSpread) {
      return `${minSpread} cm`;
    } else if (maxSpread) {
      return `${maxSpread} cm`;
    }
    return null;
  };

  // Get growth habit information
  const getGrowthHabit = () => {
    return plantDetails?.raw_data?.growth_habit || null;
  };

  // Get root type information
  const getRootType = () => {
    return plantDetails?.raw_data?.root_type || null;
  };

  return (
    <div className="space-y-6">
      {/* Size & Growth */}
      {(formatPlantDimensions() || formatSpreadDimensions() || getGrowthHabit() || getRootType()) && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <TrendingUp className="h-5 w-5 text-green-600" />
            Size &amp; Growth Characteristics
          </h3>
          
          {formatPlantDimensions() && (
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700">Height:</span>
              <span className="text-sm font-semibold text-gray-900">{formatPlantDimensions()}</span>
            </div>
          )}
          
          {formatSpreadDimensions() && (
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700">Spread:</span>
              <span className="text-sm font-semibold text-gray-900">{formatSpreadDimensions()}</span>
            </div>
          )}
          
          {getGrowthHabit() && (
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700">Growth Habit:</span>
              <Badge {...getColoredBadgeProps(getGrowthHabit(), 'generic', 0)}>{getGrowthHabit()}</Badge>
            </div>
          )}
          
          {getRootType() && (
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700">Root Type:</span>
              <Badge {...getColoredBadgeProps(getRootType(), 'generic', 1)}>{getRootType()}</Badge>
            </div>
          )}
        </div>
      )}

      {/* Plant Parts & Colors */}
      {plantDetails.plant_anatomy && plantDetails.plant_anatomy.length > 0 && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <Eye className="h-5 w-5 text-purple-600" />
            Plant Parts & Colors
          </h3>
          <div className="space-y-3">
            {plantDetails.plant_anatomy.map((part, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
                <span className="text-sm font-medium capitalize">{part.part}</span>
                <div className="flex flex-wrap gap-2">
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

      {/* Leaf Characteristics */}
      {(plantDetails.raw_data?.leaf_texture || plantDetails.raw_data?.leaf_shape || plantDetails.raw_data?.leaf_arrangement) && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <span className="text-lg">🌿</span>
            Leaf Characteristics
          </h3>
          
          {plantDetails.raw_data?.leaf_texture && (
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700">Texture:</span>
              <Badge {...getColoredBadgeProps(plantDetails.raw_data.leaf_texture, 'generic', 2)}>{plantDetails.raw_data.leaf_texture}</Badge>
            </div>
          )}
          
          {plantDetails.raw_data?.leaf_shape && (
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700">Shape:</span>
              <Badge {...getColoredBadgeProps(plantDetails.raw_data.leaf_shape, 'generic', 3)}>{plantDetails.raw_data.leaf_shape}</Badge>
            </div>
          )}
          
          {plantDetails.raw_data?.leaf_arrangement && (
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700">Arrangement:</span>
              <Badge {...getColoredBadgeProps(plantDetails.raw_data.leaf_arrangement, 'generic', 4)}>{plantDetails.raw_data.leaf_arrangement}</Badge>
            </div>
          )}
        </div>
      )}

      {/* Physical Features */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Physical Features</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {plantDetails.flowers !== undefined && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flower className="h-4 w-4 text-pink-500" />
                <span className="text-sm">Flowers</span>
              </div>
              <div className={`text-sm ${plantDetails.flowers ? "text-green-600" : "text-gray-500"}`}>
                {plantDetails.flowers ? "Yes" : "No"}
              </div>
            </div>
          )}
          {plantDetails.fruits !== undefined && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Apple className="h-4 w-4 text-red-500" />
                <span className="text-sm">Fruits</span>
              </div>
              <div className={`text-sm ${plantDetails.fruits ? "text-green-600" : "text-gray-500"}`}>
                {plantDetails.fruits ? "Yes" : "No"}
              </div>
            </div>
          )}
          {plantDetails.leaf !== undefined && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm">🌿</span>
                <span className="text-sm">Leaves</span>
              </div>
              <div className={`text-sm ${plantDetails.leaf ? "text-green-600" : "text-gray-500"}`}>
                {plantDetails.leaf ? "Yes" : "No"}
              </div>
            </div>
          )}
          {plantDetails.cones !== undefined && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm">🌲</span>
                <span className="text-sm">Cones</span>
              </div>
              <div className={`text-sm ${plantDetails.cones ? "text-green-600" : "text-gray-500"}`}>
                {plantDetails.cones ? "Yes" : "No"}
              </div>
            </div>
          )}
          
          {/* Additional physical features from raw data */}
          {plantDetails.raw_data?.stem_texture && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm">🌱</span>
                <span className="text-sm">Stem Texture</span>
              </div>
              <Badge variant="outline" className="text-xs">{plantDetails.raw_data.stem_texture}</Badge>
            </div>
          )}
          
          {plantDetails.raw_data?.bark_texture && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm">🌳</span>
                <span className="text-sm">Bark Texture</span>
              </div>
              <Badge variant="outline" className="text-xs">{plantDetails.raw_data.bark_texture}</Badge>
            </div>
          )}
        </div>
      </div>

      {/* Special Characteristics */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Special Characteristics</h3>
        <div className="flex flex-wrap gap-2">
          {plantDetails.thorny && (
            <Badge variant="outline" className="text-xs">⚠️ Thorny</Badge>
          )}
          {plantDetails.edible_fruit && (
            <Badge variant="secondary" className="text-xs">🍎 Edible Fruit</Badge>
          )}
          {plantDetails.edible_leaf && (
            <Badge variant="secondary" className="text-xs">🌿 Edible Leaves</Badge>
          )}
          {plantDetails.cuisine && (
            <Badge variant="secondary" className="text-xs">👨‍🍳 Culinary Use</Badge>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlantPhysicalTab;
