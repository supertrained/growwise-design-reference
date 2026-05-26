import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

type GardenView = 'plants' | 'spaces';
type TransitionDirection = 'left' | 'right' | null;

interface GardenToggleContextType {
  activeView: GardenView;
  setActiveView: (view: GardenView, direction?: TransitionDirection) => void;
  isVisible: boolean;
  transitionDirection: TransitionDirection;
  clearTransition: () => void;
}

const GardenToggleContext = createContext<GardenToggleContextType | null>(null);

export const useGardenToggle = () => {
  const context = useContext(GardenToggleContext);
  if (!context) {
    throw new Error('useGardenToggle must be used within a GardenToggleProvider');
  }
  return context;
};

export const GardenToggleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [activeView, setActiveViewState] = useState<GardenView>('plants');
  const [transitionDirection, setTransitionDirection] = useState<TransitionDirection>(null);

  // Load saved view from localStorage
  useEffect(() => {
    const savedView = localStorage.getItem('garden-active-view');
    if (savedView === 'plants' || savedView === 'spaces') {
      setActiveViewState(savedView);
    }
  }, []);

  // Simple route-based visibility
  const isVisible = location.pathname === '/garden' || 
                   location.pathname === '/plants' || 
                   location.pathname === '/spaces';

  const setActiveView = (view: GardenView, direction?: TransitionDirection) => {
    // Prevent double-trigger: skip if already on this view and no explicit direction
    if (view === activeView && !direction) {
      return;
    }
    
    // Determine direction if not provided
    const computedDirection = direction ?? (view === 'spaces' ? 'left' : 'right');
    setTransitionDirection(computedDirection);
    setActiveViewState(view);
    localStorage.setItem('garden-active-view', view);
  };

  const clearTransition = () => {
    setTransitionDirection(null);
  };

  return (
    <GardenToggleContext.Provider value={{
      activeView,
      setActiveView,
      isVisible,
      transitionDirection,
      clearTransition
    }}>
      {children}
    </GardenToggleContext.Provider>
  );
};