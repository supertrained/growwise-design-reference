
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Plant } from '@/types';

interface PlantNavigationContextType {
  navigationSource: 'dashboard' | 'plants' | 'space' | null;
  currentSpaceId: string | null;
  plantList: Plant[];
  setNavigationContext: (source: 'dashboard' | 'plants' | 'space', plants: Plant[], spaceId?: string) => void;
  getCurrentPlantIndex: (plantId: string) => number;
  getNextPlantId: (currentPlantId: string) => string | null;
  getPreviousPlantId: (currentPlantId: string) => string | null;
  getTotalPlantsCount: () => number;
  clearNavigationContext: () => void;
}

const PlantNavigationContext = createContext<PlantNavigationContextType | undefined>(undefined);

export const usePlantNavigation = () => {
  const context = useContext(PlantNavigationContext);
  if (!context) {
    throw new Error('usePlantNavigation must be used within a PlantNavigationProvider');
  }
  return context;
};

interface PlantNavigationProviderProps {
  children: ReactNode;
}

export const PlantNavigationProvider = ({ children }: PlantNavigationProviderProps) => {
  const [navigationSource, setNavigationSource] = useState<'dashboard' | 'plants' | 'space' | null>(null);
  const [currentSpaceId, setCurrentSpaceId] = useState<string | null>(null);
  const [plantList, setPlantList] = useState<Plant[]>([]);

  const setNavigationContext = (source: 'dashboard' | 'plants' | 'space', plants: Plant[], spaceId?: string) => {
    console.log('Setting plant navigation context:', { source, plantsCount: plants.length, spaceId });
    setNavigationSource(source);
    setPlantList(plants);
    setCurrentSpaceId(spaceId || null);
  };

  const getCurrentPlantIndex = (plantId: string): number => {
    return plantList.findIndex(plant => plant.id === plantId);
  };

  const getNextPlantId = (currentPlantId: string): string | null => {
    const currentIndex = getCurrentPlantIndex(currentPlantId);
    if (currentIndex === -1 || currentIndex === plantList.length - 1) {
      return null;
    }
    return plantList[currentIndex + 1].id;
  };

  const getPreviousPlantId = (currentPlantId: string): string | null => {
    const currentIndex = getCurrentPlantIndex(currentPlantId);
    if (currentIndex === -1 || currentIndex === 0) {
      return null;
    }
    return plantList[currentIndex - 1].id;
  };

  const getTotalPlantsCount = (): number => {
    return plantList.length;
  };

  const clearNavigationContext = () => {
    console.log('Clearing plant navigation context');
    setNavigationSource(null);
    setCurrentSpaceId(null);
    setPlantList([]);
  };

  return (
    <PlantNavigationContext.Provider value={{
      navigationSource,
      currentSpaceId,
      plantList,
      setNavigationContext,
      getCurrentPlantIndex,
      getNextPlantId,
      getPreviousPlantId,
      getTotalPlantsCount,
      clearNavigationContext
    }}>
      {children}
    </PlantNavigationContext.Provider>
  );
};
