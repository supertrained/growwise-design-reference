import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Plus } from "lucide-react";
import PlantCareCard from "@/components/plants/PlantCareCard";
import PlantEnvironmentPreferences from "@/components/plants/PlantEnvironmentPreferences";
import PlantNutritionPreferences from "@/components/plants/PlantNutritionPreferences";
import HardinessZoneCompatibilityBadge from '@/components/plants/HardinessZoneCompatibilityBadge';
import WishlistButton from '@/components/plants/WishlistButton';
import { useTBPlantDetails } from "@/hooks/useTBPlantDetails";
import { useAuth } from "@/context/AuthContext";
import { useEnhancedGardenStore } from '@/store/useEnhancedGardenStore';
import { useGardenLocationStore } from '@/store/useGardenLocationStore';
import { checkHardinessCompatibility } from '@/utils/hardinessZoneUtils';
import { extractSuburbFromAddress } from '@/utils/locationUtils';
import { useMemo, useEffect } from 'react';
import type { TBPlant } from "@/services/hybridPlantService";

interface PlantDetailsReviewStepProps {
  selectedPlant: TBPlant;
  onBack: () => void;
  onAddPlant: () => void;
}

const PlantDetailsReviewStep = ({ selectedPlant, onBack, onAddPlant }: PlantDetailsReviewStepProps) => {
  const { plantDetails, preferences, hasRealData } = useTBPlantDetails(selectedPlant);
  const { user } = useAuth();
  const { getUserFavorites } = useEnhancedGardenStore();
  const { gardenLocation } = useGardenLocationStore();

  // Load user favorites when component mounts
  useEffect(() => {
    if (user?.id) {
      getUserFavorites(user.id);
    }
  }, [user?.id, getUserFavorites]);

  // Hardiness zone compatibility check - use store as source of truth
  const hardinessCompatibility = useMemo(() => {
    if (!selectedPlant) return null;
    return checkHardinessCompatibility(
      gardenLocation?.hardiness_zone,
      selectedPlant.hardiness_zone_min,
      selectedPlant.hardiness_zone_max
    );
  }, [selectedPlant, gardenLocation?.hardiness_zone]);

  const locationName = useMemo(() => {
    return gardenLocation?.hardiness_zone || null;
  }, [gardenLocation?.hardiness_zone]);

  // Format the image URL properly for base64 data
  const imageUrl = selectedPlant.default_image 
    ? `data:image/jpeg;base64,${selectedPlant.default_image}`
    : null;

  // Create a mock Plant object for the PlantCareCard
  const mockPlant = {
    id: "temp-id",
    plant_name: selectedPlant.common_name,
    scientific_name: selectedPlant.scientific_name,
    plant_data: {
      common_name: selectedPlant.common_name,
      scientific_name: selectedPlant.scientific_name,
      image_url: imageUrl,
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Plant Header Card */}
      <Card className="overflow-hidden">
        {/* Full Width Hero Image */}
        {imageUrl && (
          <div className="w-full h-64 md:h-80 lg:h-96 bg-gray-100 relative">
            <img 
              src={imageUrl} 
              alt={selectedPlant.common_name}
              className="w-full h-full object-cover"
            />
            {/* Wishlist Button positioned over the image */}
            <div className="absolute bottom-3 left-3">
              <WishlistButton plant={selectedPlant} />
            </div>
          </div>
        )}
        
        {/* Plant Names Section */}
        <CardHeader className="text-center">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-snug">
              {selectedPlant.common_name}
            </h2>
            {selectedPlant.scientific_name && (
              <p className="text-lg md:text-xl text-muted-foreground leading-7">
                <em>{selectedPlant.scientific_name}</em>
              </p>
            )}
              {selectedPlant.other_names && selectedPlant.other_names.length > 0 && (
                <p className="text-sm leading-5 text-muted-foreground">
                  Also known as: {selectedPlant.other_names.join(", ")}
                </p>
              )}
              
              {/* Hardiness Zone Compatibility */}
              {hardinessCompatibility && (
                <div className="flex justify-center pt-2">
                  <HardinessZoneCompatibilityBadge 
                    compatibility={hardinessCompatibility} 
                    locationName={locationName}
                  />
                </div>
              )}
            </div>
        </CardHeader>
        
        {/* Action Buttons */}
        <CardContent>
          <div className="flex justify-center gap-4">
            <Button onClick={onBack} variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Search
            </Button>
            <Button onClick={onAddPlant} className="gap-2">
              <Plus className="h-4 w-4" />
              Add Plant
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Plant Care Details */}
      <div className="w-full">
        <PlantCareCard 
          plant={mockPlant as any}
          plantDetails={plantDetails}
          hasRealData={hasRealData}
          error={null}
          readOnly={true}
        />
      </div>

      {/* Complete Plant Guide */}
      {hasRealData && preferences && (
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-snug">
            Complete Plant Guide
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <PlantEnvironmentPreferences preferences={preferences} />
            <PlantNutritionPreferences preferences={preferences} />
          </div>
        </div>
      )}
    </div>
  );
};

export default PlantDetailsReviewStep;