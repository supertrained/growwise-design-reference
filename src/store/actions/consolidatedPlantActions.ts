import { EnhancedGardenState } from '../types/gardenStoreTypes';
import { Plant, PlantingSpace } from '@/types';
import { optimizedPlantsService } from '@/services/optimizedPlantsService';
import { favoritesService, WishlistAddResult } from '@/services/favoritesService';
import { wishlistService } from '@/services/wishlistService';
import { useWishlistStore } from '@/store/useWishlistStore';

export const createConsolidatedPlantActions = (
  set: (partial: Partial<EnhancedGardenState> | ((state: EnhancedGardenState) => Partial<EnhancedGardenState>)) => void,
  get: () => EnhancedGardenState
) => ({
  // Plant CRUD operations
  fetchPlants: async (userId: string, force = false) => {
    const { isFresh } = get();
    
    if (!force && isFresh()) {
      console.log('🎯 Using cached plants data');
      return;
    }

    set({ isLoading: true, error: null });
    
    try {
      console.log('🔄 Fetching plants for user:', userId);
      const result = await optimizedPlantsService.fetchPlantsOptimized(userId);
      
      if (result.error) {
        throw result.error;
      }
      
      set({ 
        plants: result.data || [],
        isLoading: false, 
        lastFetchTime: Date.now(),
        error: null,
        retryCount: 0
      });
      
      console.log('✅ Plants fetched:', result.data?.length || 0);
      
    } catch (error) {
      console.error('❌ Error fetching plants:', error);
      const { retryCount } = get();
      set({ 
        error: { 
          name: 'FETCH_ERROR',
          message: error instanceof Error ? error.message : 'Failed to fetch plants', 
          code: 'FETCH_ERROR' 
        },
        isLoading: false,
        retryCount: retryCount + 1
      });
    }
  },

  addPlant: async (userId: string, plantData: Omit<Plant, 'id' | 'user_id' | 'created_at'>) => {
    set({ isLoading: true, error: null });
    
    try {
      console.log('🔄 Adding plant:', plantData.plant_name);
      
      // Use the batch create method since createPlantOptimized doesn't exist
      const result = await optimizedPlantsService.batchCreatePlants(userId, [plantData]);
      
      if (result.error || !result.data || result.data.length === 0) {
        throw result.error || new Error('Failed to create plant');
      }
      
      const newPlant = result.data[0];
      
      set(state => ({
        plants: [newPlant, ...state.plants],
        isLoading: false,
        lastFetchTime: Date.now()
      }));
      
      console.log('✅ Plant added successfully:', newPlant.plant_name);
      return newPlant;
      
    } catch (error) {
      console.error('❌ Failed to add plant:', error);
      set({ 
        error: { 
          name: 'ADD_ERROR',
          message: error instanceof Error ? error.message : 'Failed to add plant', 
          code: 'ADD_ERROR' 
        },
        isLoading: false 
      });
      throw error;
    }
  },

  updatePlant: async (updatedPlant: Plant) => {
    try {
      console.log('🔄 Updating plant:', updatedPlant.plant_name);
      const result = await optimizedPlantsService.updatePlantOptimized(updatedPlant);
      
      if (result.error || !result.data) {
        throw result.error || new Error('Failed to update plant');
      }
      
      set(state => ({
        plants: state.plants.map(plant => 
          plant.id === updatedPlant.id ? result.data! : plant
        ),
        lastFetchTime: Date.now()
      }));
      
      console.log('✅ Plant updated successfully:', result.data.plant_name);
      
    } catch (error) {
      console.error('❌ Failed to update plant:', error);
      set({ 
        error: { 
          name: 'UPDATE_ERROR',
          message: error instanceof Error ? error.message : 'Failed to update plant', 
          code: 'UPDATE_ERROR' 
        } 
      });
      throw error;
    }
  },

  deletePlant: async (plantId: string) => {
    try {
      console.log('🔄 Deleting plant:', plantId);
      const result = await optimizedPlantsService.deletePlantOptimized(plantId);
      
      if (result.error) {
        throw result.error;
      }
      
      set(state => ({
        plants: state.plants.filter(plant => plant.id !== plantId),
        lastFetchTime: Date.now()
      }));
      
      console.log('✅ Plant deleted successfully');
      
    } catch (error) {
      console.error('❌ Failed to delete plant:', error);
      set({ 
        error: { 
          name: 'DELETE_ERROR',
          message: error instanceof Error ? error.message : 'Failed to delete plant', 
          code: 'DELETE_ERROR' 
        } 
      });
      throw error;
    }
  },

  // Enhanced Pin/Unpin operations with better state management
  pinPlant: async (userId: string, plantId: string) => {
    try {
      console.log('🔄 Pinning plant:', plantId);
      
      // Optimistic update - immediately update UI
      set(state => ({
        plants: state.plants.map(plant => 
          plant.id === plantId ? { ...plant, is_pinned: true } : plant
        )
      }));
      
      // Update database
      const result = await optimizedPlantsService.togglePinStatus(plantId, true);
      
      if (result.error) {
        // Revert optimistic update on error
        set(state => ({
          plants: state.plants.map(plant => 
            plant.id === plantId ? { ...plant, is_pinned: false } : plant
          )
        }));
        throw result.error;
      }
      
      console.log('✅ Plant pinned successfully');
      
    } catch (error) {
      console.error('❌ Failed to pin plant:', error);
      throw error;
    }
  },

  unpinPlant: async (userId: string, plantId: string) => {
    try {
      console.log('🔄 Unpinning plant:', plantId);
      
      // Optimistic update - immediately update UI
      set(state => ({
        plants: state.plants.map(plant => 
          plant.id === plantId ? { ...plant, is_pinned: false } : plant
        )
      }));
      
      // Update database
      const result = await optimizedPlantsService.togglePinStatus(plantId, false);
      
      if (result.error) {
        // Revert optimistic update on error
        set(state => ({
          plants: state.plants.map(plant => 
            plant.id === plantId ? { ...plant, is_pinned: true } : plant
          )
        }));
        throw result.error;
      }
      
      console.log('✅ Plant unpinned successfully');
      
    } catch (error) {
      console.error('❌ Failed to unpin plant:', error);
      throw error;
    }
  },

  pinSpace: async (userId: string, spaceId: string) => {
    try {
      console.log('🔄 Pinning space:', spaceId);
      await favoritesService.pinSpace(userId, spaceId);
      
      set(state => ({
        spaces: state.spaces.map(space => 
          space.id === spaceId ? { ...space, is_pinned: true } : space
        ),
        userFavorites: state.userFavorites ? {
          ...state.userFavorites,
          spaces: [...state.userFavorites.spaces, spaceId]
        } : undefined
      }));
      
      console.log('✅ Space pinned successfully');
      
    } catch (error) {
      console.error('❌ Failed to pin space:', error);
      throw error;
    }
  },

  unpinSpace: async (userId: string, spaceId: string) => {
    try {
      console.log('🔄 Unpinning space:', spaceId);
      await favoritesService.unpinSpace(userId, spaceId);
      
      set(state => ({
        spaces: state.spaces.map(space => 
          space.id === spaceId ? { ...space, is_pinned: false } : space
        ),
        userFavorites: state.userFavorites ? {
          ...state.userFavorites,
          spaces: state.userFavorites.spaces.filter(id => id !== spaceId)
        } : undefined
      }));
      
      console.log('✅ Space unpinned successfully');
      
    } catch (error) {
      console.error('❌ Failed to unpin space:', error);
      throw error;
    }
  },

  // Enhanced wishlist actions with duplicate handling and reordering
  addToWishlist: async (userId: string, tbPlantId: number): Promise<WishlistAddResult> => {
    const wishlistStore = useWishlistStore.getState();
    
    // Prevent duplicate operations on the same plant
    if (wishlistStore.isPlantLoading(tbPlantId)) {
      console.log('⏳ Plant operation already in progress:', tbPlantId);
      return { success: false, wasAlreadyInWishlist: false };
    }

    try {
      console.log('🔄 Adding to wishlist:', tbPlantId);
      
      // Set loading state for this specific plant
      wishlistStore.setPlantLoading(tbPlantId, true);
      
      // Check if plant exists in cache for optimistic updates
      const existingPlant = wishlistStore.wishlistPlants.find(p => p.plant_id === tbPlantId);
      const isAlreadyInCache = wishlistStore.wishlistPlantIds.includes(tbPlantId);
      
      if (isAlreadyInCache) {
        // Optimistically move to top in cache
        wishlistStore.moveToTopOfWishlistCache(tbPlantId);
        
        // Update Enhanced Garden Store optimistically
        set(state => ({
          userFavorites: state.userFavorites ? {
            ...state.userFavorites,
            wishlistPlants: [tbPlantId, ...state.userFavorites.wishlistPlants.filter(id => id !== tbPlantId)]
          } : undefined
        }));
      } else if (existingPlant) {
        // Add to cache optimistically
        wishlistStore.addToWishlistCache(existingPlant);
        
        // Update Enhanced Garden Store optimistically
        set(state => ({
          userFavorites: state.userFavorites ? {
            ...state.userFavorites,
            wishlistPlants: [tbPlantId, ...state.userFavorites.wishlistPlants]
          } : undefined
        }));
      }

      // Add to database (handles duplicates gracefully)
      const result = await favoritesService.addToWishlist(userId, tbPlantId);
      
      if (!result.success) {
        throw new Error('Failed to add to wishlist');
      }
      
      console.log('✅ Added to wishlist successfully');
      return result;
      
    } catch (error) {
      console.error('❌ Failed to add to wishlist:', error);
      
      // Revert optimistic updates on error
      const isCurrentlyInCache = useWishlistStore.getState().wishlistPlantIds.includes(tbPlantId);
      if (isCurrentlyInCache) {
        useWishlistStore.getState().removeFromWishlistCache(tbPlantId);
      }
      
      set(state => ({
        userFavorites: state.userFavorites ? {
          ...state.userFavorites,
          wishlistPlants: state.userFavorites.wishlistPlants.filter(id => id !== tbPlantId)
        } : undefined
      }));
      
      throw error;
    } finally {
      // Clear loading state
      useWishlistStore.getState().setPlantLoading(tbPlantId, false);
    }
  },

  removeFromWishlist: async (userId: string, tbPlantId: number) => {
    const wishlistStore = useWishlistStore.getState();
    
    // Prevent duplicate operations
    if (wishlistStore.isPlantLoading(tbPlantId)) {
      console.log('⏳ Plant operation already in progress:', tbPlantId);
      return;
    }

    try {
      console.log('🔄 Removing from wishlist:', tbPlantId);
      
      // Set loading state
      wishlistStore.setPlantLoading(tbPlantId, true);
      
      // Optimistic update in Enhanced Garden Store
      set(state => ({
        userFavorites: state.userFavorites ? {
          ...state.userFavorites,
          wishlistPlants: state.userFavorites.wishlistPlants.filter(id => id !== tbPlantId)
        } : undefined
      }));

      // Remove from cache immediately
      wishlistStore.removeFromWishlistCache(tbPlantId);
      
      // Remove from database
      await favoritesService.removeFromWishlist(userId, tbPlantId);
      
      console.log('✅ Removed from wishlist successfully');
      
    } catch (error) {
      console.error('❌ Failed to remove from wishlist:', error);
      
      // Revert optimistic updates
      set(state => ({
        userFavorites: state.userFavorites ? {
          ...state.userFavorites,
          wishlistPlants: [...state.userFavorites.wishlistPlants, tbPlantId]
        } : undefined
      }));
      
      // Refresh cache to restore data
      if (get().userFavorites) {
        wishlistStore.fetchWishlistPlants(userId, true);
      }
      
      throw error;
    } finally {
      // Clear loading state
      wishlistStore.setPlantLoading(tbPlantId, false);
    }
  },

  isPlantInWishlist: async (userId: string, tbPlantId: number): Promise<boolean> => {
    try {
      const userFavorites = get().userFavorites;
      if (userFavorites) {
        return userFavorites.wishlistPlants.includes(tbPlantId);
      }
      
      // If no cached data, fetch fresh
      const freshFavorites = await get().getUserFavorites(userId);
      return freshFavorites?.wishlistPlants.includes(tbPlantId) || false;
      
    } catch (error) {
      console.error('❌ Error checking wishlist status:', error);
      return false;
    }
  },

  fetchWishlistPlantsData: async (userId: string) => {
    try {
      console.log('🔄 Fetching wishlist plants data for:', userId);
      const wishlistPlantsData = await wishlistService.getUserWishlistPlants(userId);
      
      set(state => ({
        userFavorites: state.userFavorites ? {
          ...state.userFavorites,
          wishlistPlantsData
        } : undefined
      }));
      
      console.log('✅ Wishlist plants data fetched:', wishlistPlantsData.length);
      
    } catch (error) {
      console.error('❌ Error fetching wishlist plants data:', error);
      throw error;
    }
  },

  // Enhanced getUserFavorites to sync with wishlist cache
  getUserFavorites: async (userId: string): Promise<EnhancedGardenState['userFavorites']> => {
    try {
      console.log('🔄 Fetching user favorites for:', userId);

      // Don't set loading state - preserve existing data
      const currentFavorites = get().userFavorites;
      
      const [favoritesData, wishlistPlantsData] = await Promise.all([
        favoritesService.getUserFavorites(userId),
        wishlistService.getUserWishlistPlants(userId)
      ]);

      // Extract the data from the favorites array
      const favoriteUserPlants = favoritesData
        .filter(fav => fav.plant_id && fav.pinned)
        .map(fav => fav.plant_id!);
        
      const favoriteSpaces = favoritesData
        .filter(fav => fav.space_id && fav.pinned)
        .map(fav => fav.space_id!);
        
      const wishlistPlants = favoritesData
        .filter(fav => fav.tb_plant_id && fav.wishlist)
        .map(fav => fav.tb_plant_id!);

      const userFavorites = {
        plants: favoriteUserPlants,
        spaces: favoriteSpaces,
        wishlistPlants: wishlistPlants,
        wishlistPlantsData: wishlistPlantsData || [],
        isLoading: false
      };

      set({ userFavorites });

      // Sync with wishlist cache store
      const wishlistStore = useWishlistStore.getState();
      if (wishlistPlantsData.length > 0) {
        wishlistStore.wishlistPlants = wishlistPlantsData;
        wishlistStore.wishlistPlantIds = wishlistPlantsData.map(p => p.plant_id);
        wishlistStore.lastFetchTime = Date.now();
      }

      console.log('✅ User favorites loaded:', userFavorites);
      return userFavorites;
      
    } catch (error) {
      console.error('❌ Error fetching user favorites:', error);
      
      // Keep existing data, just clear loading state
      set(state => ({
        userFavorites: state.userFavorites ? {
          ...state.userFavorites,
          isLoading: false
        } : undefined
      }));
      
      throw error;
    }
  },

  // Retry mechanism
  retryFetch: async (userId: string) => {
    const { retryCount } = get();
    if (retryCount < 3) {
      console.log(`🔄 Retrying fetch (attempt ${retryCount + 1})`);
      await get().fetchPlants(userId, true);
    } else {
      console.log('❌ Max retry attempts reached');
      set({ 
        error: { 
          name: 'MAX_RETRIES',
          message: 'Max retry attempts reached. Please refresh the page.', 
          code: 'MAX_RETRIES' 
        } 
      });
    }
  },

  // Error handling
  setError: (error: EnhancedGardenState['error']) => set({ error }),
  clearError: () => set({ error: null })
});
