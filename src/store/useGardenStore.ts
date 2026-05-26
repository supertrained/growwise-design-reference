
import { create } from 'zustand';
import { devtools, subscribeWithSelector } from 'zustand/middleware';
import { Plant, PlantingSpace } from '@/types';
import { plantsService } from '@/services/plantsService';
import { spacesService } from '@/services/spacesService';

interface GardenState {
  // State
  plants: Plant[];
  spaces: PlantingSpace[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  fetchPlants: (userId: string) => Promise<void>;
  fetchSpaces: (userId: string) => Promise<void>;
  addPlant: (userId: string, plant: Omit<Plant, 'id' | 'user_id' | 'created_at'>) => Promise<void>;
  updatePlant: (plant: Plant) => Promise<void>;
  deletePlant: (plantId: string) => Promise<void>;
  addSpace: (userId: string, space: Omit<PlantingSpace, 'id' | 'user_id' | 'created_at'>) => Promise<void>;
  updateSpace: (space: PlantingSpace) => Promise<void>;
  deleteSpace: (spaceId: string) => Promise<void>;
  pinPlant: (plantId: string) => Promise<void>;
  unpinPlant: (plantId: string) => Promise<void>;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useGardenStore = create<GardenState>()(
  devtools(
    subscribeWithSelector((set, get) => ({
      // Initial state
      plants: [],
      spaces: [],
      isLoading: false,
      error: null,

      // Actions
      fetchPlants: async (userId: string) => {
        set({ isLoading: true, error: null });
        try {
          const plants = await plantsService.fetchPlants(userId);
          set({ plants, isLoading: false });
        } catch (error) {
          console.error('Error fetching plants:', error);
          set({ error: 'Failed to fetch plants', isLoading: false });
        }
      },

      fetchSpaces: async (userId: string) => {
        set({ isLoading: true, error: null });
        try {
          const spaces = await spacesService.fetchSpaces(userId);
          set({ spaces, isLoading: false });
        } catch (error) {
          console.error('Error fetching spaces:', error);
          set({ error: 'Failed to fetch spaces', isLoading: false });
        }
      },

      addPlant: async (userId: string, plantData: Omit<Plant, 'id' | 'user_id' | 'created_at'>) => {
        set({ isLoading: true, error: null });
        try {
          const newPlant = await plantsService.addPlant(userId, plantData);
          set(state => ({ 
            plants: [newPlant, ...state.plants], 
            isLoading: false 
          }));
        } catch (error) {
          console.error('Error adding plant:', error);
          set({ error: 'Failed to add plant', isLoading: false });
        }
      },

      updatePlant: async (updatedPlant: Plant) => {
        set({ isLoading: true, error: null });
        try {
          await plantsService.updatePlant(updatedPlant);
          set(state => ({
            plants: state.plants.map(plant => 
              plant.id === updatedPlant.id ? updatedPlant : plant
            ),
            isLoading: false
          }));
        } catch (error) {
          console.error('Error updating plant:', error);
          set({ error: 'Failed to update plant', isLoading: false });
        }
      },

      deletePlant: async (plantId: string) => {
        set({ isLoading: true, error: null });
        try {
          await plantsService.deletePlant(plantId);
          set(state => ({
            plants: state.plants.filter(plant => plant.id !== plantId),
            isLoading: false
          }));
        } catch (error) {
          console.error('Error deleting plant:', error);
          set({ error: 'Failed to delete plant', isLoading: false });
        }
      },

      addSpace: async (userId: string, spaceData: Omit<PlantingSpace, 'id' | 'user_id' | 'created_at'>) => {
        set({ isLoading: true, error: null });
        try {
          const newSpace = await spacesService.addSpace(userId, spaceData);
          set(state => ({ 
            spaces: [newSpace, ...state.spaces], 
            isLoading: false 
          }));
        } catch (error) {
          console.error('Error adding space:', error);
          set({ error: 'Failed to add space', isLoading: false });
        }
      },

      updateSpace: async (updatedSpace: PlantingSpace) => {
        set({ isLoading: true, error: null });
        try {
          await spacesService.updateSpace(updatedSpace);
          set(state => ({
            spaces: state.spaces.map(space => 
              space.id === updatedSpace.id ? updatedSpace : space
            ),
            isLoading: false
          }));
        } catch (error) {
          console.error('Error updating space:', error);
          set({ error: 'Failed to update space', isLoading: false });
        }
      },

      deleteSpace: async (spaceId: string) => {
        set({ isLoading: true, error: null });
        try {
          await spacesService.deleteSpace(spaceId);
          set(state => ({
            spaces: state.spaces.filter(space => space.id !== spaceId),
            isLoading: false
          }));
        } catch (error) {
          console.error('Error deleting space:', error);
          set({ error: 'Failed to delete space', isLoading: false });
        }
      },

      pinPlant: async (plantId: string) => {
        set({ isLoading: true, error: null });
        try {
          await plantsService.pinPlant(plantId);
          set(state => ({
            plants: state.plants.map(plant => 
              plant.id === plantId ? { ...plant, is_pinned: true } : plant
            ),
            isLoading: false
          }));
        } catch (error) {
          console.error('Error pinning plant:', error);
          set({ error: 'Failed to pin plant', isLoading: false });
        }
      },

      unpinPlant: async (plantId: string) => {
        set({ isLoading: true, error: null });
        try {
          await plantsService.unpinPlant(plantId);
          set(state => ({
            plants: state.plants.map(plant => 
              plant.id === plantId ? { ...plant, is_pinned: false } : plant
            ),
            isLoading: false
          }));
        } catch (error) {
          console.error('Error unpinning plant:', error);
          set({ error: 'Failed to unpin plant', isLoading: false });
        }
      },

      setError: (error: string | null) => set({ error }),
      clearError: () => set({ error: null }),
    })),
    { name: 'garden-store' }
  )
);
