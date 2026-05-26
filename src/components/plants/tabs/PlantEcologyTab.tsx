import { Badge } from "@/components/ui/badge";
import { Bug, Bird, TreePine, Droplets, Sun, MapPin } from "lucide-react";
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { getColoredBadgeProps } from "../utils/tagColors";

interface PlantEcologyTabProps {
  plantDetails: PlantSpeciesDetails | null;
  hasRealData: boolean;
}

const PlantEcologyTab = ({ plantDetails, hasRealData }: PlantEcologyTabProps) => {
  if (!plantDetails) {
    return (
      <div className="text-center text-gray-500 py-8">
        <TreePine className="h-12 w-12 mx-auto mb-4 text-gray-300" />
        <p>Ecological information not available</p>
        <p className="text-sm">Plant data not found</p>
      </div>
    );
  }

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
    <div className="space-y-6">
      {/* Wildlife Attraction */}
      {plantDetails.attracts && plantDetails.attracts.length > 0 && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <Bug className="h-5 w-5 text-green-600" />
            Attracts Wildlife
          </h3>
          <div className="flex flex-wrap gap-2">
            {plantDetails.attracts.map((animal, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {getAttractIcon(animal)}
                <span className="ml-1 capitalize">{animal}</span>
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Climate Hardiness */}
      {plantDetails.hardiness && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <MapPin className="h-5 w-5 text-blue-500" />
            Climate Zones
          </h3>
          <p className="text-sm text-gray-600">
            USDA Zones {plantDetails.hardiness.min}
            {plantDetails.hardiness.min !== plantDetails.hardiness.max && 
              ` - ${plantDetails.hardiness.max}`}
          </p>
        </div>
      )}

      {/* Propagation Methods */}
      {plantDetails.propagation && plantDetails.propagation.length > 0 && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <TreePine className="h-5 w-5 text-green-600" />
            Propagation Methods
          </h3>
          <div className="flex flex-wrap gap-2">
            {plantDetails.propagation.map((method, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {getPropagationIcon(method)} {method}
              </Badge>
            ))}
          </div>
          
          {/* Additional propagation information */}
          {plantDetails.raw_data?.propagation_notes && (
            <div className="w-full p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="space-y-2">
                <span className="text-sm font-medium text-green-700">Propagation Notes:</span>
                <p className="text-sm text-green-700 leading-relaxed whitespace-pre-wrap">
                  {plantDetails.raw_data.propagation_notes}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Pollination & Reproduction */}
      {(plantDetails.raw_data?.pollination_method || plantDetails.raw_data?.flowering_season || plantDetails.raw_data?.seed_production) && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <span className="text-lg">🌸</span>
            Pollination &amp; Reproduction
          </h3>
          
          {plantDetails.raw_data?.pollination_method && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Pollination Method:</span>
              <Badge variant="outline">{plantDetails.raw_data.pollination_method}</Badge>
            </div>
          )}
          
          {plantDetails.raw_data?.flowering_season && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Flowering Season:</span>
              <span className="text-sm font-medium">{plantDetails.raw_data.flowering_season}</span>
            </div>
          )}
          
          {plantDetails.raw_data?.seed_production && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Seed Production:</span>
              <Badge variant="secondary">{plantDetails.raw_data.seed_production}</Badge>
            </div>
          )}
        </div>
      )}

      {/* Natural Habitat */}
      {(plantDetails.raw_data?.native_habitat || plantDetails.raw_data?.natural_distribution || plantDetails.origin) && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <span className="text-lg">🌍</span>
            Natural Habitat
          </h3>
          
          {plantDetails.origin && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Origin:</span>
              <span className="text-sm font-medium">{plantDetails.origin.join(", ")}</span>
            </div>
          )}
          
          {plantDetails.raw_data?.native_habitat && (
            <div className="w-full p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="space-y-2">
                <span className="text-sm font-medium text-blue-700">Native Habitat:</span>
                <p className="text-sm text-blue-700 leading-relaxed whitespace-pre-wrap">
                  {plantDetails.raw_data.native_habitat}
                </p>
              </div>
            </div>
          )}
          
          {plantDetails.raw_data?.natural_distribution && (
            <div className="w-full p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="space-y-2">
                <span className="text-sm font-medium text-green-700">Distribution:</span>
                <p className="text-sm text-green-700 leading-relaxed whitespace-pre-wrap">
                  {plantDetails.raw_data.natural_distribution}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Environmental Tolerances */}
      {(plantDetails.drought_tolerant !== undefined || plantDetails.salt_tolerant !== undefined || 
        plantDetails.tropical !== undefined || plantDetails.invasive !== undefined) && (
        <div className="space-y-3">
          <h3 className="text-xl font-semibold">Environmental Tolerances</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {plantDetails.drought_tolerant !== undefined && (
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <Sun className="h-4 w-4 text-orange-500" />
                  <span className="text-sm font-medium text-gray-700">Drought</span>
                </div>
                <Badge {...getColoredBadgeProps(plantDetails.drought_tolerant ? "Tolerant" : "Sensitive", 'safety', 0)}>
                  {plantDetails.drought_tolerant ? "Tolerant" : "Sensitive"}
                </Badge>
              </div>
            )}

            {plantDetails.salt_tolerant !== undefined && (
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium text-gray-700">Salt</span>
                </div>
                <Badge {...getColoredBadgeProps(plantDetails.salt_tolerant ? "Tolerant" : "Sensitive", 'safety', 1)}>
                  {plantDetails.salt_tolerant ? "Tolerant" : "Sensitive"}
                </Badge>
              </div>
            )}

            {plantDetails.tropical !== undefined && (
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm">🌴</span>
                  <span className="text-sm font-medium text-gray-700">Tropical</span>
                </div>
                <Badge {...getColoredBadgeProps(plantDetails.tropical ? "Yes" : "No", 'safety', 2)}>
                  {plantDetails.tropical ? "Yes" : "No"}
                </Badge>
              </div>
            )}

            {plantDetails.invasive !== undefined && (
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm">⚠️</span>
                  <span className="text-sm font-medium text-gray-700">Invasive</span>
                </div>
                <Badge {...getColoredBadgeProps(plantDetails.invasive ? "Yes" : "No", 'safety', 3)}>
                  {plantDetails.invasive ? "Yes" : "No"}
                </Badge>
              </div>
            )}
            
            {/* Additional environmental tolerances */}
            {plantDetails.raw_data?.wind_tolerance && (
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm">💨</span>
                  <span className="text-sm font-medium text-gray-700">Wind Tolerance</span>
                </div>
                <Badge {...getColoredBadgeProps(plantDetails.raw_data.wind_tolerance, 'safety', 4)}>{plantDetails.raw_data.wind_tolerance}</Badge>
              </div>
            )}
            
            {plantDetails.raw_data?.frost_tolerance && (
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm">❄️</span>
                  <span className="text-sm font-medium text-gray-700">Frost Tolerance</span>
                </div>
                <Badge {...getColoredBadgeProps(plantDetails.raw_data.frost_tolerance, 'safety', 5)}>{plantDetails.raw_data.frost_tolerance}</Badge>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Seeds Information */}
      {plantDetails.seeds !== undefined && (
        <div className="space-y-3">
          <h3 className="text-xl font-semibold">Seeds</h3>
          <p className="text-sm text-gray-600">
            {plantDetails.seeds > 0 ? `${plantDetails.seeds} seeds available` : 'No seeds available'}
          </p>
        </div>
      )}
    </div>
  );
};

export default PlantEcologyTab;