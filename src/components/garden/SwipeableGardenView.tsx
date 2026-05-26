import React, { useEffect } from 'react';
import { useGardenToggle } from '@/context/GardenToggleContext';
import { useSwipeNavigation } from '@/hooks/useSwipeNavigation';
import Plants from '@/pages/plants/Plants';
import Spaces from '@/pages/spaces/Spaces';

const SwipeableGardenView = () => {
  const { activeView, setActiveView, transitionDirection, clearTransition } = useGardenToggle();

  // Handle swipe gestures
  useSwipeNavigation({
    onSwipeLeft: () => {
      if (activeView === 'plants') {
        setActiveView('spaces', 'left');
      }
    },
    onSwipeRight: () => {
      if (activeView === 'spaces') {
        setActiveView('plants', 'right');
      }
    },
    minSwipeDistance: 50,
    maxVerticalDistance: 100
  });

  // Get animation class based on transition direction
  const getAnimationClass = () => {
    if (!transitionDirection) return '';
    
    // When transitioning left (to spaces), content slides in from the right
    // When transitioning right (to plants), content slides in from the left
    if (transitionDirection === 'left') {
      return 'animate-slide-in-from-right';
    } else {
      return 'animate-slide-in-from-left';
    }
  };

  return (
    <div className="overflow-hidden flex-1 flex flex-col">
      <div 
        key={activeView}
        className={`flex-1 flex flex-col will-change-transform ${getAnimationClass()}`}
        onAnimationEnd={clearTransition}
      >
        {activeView === 'plants' ? <Plants /> : <Spaces />}
      </div>
    </div>
  );
};

export default SwipeableGardenView;
