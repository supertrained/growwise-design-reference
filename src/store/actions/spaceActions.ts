
import { PlantingSpace } from '@/types';
import { spacesService } from '@/services/spacesService';
import { enhancedPlantsService } from '@/services/enhancedPlantsService';
import { favoritesService } from '@/services/favoritesService';
import { enhancedDataService } from '@/services/enhancedDataService';
import { APIError } from '@/lib/api-client';

export const createSpaceActions = (set: any, get: any) => ({
  fetchSpaces: async (userId: string, force = false) => {
    const { isFresh, retryCount } = get();
    
    if (!force && isFresh()) {
      console.log('Using cached spaces data');
      return;
    }

    set({ isLoading: true, error: null });
    try {
      console.log('Fetching spaces from API with force:', force);
      // Use enhanced data service to get spaces with user-specific pin status
      const spaces = await enhancedDataService.fetchSpacesWithPinStatus(userId);
      console.log('Successfully fetched', spaces.length, 'spaces');
      set({ 
        spaces, 
        isLoading: false, 
        lastFetchTime: Date.now(), 
        retryCount: 0 
      });
    } catch (error) {
      console.error('Error fetching spaces:', error);
      const apiError = error instanceof APIError ? error : new APIError('Failed to fetch spaces');
      
      // Implement retry logic for network errors
      if (retryCount < 3 && apiError.message.includes('network')) {
        console.log(`Retrying spaces fetch (attempt ${retryCount + 1}/3)...`);
        set({ retryCount: retryCount + 1 });
        setTimeout(() => {
          get().fetchSpaces(userId, true);
        }, 1000 * Math.pow(2, retryCount)); // Exponential backoff
      } else {
        set({ error: apiError, isLoading: false });
      }
    }
  },

  addSpace: async (userId: string, spaceData: Omit<PlantingSpace, 'id' | 'user_id' | 'created_at'>) => {
    set({ isLoading: true, error: null });
    try {
      console.log('Adding new space:', spaceData.name);
      const newSpace = await spacesService.addSpace(userId, spaceData);
      console.log('Successfully added space:', newSpace.id);
      
      set((state: any) => ({ 
        spaces: [newSpace, ...state.spaces], 
        isLoading: false,
        lastFetchTime: Date.now() // Update timestamp to keep cache fresh
      }));
      
      return newSpace;
    } catch (error) {
      console.error('Error adding space:', error);
      const apiError = error instanceof APIError ? error : new APIError('Failed to add space');
      set({ error: apiError, isLoading: false });
      throw error;
    }
  },

  updateSpace: async (updatedSpace: PlantingSpace) => {
    set({ isLoading: true, error: null });
    try {
      console.log('Updating space:', updatedSpace.id);
      await spacesService.updateSpace(updatedSpace);
      
      set((state: any) => ({
        spaces: state.spaces.map((space: PlantingSpace) => 
          space.id === updatedSpace.id ? updatedSpace : space
        ),
        isLoading: false,
        lastFetchTime: Date.now()
      }));
    } catch (error) {
      console.error('Error updating space:', error);
      const apiError = error instanceof APIError ? error : new APIError('Failed to update space');
      set({ error: apiError, isLoading: false });
      throw error;
    }
  },

  deleteSpace: async (spaceId: string) => {
    console.log('🗑️ Deleting space from enhanced store:', spaceId);
    set({ isLoading: true, error: null });
    try {
      // First, get all plants in this space and delete them
      const { plants } = get();
      const plantsInSpace = plants.filter((plant: any) => plant.space_id === spaceId);
      
      console.log('🗑️ Deleting', plantsInSpace.length, 'plants in space');
      
      // Delete all plants in the space first
      for (const plant of plantsInSpace) {
        await enhancedPlantsService.deletePlant(plant.id);
      }
      
      // Then delete the space
      await spacesService.deleteSpace(spaceId);
      console.log('✅ Space and plants deleted from database successfully');
      
      // Update local state immediately with fresh timestamp
      set((state: any) => {
        const newSpaces = state.spaces.filter((space: PlantingSpace) => space.id !== spaceId);
        const newPlants = state.plants.filter((plant: any) => plant.space_id !== spaceId);
        console.log('📝 Updated local state after space deletion. Spaces:', newSpaces.length, 'Plants:', newPlants.length);
        return {
          spaces: newSpaces,
          plants: newPlants,
          isLoading: false,
          lastFetchTime: Date.now()
        };
      });

      // Force invalidate cache to ensure fresh data on next fetch
      get().invalidateCache();
      console.log('🔄 Cache invalidated after space deletion');
      
    } catch (error) {
      console.error('❌ Error deleting space:', error);
      const apiError = error instanceof APIError ? error : new APIError('Failed to delete space');
      set({ error: apiError, isLoading: false });
      throw error;
    }
  },

  updateSpaceOrder: async (userId: string, orderedSpaces: PlantingSpace[]) => {
    const orderedSpaceIds = orderedSpaces.map(space => space.id);
    console.log('Store updating space order:', orderedSpaceIds);
    
    // Optimistic update with fresh timestamp
    set((state: any) => ({ 
      spaces: orderedSpaces,
      lastFetchTime: Date.now()
    }));
    
    try {
      await spacesService.updateSpaceOrder(userId, orderedSpaceIds);
      console.log('Space order saved successfully');
    } catch (error) {
      console.error('Error updating space order:', error);
      // Rollback on error - fetch fresh data
      await get().fetchSpaces(userId, true);
      const apiError = error instanceof APIError ? error : new APIError('Failed to update space order');
      set({ error: apiError });
    }
  },

  pinSpace: async (userId: string, spaceId: string) => {
    console.log('Store pinning space:', spaceId);
    
    try {
      await favoritesService.pinSpace(userId, spaceId);
      
      // Update local state to show space as pinned
      set((state: any) => ({
        spaces: state.spaces.map((space: PlantingSpace) =>
          space.id === spaceId ? { ...space, is_pinned: true } : space
        ),
        userFavorites: {
          ...state.userFavorites,
          spaces: [...(state.userFavorites?.spaces || []), spaceId]
        },
        lastFetchTime: Date.now()
      }));
      
      console.log('Space pinned successfully');
    } catch (error) {
      console.error('Error pinning space:', error);
      const apiError = error instanceof APIError ? error : new APIError('Failed to pin space');
      set({ error: apiError });
      throw apiError;
    }
  },

  unpinSpace: async (userId: string, spaceId: string) => {
    console.log('Store unpinning space:', spaceId);
    
    try {
      await favoritesService.unpinSpace(userId, spaceId);
      
      // Update local state to show space as unpinned
      set((state: any) => ({
        spaces: state.spaces.map((space: PlantingSpace) =>
          space.id === spaceId ? { ...space, is_pinned: false } : space
        ),
        userFavorites: {
          ...state.userFavorites,
          spaces: (state.userFavorites?.spaces || []).filter((id: string) => id !== spaceId)
        },
        lastFetchTime: Date.now()
      }));
      
      console.log('Space unpinned successfully');
    } catch (error) {
      console.error('Error unpinning space:', error);
      const apiError = error instanceof APIError ? error : new APIError('Failed to unpin space');
      set({ error: apiError });
      throw apiError;
    }
  },
});
