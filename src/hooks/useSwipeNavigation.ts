
import { useEffect, useRef, useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

interface SwipeNavigationOptions {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  minSwipeDistance?: number;
  maxVerticalDistance?: number;
}

export const useSwipeNavigation = ({
  onSwipeLeft,
  onSwipeRight,
  minSwipeDistance = 50,
  maxVerticalDistance = 100
}: SwipeNavigationOptions) => {
  const isMobile = useIsMobile();
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const [isSwipeActive, setIsSwipeActive] = useState(false);

  const handleTouchStart = (e: TouchEvent) => {
    if (!isMobile) return;
    
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    setIsSwipeActive(true);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isMobile || !isSwipeActive || touchStartX.current === null) return;
    
    // Prevent default scrolling behavior during swipe
    const touch = e.touches[0];
    const deltaX = Math.abs(touch.clientX - touchStartX.current);
    const deltaY = Math.abs(touch.clientY - (touchStartY.current || 0));
    
    // If horizontal movement is greater than vertical, prevent scrolling
    if (deltaX > deltaY && deltaX > 20) {
      e.preventDefault();
    }
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (!isMobile || !isSwipeActive || touchStartX.current === null || touchStartY.current === null) {
      setIsSwipeActive(false);
      return;
    }

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = Math.abs(touch.clientY - touchStartY.current);
    
    // Reset values
    touchStartX.current = null;
    touchStartY.current = null;
    setIsSwipeActive(false);

    // Check if swipe meets criteria
    if (Math.abs(deltaX) < minSwipeDistance || deltaY > maxVerticalDistance) {
      return;
    }

    // Determine swipe direction and call appropriate callback
    if (deltaX > 0 && onSwipeRight) {
      console.log('Swipe right detected');
      onSwipeRight();
    } else if (deltaX < 0 && onSwipeLeft) {
      console.log('Swipe left detected');
      onSwipeLeft();
    }
  };

  useEffect(() => {
    if (!isMobile) return;

    // Add event listeners with passive: false to allow preventDefault
    document.addEventListener('touchstart', handleTouchStart, { passive: false });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: false });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isMobile, onSwipeLeft, onSwipeRight, isSwipeActive]);

  return {
    isSwipeActive,
    isMobile
  };
};
