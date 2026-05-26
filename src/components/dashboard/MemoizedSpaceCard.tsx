
import React, { memo } from 'react';
import { PlantingSpace, Plant } from '@/types';
import SpaceCard from './SpaceCard';

interface MemoizedSpaceCardProps {
  space: PlantingSpace;
  plantCount: number;
  plants: Plant[];
}

const MemoizedSpaceCard: React.FC<MemoizedSpaceCardProps> = memo(({ 
  space, 
  plantCount, 
  plants 
}) => {
  return <SpaceCard space={space} plantCount={plantCount} plants={plants} />;
}, (prevProps, nextProps) => {
  // Custom comparison for better performance
  return (
    prevProps.space.id === nextProps.space.id &&
    prevProps.space.name === nextProps.space.name &&
    prevProps.space.is_pinned === nextProps.space.is_pinned &&
    prevProps.plantCount === nextProps.plantCount &&
    prevProps.plants.length === nextProps.plants.length &&
    prevProps.plants.every((plant, index) => 
      plant.id === nextProps.plants[index]?.id &&
      plant.plant_name === nextProps.plants[index]?.plant_name
    )
  );
});

MemoizedSpaceCard.displayName = 'MemoizedSpaceCard';

export default MemoizedSpaceCard;
