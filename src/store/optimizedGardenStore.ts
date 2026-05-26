
import { create } from 'zustand';
import { devtools, subscribeWithSelector } from 'zustand/middleware';
import { Plant, PlantingSpace } from '@/types';
import { optimizedPlantsService } from '@/services/optimizedPlantsService';
import { spacesService } from '@/services/spacesService';

interface OptimizedGardenState {
  // State
  plants: Plant[];
  spaces: PlantingSpace[];
  isLoading: boolean;
  error: string | null;
  lastFetchTime: number | null;
  
  // Cache control
  isFresh: (maxAge?: number) => boolean;
  
  // Optimized actions
  fetchData: (userId: string, force?: boolean) => Promise<void>;
  addPlants: (userId: string, plants: Array<Omit<Plant, 'id' | 'user_id' | 'created_at'>>) => Promise<Plant[]>;
  updatePlant: (plant: Plant) => Promise<void>;
  deletePlant: (plantId: string) => Promise<void>;
  togglePlantPin: (plantId: string) => Promise<void>;
  
  // Utility actions
  clearError: () => void;
  invalidateCache: () => void;
}

export const useOptimizedGardenStore = create<OptimizedGardenState>()(
  devtools(
    subscribeWithSelector((set, get) => ({
      // Initial state
      plants: [],
      spaces: [],
      isLoading: false,
      error: null,
      lastFetchTime: null,

      isFresh: (maxAge = 30000) => {
        const { lastFetchTime } = get();
        return lastFetchTime ? (Date.now() - lastFetchTime) < maxAge : false;
      },

      fetchData: async (userId: string, force = false) => {
        const { isFresh } = get();
        
        if (!force && isFresh()) {
          return;
        }

        set({ isLoading: true, error: null });
        
        try {
          console.log('🔄 Fetching garden data for user:', userId);
          
          // Fetch plants and spaces concurrently using proper services
          const [plantsResult, spacesData] = await Promise.all([
            optimizedPlantsService.fetchPlantsOptimized(userId),
            spacesService.fetchSpaces(userId)
          ]);
          
          if (plantsResult.error) {
            throw plantsResult.error;
          }
          
          console.log('✅ Fetched spaces:', spacesData.length);
          console.log('✅ Fetched plants:', plantsResult.data?.length || 0);
          
          set({ 
            plants: plantsResult.data || [],
            spaces: spacesData || [],
            isLoading: false, 
            lastFetchTime: Date.now(),
            error: null
          });
          
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to fetch data',
            isLoading: false 
          });
        }
      },

      addPlants: async (userId: string, plantsData: Array<Omit<Plant, 'id' | 'user_id' | 'created_at'>>) => {
        set({ isLoading: true, error: null });
        
        try {
          const result = await optimizedPlantsService.batchCreatePlants(userId, plantsData);
          
          if (result.error || !result.data) {
            throw result.error || new Error('Failed to create plants');
          }
          
          set((state) => ({
            plants: [...result.data!, ...state.plants],
            isLoading: false,
            lastFetchTime: Date.now()
          }));
          
          return result.data;
          
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to add plants',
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
          
          console.log('✅ Plant updated successfully:', result.data.plant_name);
          
          set((state) => ({
            plants: state.plants.map(plant => 
              plant.id === updatedPlant.id ? result.data! : plant
            ),
            lastFetchTime: Date.now()
          }));
          
        } catch (error) {
          console.error('❌ Failed to update plant:', error);
          set({ error: error instanceof Error ? error.message : 'Failed to update plant' });
          throw error;
        }
      },

      deletePlant: async (plantId: string) => {
        try {
          const result = await optimizedPlantsService.deletePlantOptimized(plantId);
          
          if (result.error) {
            throw result.error;
          }
          
          set((state) => ({
            plants: state.plants.filter(plant => plant.id !== plantId)
          }));
          
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Failed to delete plant' });
          throw error;
        }
      },

      togglePlantPin: async (plantId: string) => {
        const plant = get().plants.find(p => p.id === plantId);
        if (!plant) return;
        
        try {
          const newPinStatus = !plant.is_pinned;
          const result = await optimizedPlantsService.togglePinStatus(plantId, newPinStatus);
          
          if (result.error) {
            throw result.error;
          }
          
          set((state) => ({
            plants: state.plants.map(p => 
              p.id === plantId ? { ...p, is_pinned: newPinStatus } : p
            )
          }));
          
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Failed to toggle pin status' });
          throw error;
        }
      },

      clearError: () => set({ error: null }),
      
      invalidateCache: () => set({ lastFetchTime: null })
    })),
    { name: 'optimized-garden-store' }
  )
);
