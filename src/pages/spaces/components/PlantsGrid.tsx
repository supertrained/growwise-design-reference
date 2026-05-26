
import { Card } from "@/components/ui/card";
import { Calendar, Droplets, Leaf } from "lucide-react";
import { Plant, PlantingSpace } from "@/types";
import { getPlantImageUrl, handlePlantImageError } from "@/utils/plantImageUtils";

interface PlantsGridProps {
  spacePlants: Plant[];
  space: PlantingSpace;
  onAddPlant: () => void;
}

const PlantsGrid = ({ spacePlants, space, onAddPlant }: PlantsGridProps) => {
  const calculatePlantAge = (plantingDate: string) => {
    const planted = new Date(plantingDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - planted.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-4 w-full">
      {spacePlants.map(plant => {
        const plantAge = calculatePlantAge(plant.planting_date);
        return (
          <div key={plant.id} className="w-full">
            <Card className="group relative hover:shadow-xl transition-all duration-300 overflow-hidden w-full border-0 shadow-lg bg-gradient-to-r from-white to-gray-50/50 hover:from-white hover:to-emerald-50/30">
              <div className="flex h-36">
                {/* Enhanced Image section with proper plant images */}
                <div className="w-36 h-full flex-shrink-0 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-emerald-200">
                    <img 
                      src={getPlantImageUrl(plant, 'medium')}
                      alt={plant.plant_name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      onError={(e) => handlePlantImageError(e, plant)}
                    />
                  </div>
                  {/* Days since planted badge */}
                  <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full font-medium">
                    {plantAge}d
                  </div>
                </div>
                
                {/* Enhanced Content section */}
                <div className="flex-1 min-w-0 p-5">
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 truncate mb-1">
                        {plant.plant_name}
                      </h3>
                      <p className="text-sm text-gray-500 italic truncate mb-3">
                        {plant.scientific_name}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-4 w-4 text-emerald-500" />
                          <span className="text-xs text-gray-600 font-medium">
                            {new Date(plant.planting_date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Droplets className="h-4 w-4 text-blue-500" />
                          <span className="text-xs text-gray-600 font-medium">
                            {plant.maturity_stage || 'Growing'}
                          </span>
                        </div>
                      </div>
                      
                      {/* Progress bar for plant maturity */}
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min((plantAge / 90) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        );
      })}
      
      <div className="w-full mt-6">
        <Card 
          className="group cursor-pointer border-2 border-dashed border-emerald-300 hover:border-emerald-400 bg-gradient-to-br from-emerald-50/30 to-emerald-100/20 hover:from-emerald-50/50 hover:to-emerald-100/40 transition-all duration-300 hover:shadow-lg backdrop-blur-sm w-full"
          onClick={onAddPlant}
        >
          <div className="flex items-center h-32 p-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-200 to-emerald-300 group-hover:from-emerald-300 group-hover:to-emerald-400 flex items-center justify-center mr-6 transition-all duration-300 flex-shrink-0 group-hover:scale-110">
              <Leaf className="w-8 h-8 text-emerald-700 group-hover:text-emerald-800 transition-colors duration-300" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-800 group-hover:text-emerald-800 transition-colors duration-300 text-lg mb-2">
                Add New Plant
              </h3>
              <p className="text-sm text-gray-600 group-hover:text-emerald-700 transition-colors duration-300 truncate">
                Add another plant to {space.name}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PlantsGrid;
