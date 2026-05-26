import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PlantFilters } from '@/types/plantFilters';

interface EnhancedPlantExplorerState {
  filteredFeaturedPlant: any | null;
  featuredPlantFacts: string[];
  filters: PlantFilters;
  lastSelectionTime: number;
  lastUserId: string | null;
  
  setFilteredFeaturedPlant: (plant: any | null) => void;
  setFeaturedPlantFacts: (facts: string[]) => void;
  setFilters: (filters: PlantFilters) => void;
  setFiltersWithoutClearing: (filters: PlantFilters) => void;
  // NEW: Atomic update for plant + facts + user to prevent race conditions
  setPlantWithUser: (plant: any | null, facts: string[], userId?: string) => void;
  shouldRefreshPlant: (currentUserId?: string) => boolean;
  forceRefresh: (userId?: string) => void;
  markPlantAsSelected: (userId?: string) => void;
  clearState: () => void;
}

// Export store directly for direct state access (bypasses hooks)
export const useEnhancedPlantExplorerStore = create<EnhancedPlantExplorerState>()(
  persist(
    (set, get) => ({
      filteredFeaturedPlant: null,
      featuredPlantFacts: [],
      filters: {},
      lastSelectionTime: 0,
      lastUserId: null,
      
      setFilteredFeaturedPlant: (plant) => set({ filteredFeaturedPlant: plant }),
      setFeaturedPlantFacts: (facts) => set({ featuredPlantFacts: facts }),
      
      // PHASE 5 FIX: Clear plant when filters change to trigger refresh
      setFilters: (filters) => {
        console.log('🔧 [PHASE 5] setFilters called, clearing plant to trigger refresh');
        set({ 
          filters, 
          filteredFeaturedPlant: null,
          lastSelectionTime: Date.now()
        });
      },
      
      // PHASE 5.2 FIX: Set filters without clearing plant (for cache restoration)
      setFiltersWithoutClearing: (filters) => set({ filters }),
      
      // NEW: Atomic update - sets plant, facts, and user tracking in ONE set() call
      // This prevents race conditions where re-render sees partial state
      setPlantWithUser: (plant, facts, userId) => set({
        filteredFeaturedPlant: plant,
        featuredPlantFacts: facts,
        lastSelectionTime: Date.now(),
        lastUserId: userId || null
      }),
      
      shouldRefreshPlant: (currentUserId?: string) => {
        const { filteredFeaturedPlant, lastUserId } = get();
        
        // Never refresh if we have a plant and user hasn't changed
        if (filteredFeaturedPlant && currentUserId === lastUserId) {
          return false;
        }
        
        // Refresh only if no plant exists or user has changed
        return !filteredFeaturedPlant || (currentUserId !== lastUserId);
      },
      
      forceRefresh: (userId?: string) => set({ 
        filteredFeaturedPlant: null, // Clear plant to force fresh fetch
        lastSelectionTime: Date.now(),
        lastUserId: userId || null
      }),
      
      markPlantAsSelected: (userId?: string) => set({ 
        lastSelectionTime: Date.now(),
        lastUserId: userId || null
      }),
      
      clearState: () => set({
        filteredFeaturedPlant: null,
        featuredPlantFacts: [],
        filters: {},
        lastSelectionTime: 0,
        lastUserId: null
      }),
    }),
    {
      name: 'enhanced-plant-explorer-state',
      partialize: (state) => ({
        filteredFeaturedPlant: state.filteredFeaturedPlant,
        featuredPlantFacts: state.featuredPlantFacts,
        filters: state.filters,
        lastSelectionTime: state.lastSelectionTime,
        lastUserId: state.lastUserId,
      }),
    }
  )
);

// Hook for components to use
export const useEnhancedPlantExplorerState = () => {
  const store = useEnhancedPlantExplorerStore();
  
  return {
    filteredFeaturedPlant: store.filteredFeaturedPlant,
    featuredPlantFacts: store.featuredPlantFacts,
    filters: store.filters,
    setFilteredFeaturedPlant: store.setFilteredFeaturedPlant,
    setFeaturedPlantFacts: store.setFeaturedPlantFacts,
    setFilters: store.setFilters,
    setFiltersWithoutClearing: store.setFiltersWithoutClearing,
    setPlantWithUser: store.setPlantWithUser,
    shouldRefreshPlant: store.shouldRefreshPlant,
    forceRefresh: store.forceRefresh,
    markPlantAsSelected: store.markPlantAsSelected,
    clearState: store.clearState,
  };
};
