
import React, { memo } from 'react';
import { Plant } from '@/types';
import PlantCard from '@/components/dashboard/PlantCard';

interface MemoizedPlantCardProps {
  plant: Plant;
  hideLocation?: boolean;
  onPinToggle?: (e: React.MouseEvent, plant: Plant) => void;
}

const MemoizedPlantCard: React.FC<MemoizedPlantCardProps> = memo(({ 
  plant, 
  hideLocation = false, 
  onPinToggle 
}) => {
  return (
    <PlantCard 
      plant={plant} 
      hideLocation={hideLocation}
      onPinToggle={onPinToggle} 
    />
  );
}, (prevProps, nextProps) => {
  // Optimized comparison function for better performance
  const prevPlant = prevProps.plant;
  const nextPlant = nextProps.plant;
  
  // Check if critical plant properties have changed
  if (
    prevPlant.id !== nextPlant.id ||
    prevPlant.plant_name !== nextPlant.plant_name ||
    prevPlant.is_pinned !== nextPlant.is_pinned ||
    prevPlant.maturity_stage !== nextPlant.maturity_stage ||
    prevPlant.space_id !== nextPlant.space_id ||
    prevPlant.scientific_name !== nextPlant.scientific_name ||
    prevProps.hideLocation !== nextProps.hideLocation
  ) {
    return false; // Re-render needed
  }
  
  // Check if image data has changed
  const prevImage = prevPlant.plant_data?.default_image?.original_url;
  const nextImage = nextPlant.plant_data?.default_image?.original_url;
  
  if (prevImage !== nextImage) {
    return false; // Re-render needed
  }
  
  return true; // No re-render needed
});

MemoizedPlantCard.displayName = 'MemoizedPlantCard';

export default MemoizedPlantCard;
