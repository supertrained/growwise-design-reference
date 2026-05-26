import { useState, useCallback, useRef } from 'react';
import { PlantingSpace } from '@/types';

interface UseSpaceDragAndDropProps {
  spaces: PlantingSpace[];
  onReorder: (orderedSpaces: PlantingSpace[]) => void;
}

const SCROLL_ZONE_HEIGHT = 80; // pixels from edge to trigger scroll
const SCROLL_SPEED = 8; // pixels per frame

export const useSpaceDragAndDrop = ({ spaces, onReorder }: UseSpaceDragAndDropProps) => {
  const [draggedSpace, setDraggedSpace] = useState<PlantingSpace | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [dropPosition, setDropPosition] = useState<'before' | 'after' | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  const dragCounter = useRef(0);
  const scrollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const clearScrollInterval = useCallback(() => {
    if (scrollIntervalRef.current) {
      clearInterval(scrollIntervalRef.current);
      scrollIntervalRef.current = null;
    }
  }, []);

  const handleAutoScroll = useCallback((clientY: number) => {
    const scrollZoneTop = SCROLL_ZONE_HEIGHT;
    const scrollZoneBottom = window.innerHeight - SCROLL_ZONE_HEIGHT;
    
    // Clear existing interval
    clearScrollInterval();
    
    // Scroll up if near top
    if (clientY < scrollZoneTop) {
      scrollIntervalRef.current = setInterval(() => {
        window.scrollBy(0, -SCROLL_SPEED);
      }, 16); // ~60fps
    }
    // Scroll down if near bottom  
    else if (clientY > scrollZoneBottom) {
      scrollIntervalRef.current = setInterval(() => {
        window.scrollBy(0, SCROLL_SPEED);
      }, 16);
    }
  }, [clearScrollInterval]);

  const handleDragStart = useCallback((e: React.DragEvent, space: PlantingSpace, index: number) => {
    console.log('🎯 Drag started:', space.name, 'at index', index);
    setDraggedSpace(space);
    setDraggedIndex(index);
    setIsDragging(true);
    
    // Set drag image and data
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', space.id);
    
    // Add a slight delay to allow the drag image to be set
    setTimeout(() => {
      const element = e.target as HTMLElement;
      element.style.opacity = '0.5';
    }, 0);
  }, []);

  const handleDragEnd = useCallback((e: React.DragEvent) => {
    console.log('🏁 Drag ended');
    const element = e.target as HTMLElement;
    element.style.opacity = '1';
    
    clearScrollInterval();
    setDraggedSpace(null);
    setDraggedIndex(null);
    setDragOverIndex(null);
    setDropPosition(null);
    setIsDragging(false);
    dragCounter.current = 0;
  }, [clearScrollInterval]);

  const handleDragOver = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    // Trigger auto-scroll based on cursor position
    handleAutoScroll(e.clientY);
    
    if (draggedIndex === null || draggedIndex === index) return;
    
    // Calculate drop position based on mouse position
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const midpoint = rect.top + rect.height / 2;
    const position = e.clientY < midpoint ? 'before' : 'after';
    
    setDragOverIndex(index);
    setDropPosition(position);
  }, [draggedIndex, handleAutoScroll]);

  const handleDragEnter = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
    dragCounter.current++;
    
    if (draggedIndex !== index) {
      setDragOverIndex(index);
    }
  }, [draggedIndex]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    dragCounter.current--;
    
    if (dragCounter.current === 0) {
      setDragOverIndex(null);
      setDropPosition(null);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    console.log('📦 Drop at index:', dropIndex, 'from index:', draggedIndex, 'position:', dropPosition);
    
    clearScrollInterval();
    
    if (draggedIndex === null || draggedSpace === null) return;
    if (draggedIndex === dropIndex) return;
    
    // Create new array with reordered spaces
    const newSpaces = [...spaces];
    const [removed] = newSpaces.splice(draggedIndex, 1);
    
    // Calculate the new insert index
    let insertIndex = dropIndex;
    if (dropPosition === 'after') {
      insertIndex = dropIndex + 1;
    }
    
    // Adjust for the removed item if dragging from before to after
    if (draggedIndex < dropIndex && dropPosition === 'before') {
      insertIndex--;
    } else if (draggedIndex > dropIndex && dropPosition === 'after') {
      // No adjustment needed
    } else if (draggedIndex < insertIndex) {
      insertIndex--;
    }
    
    newSpaces.splice(insertIndex, 0, removed);
    
    console.log('📋 New order:', newSpaces.map(s => s.name));
    onReorder(newSpaces);
    
    // Reset state
    setDraggedSpace(null);
    setDraggedIndex(null);
    setDragOverIndex(null);
    setDropPosition(null);
    setIsDragging(false);
    dragCounter.current = 0;
  }, [spaces, draggedIndex, draggedSpace, dropPosition, onReorder, clearScrollInterval]);

  // Container-level handler to capture drag events anywhere in the grid
  const handleContainerDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    // Always trigger auto-scroll based on cursor position
    handleAutoScroll(e.clientY);
  }, [handleAutoScroll]);

  return {
    draggedSpace,
    draggedIndex,
    dragOverIndex,
    dropPosition,
    isDragging,
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDragEnter,
    handleDragLeave,
    handleDrop,
    handleContainerDragOver,
  };
};
