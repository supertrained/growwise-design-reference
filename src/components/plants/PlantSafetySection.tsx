
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Shield, ShieldCheck, Heart, Home, Leaf } from "lucide-react";
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { getColoredBadgeProps } from "./utils/tagColors";

interface PlantSafetySectionProps {
  plantDetails: PlantSpeciesDetails;
}

const PlantSafetySection = ({ plantDetails }: PlantSafetySectionProps) => {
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
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-blue-600" />
          Safety & Suitability
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Safety Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-2">
              {getSafetyIcon(!!plantDetails.poisonous_to_humans)}
              <span className="text-sm font-medium">Humans</span>
            </div>
            <Badge {...getColoredBadgeProps(plantDetails.poisonous_to_humans ? "Toxic" : "Safe", 'safety', 0)}>
              {plantDetails.poisonous_to_humans ? "Toxic" : "Safe"}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-2">
              {getSafetyIcon(!!plantDetails.poisonous_to_pets)}
              <span className="text-sm font-medium">Pets</span>
            </div>
            <Badge {...getColoredBadgeProps(plantDetails.poisonous_to_pets ? "Toxic" : "Safe", 'safety', 1)}>
              {plantDetails.poisonous_to_pets ? "Toxic" : "Safe"}
            </Badge>
          </div>
        </div>

        {/* Suitability */}
        <div className="space-y-3">
          {plantDetails.indoor !== undefined && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Home className="h-4 w-4 text-blue-500" />
                <span className="text-sm">Indoor Growing</span>
              </div>
              <Badge {...getColoredBadgeProps(plantDetails.indoor ? "Suitable" : "Not Suitable", 'safety', 2)}>
                {plantDetails.indoor ? "Suitable" : "Not Suitable"}
              </Badge>
            </div>
          )}

          {plantDetails.medicinal && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-red-500" />
                <span className="text-sm">Medicinal Properties</span>
              </div>
              <Badge {...getColoredBadgeProps('Has Medicinal Value', 'safety', 3)}>
                Has Medicinal Value
              </Badge>
            </div>
          )}

          {plantDetails.care_level && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-green-500" />
                <span className="text-sm">Care Difficulty</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {plantDetails.care_level}
              </p>
            </div>
          )}
        </div>

        {/* Special Properties */}
        <div className="flex flex-wrap gap-2 pt-2">
          {plantDetails.drought_tolerant && (
            <Badge {...getColoredBadgeProps('Drought Tolerant', 'safety', 4)} className="text-xs">Drought Tolerant</Badge>
          )}
          {plantDetails.salt_tolerant && (
            <Badge {...getColoredBadgeProps('Salt Tolerant', 'safety', 5)} className="text-xs">Salt Tolerant</Badge>
          )}
          {plantDetails.rare && (
            <Badge {...getColoredBadgeProps('Rare Species', 'safety', 6)} className="text-xs">Rare Species</Badge>
          )}
          {plantDetails.invasive && (
            <Badge {...getColoredBadgeProps('Invasive', 'safety', 7)} className="text-xs">Invasive</Badge>
          )}
          {plantDetails.tropical && (
            <Badge {...getColoredBadgeProps('Tropical', 'safety', 8)} className="text-xs">Tropical</Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default PlantSafetySection;
