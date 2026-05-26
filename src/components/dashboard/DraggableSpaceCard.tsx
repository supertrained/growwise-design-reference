import { PlantingSpace, Plant } from "@/types";
import SpaceCard from "./SpaceCard";
import { useRef, useEffect } from "react";

interface DraggableSpaceCardProps {
  space: PlantingSpace;
  plantCount: number;
  plants: Plant[];
  index: number;
  isDraggedOver: boolean;
  dropPosition: 'before' | 'after' | null;
  isDragging: boolean;
  isTouchDragging?: boolean;
  isBeingDragged?: boolean;
  onDragStart: (e: React.DragEvent, space: PlantingSpace, index: number) => void;
  onDragEnd: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDragEnter: (e: React.DragEvent, index: number) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, index: number) => void;
  onTouchStart?: (e: React.TouchEvent, space: PlantingSpace, index: number) => void;
  onTouchMove?: (e: React.TouchEvent) => void;
  onTouchEnd?: (e: React.TouchEvent) => void;
  onTouchCancel?: () => void;
  registerCardElement?: (index: number, element: HTMLElement | null) => void;
}

const DraggableSpaceCard = ({
  space,
  plantCount,
  plants,
  index,
  isDraggedOver,
  dropPosition,
  isDragging,
  isTouchDragging = false,
  isBeingDragged = false,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDragEnter,
  onDragLeave,
  onDrop,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  onTouchCancel,
  registerCardElement,
}: DraggableSpaceCardProps) => {
  const dragStartTime = useRef<number>(0);
  const isDragStarted = useRef(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Register card element for touch drag detection
  useEffect(() => {
    if (registerCardElement && cardRef.current) {
      registerCardElement(index, cardRef.current);
      return () => registerCardElement(index, null);
    }
  }, [index, registerCardElement]);

  const handleMouseDown = (e: React.MouseEvent) => {
    dragStartTime.current = Date.now();
    isDragStarted.current = false;
  };

  const handleDragStart = (e: React.DragEvent) => {
    isDragStarted.current = true;
    console.log('DraggableSpaceCard: Starting drag for space:', space.id);
    onDragStart(e, space, index);
  };

  const handleCardClick = (e: React.MouseEvent) => {
    // Prevent navigation if this was actually a drag operation
    if (isDragStarted.current || isDragging || isTouchDragging) {
      console.log('Preventing click navigation due to drag operation');
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Prevent navigation if mouse was held down for too long (likely a drag attempt)
    const holdTime = Date.now() - dragStartTime.current;
    if (holdTime > 200) {
      console.log('Preventing click navigation due to long hold time:', holdTime);
      e.preventDefault();
      e.stopPropagation();
      return;
    }
  };

  const handleTouchStartWrapper = (e: React.TouchEvent) => {
    if (onTouchStart) {
      onTouchStart(e, space, index);
    }
  };

  return (
    <div 
      className="relative"
      ref={cardRef}
      data-space-index={index}
    >
      {/* Drop indicator before */}
      {isDraggedOver && dropPosition === 'before' && (
        <div className="absolute -top-2 left-0 right-0 h-1 bg-emerald-400 rounded-full z-10 shadow-lg animate-pulse" />
      )}
      
      <div
        draggable
        onMouseDown={handleMouseDown}
        onDragStart={handleDragStart}
        onDragEnd={onDragEnd}
        onDragOver={(e) => onDragOver(e, index)}
        onDragEnter={(e) => onDragEnter(e, index)}
        onDragLeave={onDragLeave}
        onDrop={(e) => onDrop(e, index)}
        onTouchStart={handleTouchStartWrapper}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchCancel}
        className={`transition-all duration-200 select-none touch-manipulation ${
          isDragging || isTouchDragging ? 'cursor-grabbing' : 'cursor-grab'
        } ${isBeingDragged ? 'opacity-50 scale-95' : ''}`}
        style={{
          userSelect: 'none',
          WebkitUserSelect: 'none',
        }}
      >
        <div onClick={handleCardClick}>
          <SpaceCard space={space} plantCount={plantCount} plants={plants} />
        </div>
      </div>
      
      {/* Drop indicator after */}
      {isDraggedOver && dropPosition === 'after' && (
        <div className="absolute -bottom-2 left-0 right-0 h-1 bg-emerald-400 rounded-full z-10 shadow-lg animate-pulse" />
      )}
    </div>
  );
};

export default DraggableSpaceCard;
