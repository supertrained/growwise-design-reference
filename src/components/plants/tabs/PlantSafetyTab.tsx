import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Shield, ShieldCheck, Heart, Home, Leaf } from "lucide-react";
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { getColoredBadgeProps } from "../utils/tagColors";

interface PlantSafetyTabProps {
  plantDetails: PlantSpeciesDetails | null;
  hasRealData: boolean;
}

const PlantSafetyTab = ({ plantDetails, hasRealData }: PlantSafetyTabProps) => {
  if (!plantDetails) {
    return (
      <div className="text-center text-gray-500 py-8">
        <Shield className="h-12 w-12 mx-auto mb-4 text-gray-300" />
        <p>Safety information not available</p>
        <p className="text-sm">Plant data not found</p>
      </div>
    );
  }

  const getSafetyIcon = (isHazardous: boolean) => {
    return isHazardous ? (
      <AlertTriangle className="h-4 w-4 text-red-500" />
    ) : (
      <ShieldCheck className="h-4 w-4 text-green-500" />
    );
  };

  const getCareLevel = () => {
    const level = plantDetails.care_level?.toLowerCase();
    const colorMap = {
      easy: "bg-green-100 text-green-700 border-green-300",
      medium: "bg-amber-100 text-amber-700 border-amber-300",
      hard: "bg-red-100 text-red-700 border-red-300"
    };
    return colorMap[level as keyof typeof colorMap] || "bg-gray-100 text-gray-700 border-gray-300";
  };

  return (
    <div className="space-y-6">
      {/* Safety Information */}
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-xl font-semibold">
          <Shield className="h-5 w-5 text-blue-600" />
          Safety Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center justify-between p-3 rounded-lg border border-border">
            <div className="flex items-center gap-2">
              {getSafetyIcon(!!plantDetails.poisonous_to_humans)}
              <span className="text-sm">Humans</span>
            </div>
            <Badge {...getColoredBadgeProps(plantDetails.poisonous_to_humans ? "Toxic" : "Safe", 'safety')}>
              {plantDetails.poisonous_to_humans ? "Toxic" : "Safe"}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg border border-border">
            <div className="flex items-center gap-2">
              {getSafetyIcon(!!plantDetails.poisonous_to_pets)}
              <span className="text-sm">Pets</span>
            </div>
            <Badge {...getColoredBadgeProps(plantDetails.poisonous_to_pets ? "Toxic" : "Safe", 'safety')}>
              {plantDetails.poisonous_to_pets ? "Toxic" : "Safe"}
            </Badge>
          </div>
        </div>
        
        {/* Additional safety warnings */}
        {(plantDetails.raw_data?.skin_irritant || plantDetails.raw_data?.allergen_potential || plantDetails.raw_data?.safety_notes) && (
          <div className="space-y-2">
            {plantDetails.raw_data?.skin_irritant && (
              <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-orange-500" />
                  <span className="text-sm font-medium text-orange-700">Skin Irritant</span>
                </div>
                <p className="text-xs text-orange-600 mt-1">May cause skin irritation upon contact</p>
              </div>
            )}
            
            {plantDetails.raw_data?.allergen_potential && (
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm font-medium text-yellow-700">Allergen Potential: {plantDetails.raw_data.allergen_potential}</span>
                </div>
              </div>
            )}
            
            {plantDetails.raw_data?.safety_notes && (
              <div className="w-full p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="space-y-2">
                  <span className="text-sm font-medium text-red-700">Safety Notes:</span>
                  <p className="text-sm text-red-700 leading-relaxed whitespace-pre-wrap">
                    {plantDetails.raw_data.safety_notes}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Suitability */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">Suitability</h3>
        <div className="space-y-3">
          {plantDetails.indoor !== undefined && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Home className="h-4 w-4 text-blue-500" />
                <span className="text-sm">Indoor Growing</span>
              </div>
              <Badge {...getColoredBadgeProps(plantDetails.indoor ? "Suitable" : "Not Suitable", 'generic', 0)}>
                {plantDetails.indoor ? "Suitable" : "Not Suitable"}
              </Badge>
            </div>
          )}
          
          {/* Container suitability */}
          {plantDetails.raw_data?.container_suitable !== undefined && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm">🪴</span>
                <span className="text-sm">Container Growing</span>
              </div>
              <Badge {...getColoredBadgeProps(plantDetails.raw_data.container_suitable ? "Suitable" : "Not Suitable", 'generic', 1)}>
                {plantDetails.raw_data.container_suitable ? "Suitable" : "Not Suitable"}
              </Badge>
            </div>
          )}
          
          {/* Beginner friendly */}
          {plantDetails.raw_data?.beginner_friendly !== undefined && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm">🌱</span>
                <span className="text-sm">Beginner Friendly</span>
              </div>
              <Badge {...getColoredBadgeProps(plantDetails.raw_data.beginner_friendly ? "Yes" : "No", 'generic', 2)}>
                {plantDetails.raw_data.beginner_friendly ? "Yes" : "No"}
              </Badge>
            </div>
          )}

          {plantDetails.medicinal && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-red-500" />
                <span className="text-sm">Medicinal Properties</span>
              </div>
              <Badge {...getColoredBadgeProps("Has Medicinal Value", 'generic', 3)}>Has Medicinal Value</Badge>
            </div>
          )}

          {plantDetails.care_level && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-green-500" />
                <span className="text-sm">Care Difficulty</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{plantDetails.care_level}</p>
            </div>
          )}
        </div>
        
        {/* Indoor care requirements */}
        {plantDetails.raw_data?.indoor_care_notes && (
          <div className="w-full p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="space-y-2">
              <span className="text-sm font-medium text-blue-700">Indoor Care:</span>
              <p className="text-sm text-blue-700 leading-relaxed whitespace-pre-wrap">
                {plantDetails.raw_data.indoor_care_notes}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Special Properties */}
      {(plantDetails.drought_tolerant || plantDetails.salt_tolerant || plantDetails.rare || 
        plantDetails.invasive || plantDetails.tropical) && (
        <div className="space-y-3">
          <h3 className="text-xl font-semibold">Special Properties</h3>
          <div className="flex flex-wrap gap-2">
            {plantDetails.drought_tolerant && (
              <Badge {...getColoredBadgeProps("Drought Tolerant", 'generic', 0)} className="text-xs">Drought Tolerant</Badge>
            )}
            {plantDetails.salt_tolerant && (
              <Badge {...getColoredBadgeProps("Salt Tolerant", 'generic', 1)} className="text-xs">Salt Tolerant</Badge>
            )}
            {plantDetails.rare && (
              <Badge {...getColoredBadgeProps("Rare Species", 'generic', 2)} className="text-xs">Rare Species</Badge>
            )}
            {plantDetails.invasive && (
              <Badge {...getColoredBadgeProps("Invasive", 'safety')} className="text-xs">Invasive</Badge>
            )}
            {plantDetails.tropical && (
              <Badge {...getColoredBadgeProps("Tropical", 'generic', 3)} className="text-xs">Tropical</Badge>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlantSafetyTab;