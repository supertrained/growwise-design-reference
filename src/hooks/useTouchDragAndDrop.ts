import { useState, useCallback, useRef, useEffect } from 'react';
import { PlantingSpace } from '@/types';

interface UseTouchDragAndDropProps {
  spaces: PlantingSpace[];
  onReorder: (orderedSpaces: PlantingSpace[]) => void;
  enabled: boolean;
}

const LONG_PRESS_DELAY = 300; // ms to hold before drag starts
const SCROLL_ZONE_HEIGHT = 100; // pixels from edge to trigger scroll
const SCROLL_SPEED = 6; // pixels per frame

export const useTouchDragAndDrop = ({ spaces, onReorder, enabled }: UseTouchDragAndDropProps) => {
  const [draggedSpace, setDraggedSpace] = useState<PlantingSpace | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [dropPosition, setDropPosition] = useState<'before' | 'after' | null>(null);
  const [isTouchDragging, setIsTouchDragging] = useState(false);
  const [touchPosition, setTouchPosition] = useState<{ x: number; y: number } | null>(null);

  const longPressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const scrollIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartPosRef = useRef<{ x: number; y: number } | null>(null);
  const cardElementsRef = useRef<Map<number, HTMLElement>>(new Map());

  const clearLongPressTimer = useCallback(() => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  }, []);

  const clearScrollInterval = useCallback(() => {
    if (scrollIntervalRef.current) {
      clearInterval(scrollIntervalRef.current);
      scrollIntervalRef.current = null;
    }
  }, []);

  const handleAutoScroll = useCallback((clientY: number) => {
    const scrollZoneTop = SCROLL_ZONE_HEIGHT;
    const scrollZoneBottom = window.innerHeight - SCROLL_ZONE_HEIGHT;
    
    clearScrollInterval();
    
    if (clientY < scrollZoneTop) {
      scrollIntervalRef.current = setInterval(() => {
        window.scrollBy(0, -SCROLL_SPEED);
      }, 16);
    } else if (clientY > scrollZoneBottom) {
      scrollIntervalRef.current = setInterval(() => {
        window.scrollBy(0, SCROLL_SPEED);
      }, 16);
    }
  }, [clearScrollInterval]);

  const findDropTarget = useCallback((clientX: number, clientY: number): { index: number; position: 'before' | 'after' } | null => {
    const elements = document.querySelectorAll('[data-space-index]');
    
    for (const element of elements) {
      const rect = element.getBoundingClientRect();
      
      if (clientX >= rect.left && clientX <= rect.right && 
          clientY >= rect.top && clientY <= rect.bottom) {
        const index = parseInt(element.getAttribute('data-space-index') || '0', 10);
        const midpoint = rect.top + rect.height / 2;
        const position = clientY < midpoint ? 'before' : 'after';
        return { index, position };
      }
    }
    
    return null;
  }, []);

  const registerCardElement = useCallback((index: number, element: HTMLElement | null) => {
    if (element) {
      cardElementsRef.current.set(index, element);
    } else {
      cardElementsRef.current.delete(index);
    }
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent, space: PlantingSpace, index: number) => {
    if (!enabled) return;
    
    const touch = e.touches[0];
    touchStartPosRef.current = { x: touch.clientX, y: touch.clientY };
    
    clearLongPressTimer();
    
    longPressTimerRef.current = setTimeout(() => {
      console.log('🎯 Touch drag started:', space.name, 'at index', index);
      setDraggedSpace(space);
      setDraggedIndex(index);
      setIsTouchDragging(true);
      setTouchPosition({ x: touch.clientX, y: touch.clientY });
      
      // Haptic feedback
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    }, LONG_PRESS_DELAY);
  }, [enabled, clearLongPressTimer]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!enabled) return;
    
    const touch = e.touches[0];
    
    // If not dragging yet, check if user moved too much (indicates scroll intent)
    if (!isTouchDragging && touchStartPosRef.current) {
      const deltaX = Math.abs(touch.clientX - touchStartPosRef.current.x);
      const deltaY = Math.abs(touch.clientY - touchStartPosRef.current.y);
      
      // If moved more than 10px, cancel the long press (user is scrolling)
      if (deltaX > 10 || deltaY > 10) {
        clearLongPressTimer();
        return;
      }
    }
    
    if (!isTouchDragging || draggedIndex === null) return;
    
    // Prevent page scrolling while dragging
    e.preventDefault();
    
    setTouchPosition({ x: touch.clientX, y: touch.clientY });
    
    // Auto-scroll
    handleAutoScroll(touch.clientY);
    
    // Find drop target
    const target = findDropTarget(touch.clientX, touch.clientY);
    
    if (target && target.index !== draggedIndex) {
      setDragOverIndex(target.index);
      setDropPosition(target.position);
    } else {
      setDragOverIndex(null);
      setDropPosition(null);
    }
  }, [enabled, isTouchDragging, draggedIndex, clearLongPressTimer, handleAutoScroll, findDropTarget]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    clearLongPressTimer();
    clearScrollInterval();
    
    if (!isTouchDragging || draggedIndex === null || draggedSpace === null) {
      setIsTouchDragging(false);
      setDraggedSpace(null);
      setDraggedIndex(null);
      setTouchPosition(null);
      return;
    }
    
    console.log('🏁 Touch drag ended at index:', dragOverIndex, 'position:', dropPosition);
    
    if (dragOverIndex !== null && dropPosition !== null && dragOverIndex !== draggedIndex) {
      // Perform reorder
      const newSpaces = [...spaces];
      const [removed] = newSpaces.splice(draggedIndex, 1);
      
      let insertIndex = dropPosition === 'after' ? dragOverIndex + 1 : dragOverIndex;
      
      // Adjust for removed item
      if (draggedIndex < insertIndex) {
        insertIndex--;
      }
      
      newSpaces.splice(insertIndex, 0, removed);
      
      console.log('📋 New order:', newSpaces.map(s => s.name));
      onReorder(newSpaces);
      
      // Success haptic feedback
      if (navigator.vibrate) {
        navigator.vibrate([50, 30, 50]);
      }
    }
    
    // Reset state
    setIsTouchDragging(false);
    setDraggedSpace(null);
    setDraggedIndex(null);
    setDragOverIndex(null);
    setDropPosition(null);
    setTouchPosition(null);
  }, [isTouchDragging, draggedIndex, draggedSpace, dragOverIndex, dropPosition, spaces, onReorder, clearLongPressTimer, clearScrollInterval]);

  const handleTouchCancel = useCallback(() => {
    clearLongPressTimer();
    clearScrollInterval();
    setIsTouchDragging(false);
    setDraggedSpace(null);
    setDraggedIndex(null);
    setDragOverIndex(null);
    setDropPosition(null);
    setTouchPosition(null);
  }, [clearLongPressTimer, clearScrollInterval]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearLongPressTimer();
      clearScrollInterval();
    };
  }, [clearLongPressTimer, clearScrollInterval]);

  return {
    draggedSpace,
    draggedIndex,
    dragOverIndex,
    dropPosition,
    isTouchDragging,
    touchPosition,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    handleTouchCancel,
    registerCardElement,
  };
};
