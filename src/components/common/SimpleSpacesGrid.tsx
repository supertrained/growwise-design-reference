import DraggableSpaceCard from "@/components/dashboard/DraggableSpaceCard";
import AddSpaceCard from "@/components/spaces/AddSpaceCard";
import { PlantingSpace, Plant } from "@/types";
import { useSpaceDragAndDrop } from "@/hooks/useSpaceDragAndDrop";
import { useTouchDragAndDrop } from "@/hooks/useTouchDragAndDrop";

interface SimpleSpacesGridProps {
  spaces: PlantingSpace[];
  getPlantCountForSpace: (spaceId: string) => number;
  plants: Plant[];
  showAddCard?: boolean;
  userId?: string;
  onReorder?: (orderedSpaces: PlantingSpace[]) => void;
}

const SimpleSpacesGrid = ({ 
  spaces, 
  getPlantCountForSpace, 
  plants, 
  showAddCard = false,
  userId,
  onReorder
}: SimpleSpacesGridProps) => {
  const canDrag = !!userId && !!onReorder;
  
  // Desktop drag and drop
  const {
    dragOverIndex: desktopDragOverIndex,
    dropPosition: desktopDropPosition,
    isDragging,
    draggedIndex: desktopDraggedIndex,
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDragEnter,
    handleDragLeave,
    handleDrop,
    handleContainerDragOver,
  } = useSpaceDragAndDrop({
    spaces,
    onReorder: onReorder || (() => {}),
  });

  // Touch drag and drop for mobile
  const {
    draggedIndex: touchDraggedIndex,
    dragOverIndex: touchDragOverIndex,
    dropPosition: touchDropPosition,
    isTouchDragging,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    handleTouchCancel,
    registerCardElement,
  } = useTouchDragAndDrop({
    spaces,
    onReorder: onReorder || (() => {}),
    enabled: canDrag,
  });

  // Combine desktop and touch states
  const activeDragOverIndex = isTouchDragging ? touchDragOverIndex : desktopDragOverIndex;
  const activeDropPosition = isTouchDragging ? touchDropPosition : desktopDropPosition;
  const activeDraggedIndex = isTouchDragging ? touchDraggedIndex : desktopDraggedIndex;
  const isAnyDragging = isDragging || isTouchDragging;

  // Helper to get plants for a specific space
  const getPlantsForSpace = (spaceId: string) => {
    return plants.filter(p => p.space_id === spaceId);
  };

  return (
    <div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      onDragOver={canDrag ? handleContainerDragOver : undefined}
    >
      {spaces.map((space, index) => (
        canDrag ? (
          <DraggableSpaceCard
            key={space.id}
            space={space}
            plantCount={getPlantCountForSpace(space.id)}
            plants={getPlantsForSpace(space.id)}
            index={index}
            isDraggedOver={activeDragOverIndex === index}
            dropPosition={activeDragOverIndex === index ? activeDropPosition : null}
            isDragging={isDragging}
            isTouchDragging={isTouchDragging}
            isBeingDragged={activeDraggedIndex === index && isAnyDragging}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
            registerCardElement={registerCardElement}
          />
        ) : (
          <DraggableSpaceCard
            key={space.id}
            space={space}
            plantCount={getPlantCountForSpace(space.id)}
            plants={getPlantsForSpace(space.id)}
            index={index}
            isDraggedOver={false}
            dropPosition={null}
            isDragging={false}
            onDragStart={() => {}}
            onDragEnd={() => {}}
            onDragOver={() => {}}
            onDragEnter={() => {}}
            onDragLeave={() => {}}
            onDrop={() => {}}
          />
        )
      ))}
      {showAddCard && <AddSpaceCard />}
    </div>
  );
};

export default SimpleSpacesGrid;
