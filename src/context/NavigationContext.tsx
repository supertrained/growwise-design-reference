
import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { TBPlant } from '@/services/hybridPlantService';

interface PendingPlantContext {
  plant: TBPlant;
  returnPath: string;
}

interface NavigationContextType {
  setSourcePage: (page: string) => void;
  getSourcePage: () => string | null;
  clearSourcePage: () => void;
  setPreSelectedSpace: (spaceId: string, spaceName: string) => void;
  getPreSelectedSpace: () => { spaceId: string; spaceName: string } | null;
  clearPreSelectedSpace: () => void;
  // New: Pending plant context for "add space during add plant" flow
  setPendingPlant: (plant: TBPlant, returnPath?: string) => void;
  getPendingPlant: () => PendingPlantContext | null;
  clearPendingPlant: () => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};

interface NavigationProviderProps {
  children: ReactNode;
}

export const NavigationProvider = ({ children }: NavigationProviderProps) => {
  const [sourcePage, setSourcePageState] = useState<string | null>(null);
  const [preSelectedSpace, setPreSelectedSpaceState] = useState<{ spaceId: string; spaceName: string } | null>(null);
  const [pendingPlant, setPendingPlantState] = useState<PendingPlantContext | null>(null);

  const setSourcePage = (page: string) => {
    console.log('Setting source page:', page);
    setSourcePageState(page);
  };

  const getSourcePage = () => {
    console.log('Getting source page:', sourcePage);
    return sourcePage;
  };

  const clearSourcePage = () => {
    console.log('Clearing source page');
    setSourcePageState(null);
  };

  const setPreSelectedSpace = (spaceId: string, spaceName: string) => {
    console.log('Setting pre-selected space:', { spaceId, spaceName });
    setPreSelectedSpaceState({ spaceId, spaceName });
  };

  const getPreSelectedSpace = () => {
    console.log('Getting pre-selected space:', preSelectedSpace);
    return preSelectedSpace;
  };

  const clearPreSelectedSpace = () => {
    console.log('Clearing pre-selected space');
    setPreSelectedSpaceState(null);
  };

  const setPendingPlant = (plant: TBPlant, returnPath: string = '/plants/add') => {
    console.log('Setting pending plant for add-space detour:', plant.common_name);
    setPendingPlantState({ plant, returnPath });
  };

  const getPendingPlant = () => {
    return pendingPlant;
  };

  const clearPendingPlant = () => {
    console.log('Clearing pending plant');
    setPendingPlantState(null);
  };

  return (
    <NavigationContext.Provider value={{ 
      setSourcePage, 
      getSourcePage, 
      clearSourcePage,
      setPreSelectedSpace,
      getPreSelectedSpace,
      clearPreSelectedSpace,
      setPendingPlant,
      getPendingPlant,
      clearPendingPlant
    }}>
      {children}
    </NavigationContext.Provider>
  );
};
