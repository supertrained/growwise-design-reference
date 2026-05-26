
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Plant } from '@/types';

interface NavigationState {
  // Source page tracking
  sourcePage: string | null;
  
  // Plant navigation context
  navigationSource: 'dashboard' | 'plants' | 'space' | null;
  currentSpaceId: string | null;
  plantList: Plant[];
  
  // New: Space name for better context
  currentSpaceName: string | null;
  
  // Actions
  setSourcePage: (page: string) => void;
  clearSourcePage: () => void;
  setPlantNavigationContext: (
    source: 'dashboard' | 'plants' | 'space', 
    plants: Plant[], 
    spaceId?: string,
    spaceName?: string
  ) => void;
  clearPlantNavigationContext: () => void;
  getCurrentPlantIndex: (plantId: string) => number;
  getNextPlantId: (currentPlantId: string) => string | null;
  getPreviousPlantId: (currentPlantId: string) => string | null;
  getTotalPlantsCount: () => number;
  isSpaceNavigation: () => boolean;
}

export const useNavigationStore = create<NavigationState>()(
  devtools((set, get) => ({
    // Initial state
    sourcePage: null,
    navigationSource: null,
    currentSpaceId: null,
    plantList: [],
    currentSpaceName: null,

    // Actions
    setSourcePage: (page: string) => {
      console.log('Setting source page:', page);
      set({ sourcePage: page });
    },

    clearSourcePage: () => {
      console.log('Clearing source page');
      set({ sourcePage: null });
    },

    setPlantNavigationContext: (
      source: 'dashboard' | 'plants' | 'space', 
      plants: Plant[], 
      spaceId?: string,
      spaceName?: string
    ) => {
      console.log('Setting plant navigation context:', { 
        source, 
        plantsCount: plants.length, 
        spaceId, 
        spaceName 
      });
      set({
        navigationSource: source,
        plantList: plants,
        currentSpaceId: spaceId || null,
        currentSpaceName: spaceName || null
      });
    },

    clearPlantNavigationContext: () => {
      console.log('Clearing plant navigation context');
      set({
        navigationSource: null,
        currentSpaceId: null,
        plantList: [],
        currentSpaceName: null
      });
    },

    getCurrentPlantIndex: (plantId: string): number => {
      const { plantList } = get();
      return plantList.findIndex(plant => plant.id === plantId);
    },

    getNextPlantId: (currentPlantId: string): string | null => {
      const { plantList, getCurrentPlantIndex } = get();
      const currentIndex = getCurrentPlantIndex(currentPlantId);
      if (currentIndex === -1 || currentIndex === plantList.length - 1) {
        return null;
      }
      return plantList[currentIndex + 1].id;
    },

    getPreviousPlantId: (currentPlantId: string): string | null => {
      const { plantList, getCurrentPlantIndex } = get();
      const currentIndex = getCurrentPlantIndex(currentPlantId);
      if (currentIndex === -1 || currentIndex === 0) {
        return null;
      }
      return plantList[currentIndex - 1].id;
    },

    getTotalPlantsCount: (): number => {
      const { plantList } = get();
      return plantList.length;
    },

    isSpaceNavigation: (): boolean => {
      const { navigationSource } = get();
      return navigationSource === 'space';
    },
  }), { name: 'navigation-store' })
);
