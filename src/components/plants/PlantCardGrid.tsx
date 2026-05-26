
import { Plant } from "@/types";
import { useAuth } from "@/context/AuthContext";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useCallback } from "react";
import MemoizedPlantCard from "./MemoizedPlantCard";

interface PlantCardGridProps {
  plants: Plant[];
}

const PlantCardGrid = ({ plants }: PlantCardGridProps) => {
  const { user } = useAuth();
  const { pinPlant, unpinPlant } = useEnhancedGardenStore();

  const handlePinToggle = useCallback(async (e: React.MouseEvent, plant: Plant) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user?.id) return;
    
    try {
      if (plant.is_pinned) {
        await unpinPlant(user.id, plant.id);
      } else {
        await pinPlant(user.id, plant.id);
      }
    } catch (error) {
      console.error('Error toggling pin status:', error);
    }
  }, [pinPlant, unpinPlant, user?.id]);

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 2xl:grid-cols-12 gap-2 md:gap-3">
      {plants.map(plant => (
        <MemoizedPlantCard 
          key={plant.id} 
          plant={plant} 
          onPinToggle={handlePinToggle}
        />
      ))}
    </div>
  );
};

export default PlantCardGrid;
