
import React, { useMemo } from 'react';
import { FixedSizeList as List } from 'react-window';
import { Plant } from '@/types';
import MemoizedPlantCard from '@/components/plants/MemoizedPlantCard';
import AddPlantCard from '@/components/plants/AddPlantCard';

interface VirtualizedPlantListProps {
  plants: Plant[];
  height: number;
  itemsPerRow?: number;
  itemHeight?: number;
  gap?: number;
  showAddCard?: boolean;
}

interface RowProps {
  index: number;
  style: React.CSSProperties;
  data: {
    plants: Plant[];
    itemsPerRow: number;
    gap: number;
    showAddCard: boolean;
    totalItems: number;
  };
}

const Row: React.FC<RowProps> = React.memo(({ index, style, data }) => {
  const { plants, itemsPerRow, gap, showAddCard, totalItems } = data;
  const startIndex = index * itemsPerRow;
  const endIndex = Math.min(startIndex + itemsPerRow, totalItems);
  
  const items = [];
  for (let i = startIndex; i < endIndex; i++) {
    if (i < plants.length) {
      // Regular plant card
      items.push(
        <div
          key={plants[i].id}
          style={{
            flex: `0 0 calc((100% - ${(itemsPerRow - 1) * gap}px) / ${itemsPerRow})`,
          }}
        >
          <MemoizedPlantCard plant={plants[i]} />
        </div>
      );
    } else if (i === plants.length && showAddCard) {
      // Add plant card
      items.push(
        <div
          key="add-plant-card"
          style={{
            flex: `0 0 calc((100% - ${(itemsPerRow - 1) * gap}px) / ${itemsPerRow})`,
          }}
        >
          <AddPlantCard />
        </div>
      );
    }
  }

  return (
    <div
      style={{
        ...style,
        display: 'flex',
        gap: `${gap}px`,
        padding: `0 ${gap}px`,
      }}
    >
      {items}
    </div>
  );
});

Row.displayName = 'VirtualizedRow';

const VirtualizedPlantList: React.FC<VirtualizedPlantListProps> = ({
  plants,
  height,
  itemsPerRow = 6,
  itemHeight = 240,
  gap = 12,
  showAddCard = false,
}) => {
  const totalItems = useMemo(() => {
    return plants.length + (showAddCard ? 1 : 0);
  }, [plants.length, showAddCard]);

  const itemData = useMemo(() => ({
    plants,
    itemsPerRow,
    gap,
    showAddCard,
    totalItems,
  }), [plants, itemsPerRow, gap, showAddCard, totalItems]);

  const rowCount = Math.ceil(totalItems / itemsPerRow);

  if (plants.length === 0 && !showAddCard) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">No plants to display</p>
      </div>
    );
  }

  return (
    <List
      height={height}
      width="100%"
      itemCount={rowCount}
      itemSize={itemHeight + gap}
      itemData={itemData}
      overscanCount={2}
    >
      {Row}
    </List>
  );
};

export default VirtualizedPlantList;
