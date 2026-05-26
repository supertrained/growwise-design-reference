
import { Plant, PlantingSpace } from "@/types";
import { Calendar, Droplets } from "lucide-react";
import { getPlantImageUrl, handlePlantImageError } from "@/utils/plantImageUtils";

interface IndividualPlantsListProps {
  plants: Plant[];
  space: PlantingSpace;
  onPlantClick?: (plantId: string) => void;
}

const IndividualPlantsList = ({ plants, space, onPlantClick }: IndividualPlantsListProps) => {
  const handlePlantClick = (plant: Plant) => {
    console.log('IndividualPlantsList: Plant clicked:', plant.plant_name);
    
    if (onPlantClick) {
      onPlantClick(plant.id);
    }
  };

  const calculatePlantAge = (plantingDate: string) => {
    const planted = new Date(plantingDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - planted.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="border-t border-gray-100 bg-gray-50/50">
      <div className="p-4">
        <h4 className="text-sm font-medium text-gray-700 mb-3">
          Individual Plants ({plants.length})
        </h4>
        <div className="space-y-2">
          {plants.map((plant) => {
            const plantAge = calculatePlantAge(plant.planting_date);
            return (
              <div
                key={plant.id}
                className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-200 cursor-pointer"
                onClick={() => handlePlantClick(plant)}
              >
                {/* Small plant image */}
                <div className="w-12 h-12 flex-shrink-0 relative overflow-hidden rounded-lg bg-gradient-to-br from-emerald-100 to-emerald-200">
                  <img 
                    src={getPlantImageUrl(plant, 'small')}
                    alt={plant.plant_name}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => handlePlantImageError(e, plant)}
                  />
                </div>
                
                {/* Plant details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-gray-900 truncate">
                      Plant #{plant.id.slice(-4)}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                      {plantAge}d old
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-xs text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-emerald-500" />
                      <span>
                        {new Date(plant.planting_date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </span>
                    </div>
                    {plant.maturity_stage && (
                      <div className="flex items-center gap-1">
                        <Droplets className="h-3 w-3 text-blue-500" />
                        <span>{plant.maturity_stage}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default IndividualPlantsList;
