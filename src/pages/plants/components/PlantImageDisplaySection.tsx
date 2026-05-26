
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plant } from "@/types";
import { getPlantImageUrl, handlePlantImageError } from "@/utils/plantImageUtils";
import PlantImageUpload from "@/components/plants/PlantImageUpload";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";

interface PlantImageDisplaySectionProps {
  plant: Plant;
}

const PlantImageDisplaySection = ({ plant }: PlantImageDisplaySectionProps) => {
  const [currentImageUrl, setCurrentImageUrl] = useState<string>(getPlantImageUrl(plant));
  const [imageRefreshKey, setImageRefreshKey] = useState<number>(Date.now());
  const { fetchPlants } = useEnhancedGardenStore();

  // Update image URL when plant changes
  useEffect(() => {
    const newImageUrl = getPlantImageUrl(plant);
    setCurrentImageUrl(newImageUrl);
    setImageRefreshKey(Date.now());
  }, [plant.custom_image_url, plant.plant_library?.image_url, plant.plant_data]);

  const handleImageUploaded = async (imageUrl: string) => {
    console.log("Image uploaded/deleted, refreshing plant data");
    
    // Refresh the plants data to get the updated image URL
    if (plant.user_id) {
      await fetchPlants(plant.user_id, true); // Force refresh
    }
    
    // Force image refresh
    const refreshKey = Date.now();
    setImageRefreshKey(refreshKey);
    
    if (imageUrl) {
      console.log("Image updated: Your plant image has been updated successfully.");
    } else {
      console.log("Image removed: Custom image removed. Using default image.");
    }
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Plant Image</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center space-y-4">
          {/* Photo frame with mounted effect */}
          <div className="bg-card p-4 rounded-xl shadow-lg border border-border">
            <div className="relative w-48 aspect-[4/3] rounded-lg overflow-hidden bg-muted">
              <img 
                key={imageRefreshKey}
                src={currentImageUrl}
                alt={plant.plant_name}
                className="absolute inset-0 w-full h-full object-contain"
                onError={(e) => handlePlantImageError(e, plant)}
                onLoad={() => console.log("Edit plant image loaded successfully")}
              />
            </div>
          </div>
          
          <PlantImageUpload 
            plantName={plant.plant_name} 
            plantId={plant.id}
            currentImageUrl={plant.custom_image_url || undefined}
            onImageUploaded={handleImageUploaded}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default PlantImageDisplaySection;
