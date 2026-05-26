
import { create } from 'zustand';
import { devtools, subscribeWithSelector } from 'zustand/middleware';
import { EnhancedGardenState } from './types/gardenStoreTypes';
import { createConsolidatedPlantActions } from './actions/consolidatedPlantActions';
import { createSpaceActions } from './actions/spaceActions';
import { createCacheActions } from './actions/cacheActions';

export const useEnhancedGardenStore = create<EnhancedGardenState>()(
  devtools(
    subscribeWithSelector((set, get) => ({
      // Initial state
      plants: [],
      spaces: [],
      isLoading: false,
      error: null,
      lastFetchTime: null,
  retryCount: 0,
  userFavorites: undefined,

  // Combine all actions using the consolidated plant actions
      ...createConsolidatedPlantActions(set, get),
      ...createSpaceActions(set, get),
      ...createCacheActions(set, get),

      // Enhanced invalidation that forces refresh
      forceRefresh: () => {
        set({ 
          lastFetchTime: null, 
          error: null,
          retryCount: 0 
        });
      },

      // Cache invalidation
      invalidateCache: () => {
        set({ 
          lastFetchTime: null,
          error: null,
          retryCount: 0
        });
      },

      // Reasonable cache expiry (30 seconds)
      isFresh: (maxAge = 30000) => {
        const { lastFetchTime } = get();
        if (!lastFetchTime) return false;
        return (Date.now() - lastFetchTime) < maxAge;
      },

      // Debug refresh function (simplified)
      debugRefresh: async (userId: string) => {
        const { fetchSpaces, fetchPlants, forceRefresh } = get();
        forceRefresh();
        await Promise.all([
          fetchSpaces(userId, true),
          fetchPlants(userId, true)
        ]);
      },
    })),
    { name: 'enhanced-garden-store' }
  )
);
