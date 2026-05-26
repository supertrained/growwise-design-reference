
import React, { memo, useCallback, useMemo } from 'react';
import { Plant } from '@/types';
import { useIsMobile } from '@/hooks/use-mobile';
import VirtualizedPlantList from './VirtualizedPlantList';
import MemoizedPlantCard from './MemoizedPlantCard';
import AddPlantCard from './AddPlantCard';

interface OptimizedPlantCardGridProps {
  plants: Plant[];
  virtualized?: boolean;
  maxItemsBeforeVirtualization?: number;
  showAddCard?: boolean;
}

const OptimizedPlantCardGrid: React.FC<OptimizedPlantCardGridProps> = memo(({
  plants,
  virtualized = true,
  maxItemsBeforeVirtualization = 30,
  showAddCard = false,
}) => {
  const isMobile = useIsMobile();

  // Memoize items per row calculation for better performance
  const itemsPerRow = useMemo(() => {
    if (isMobile) return 3;
    
    const width = window.innerWidth;
    if (width >= 1536) return 12; // 2xl screens
    if (width >= 1280) return 10; // xl screens
    if (width >= 1024) return 8;  // lg screens
    if (width >= 768) return 6;   // md screens
    return 4; // sm screens
  }, [isMobile]);

  // Memoize virtualization decision
  const shouldVirtualize = useMemo(() => {
    return virtualized && plants.length > maxItemsBeforeVirtualization;
  }, [virtualized, plants.length, maxItemsBeforeVirtualization]);

  // Memoize container height for virtualization
  const containerHeight = useMemo(() => 600, []);

  // Early return for virtualized view
  if (shouldVirtualize) {
    return (
      <VirtualizedPlantList
        plants={plants}
        height={containerHeight}
        itemsPerRow={itemsPerRow}
        itemHeight={240}
        gap={12}
        showAddCard={showAddCard}
      />
    );
  }

  // Regular grid for smaller lists with memoized cards
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 2xl:grid-cols-12 gap-2 md:gap-3">
      {plants.map((plant) => (
        <MemoizedPlantCard key={plant.id} plant={plant} />
      ))}
      {showAddCard && <AddPlantCard />}
    </div>
  );
});

OptimizedPlantCardGrid.displayName = 'OptimizedPlantCardGrid';

export default OptimizedPlantCardGrid;
