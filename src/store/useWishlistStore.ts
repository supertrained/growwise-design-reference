
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { wishlistService } from '@/services/wishlistService';
import { TBPlant } from '@/hooks/usePlantLibrary';

interface WishlistState {
  // Cached data
  wishlistPlants: TBPlant[];
  wishlistPlantIds: number[];
  lastFetchTime: number | null;
  isLoading: boolean;
  error: string | null;
  
  // Loading state per plant to prevent race conditions
  plantLoadingStates: Map<number, boolean>;
  
  // Cache control
  isFresh: (maxAge?: number) => boolean;
  
  // Actions
  fetchWishlistPlants: (userId: string, force?: boolean) => Promise<void>;
  addToWishlistCache: (plant: TBPlant) => void;
  moveToTopOfWishlistCache: (plantId: number) => void;
  removeFromWishlistCache: (plantId: number) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  invalidateCache: () => void;
  setPlantLoading: (plantId: number, loading: boolean) => void;
  isPlantLoading: (plantId: number) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        wishlistPlants: [],
        wishlistPlantIds: [],
        lastFetchTime: null,
        isLoading: false,
        error: null,
        plantLoadingStates: new Map(),

        // Cache control - 5 minutes freshness like user stats
        isFresh: (maxAge = 300000) => {
          const { lastFetchTime } = get();
          if (!lastFetchTime) return false;
          return (Date.now() - lastFetchTime) < maxAge;
        },

        // Fetch wishlist plants with background refresh
        fetchWishlistPlants: async (userId: string, force = false) => {
          if (!userId) {
            set({ error: 'User ID is required to fetch wishlist' });
            return;
          }

          const { isFresh } = get();
          
          // If data is fresh and not forced, return cached data
          if (!force && isFresh()) {
            return;
          }

          // Only show loading for true first-time loads (no cache)
          const hasCache = get().wishlistPlants.length > 0;
          if (!hasCache) {
            set({ isLoading: true, error: null });
          }

          try {
            const freshPlants = await wishlistService.getUserWishlistPlants(userId);
            
            set({
              wishlistPlants: freshPlants,
              wishlistPlantIds: freshPlants.map(p => p.plant_id),
              lastFetchTime: Date.now(),
              isLoading: false,
              error: null
            });
            
            
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to fetch wishlist';
            
            // Handle specific authentication errors
            if (errorMessage.includes('Unauthorized') || errorMessage.includes('auth')) {
              set({
                error: 'Authentication required. Please sign in to view your wishlist.',
                isLoading: false
              });
            } else {
              set({
                error: errorMessage,
                isLoading: hasCache ? false : false // Always stop loading on error
              });
            }
          }
        },

        // Optimistic updates for instant UI feedback
        addToWishlistCache: (plant: TBPlant) => {
          set(state => {
            if (state.wishlistPlantIds.includes(plant.plant_id)) {
              return state; // Already in wishlist
            }
            
            return {
              wishlistPlants: [plant, ...state.wishlistPlants],
              wishlistPlantIds: [plant.plant_id, ...state.wishlistPlantIds],
              lastFetchTime: Date.now()
            };
          });
          
        },

        moveToTopOfWishlistCache: (plantId: number) => {
          set(state => {
            const existingPlant = state.wishlistPlants.find(p => p.plant_id === plantId);
            if (!existingPlant) {
              return state; // Plant not in cache
            }

            // Remove from current position and add to front
            const otherPlants = state.wishlistPlants.filter(p => p.plant_id !== plantId);
            const otherIds = state.wishlistPlantIds.filter(id => id !== plantId);

            return {
              wishlistPlants: [existingPlant, ...otherPlants],
              wishlistPlantIds: [plantId, ...otherIds],
              lastFetchTime: Date.now()
            };
          });
          
        },

        removeFromWishlistCache: (plantId: number) => {
          set(state => ({
            wishlistPlants: state.wishlistPlants.filter(p => p.plant_id !== plantId),
            wishlistPlantIds: state.wishlistPlantIds.filter(id => id !== plantId),
            lastFetchTime: Date.now()
          }));
          
        },

        // Loading state management per plant
        setPlantLoading: (plantId: number, loading: boolean) => {
          set(state => {
            const newLoadingStates = new Map(state.plantLoadingStates);
            if (loading) {
              newLoadingStates.set(plantId, true);
            } else {
              newLoadingStates.delete(plantId);
            }
            return { plantLoadingStates: newLoadingStates };
          });
        },

        isPlantLoading: (plantId: number) => {
          return get().plantLoadingStates.has(plantId);
        },

        setError: (error: string | null) => set({ error }),
        clearError: () => set({ error: null }),
        invalidateCache: () => set({ lastFetchTime: null })
      }),
      {
        name: 'wishlist-store',
        partialize: (state) => ({
          wishlistPlants: state.wishlistPlants.slice(0, 12), // Cache first 12 for instant display
          wishlistPlantIds: state.wishlistPlantIds,
          lastFetchTime: state.lastFetchTime
        })
      }
    ),
    { name: 'wishlist-store' }
  )
);
