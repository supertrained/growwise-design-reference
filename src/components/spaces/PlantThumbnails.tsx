
import { Plant } from "@/types";
import { getPlantImageUrl, handlePlantImageError } from "@/utils/plantImageUtils";

interface PlantThumbnailsProps {
  plants: Plant[];
  maxThumbnails?: number;
}

const PlantThumbnails = ({ plants, maxThumbnails = 5 }: PlantThumbnailsProps) => {
  const displayedPlants = plants.slice(0, maxThumbnails);
  const remainingCount = plants.length - maxThumbnails;

  if (plants.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center space-x-1">
      <div className="flex -space-x-1">
        {displayedPlants.map((plant, index) => (
          <div
            key={plant.id}
            className="relative w-8 h-8 rounded-full border-2 border-white shadow-sm overflow-hidden bg-gray-100"
            style={{ zIndex: displayedPlants.length - index }}
            title={plant.plant_name}
          >
            <img
              src={getPlantImageUrl(plant, 'small')}
              alt={plant.plant_name}
              className="w-full h-full object-cover"
              onError={(e) => handlePlantImageError(e, plant)}
            />
          </div>
        ))}
      </div>
      {remainingCount > 0 && (
        <div className="text-sm text-gray-500 font-medium ml-1">
          +{remainingCount} more
        </div>
      )}
    </div>
  );
};

export default PlantThumbnails;
