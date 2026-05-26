import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GardenLocation } from '@/types';

interface GardenLocationState {
  gardenLocation: GardenLocation | null;
  isLocationLoading: boolean;
}

interface GardenLocationActions {
  setGardenLocation: (location: GardenLocation | null) => void;
  setLocationLoading: (loading: boolean) => void;
  clearGardenLocation: () => void;
}

type GardenLocationStore = GardenLocationState & GardenLocationActions;

export const useGardenLocationStore = create<GardenLocationStore>()(
  persist(
    (set) => ({
      // State
      gardenLocation: null,
      isLocationLoading: false,

      // Actions
      setGardenLocation: (location) => 
        set({ gardenLocation: location }),
      
      setLocationLoading: (loading) => 
        set({ isLocationLoading: loading }),
      
      clearGardenLocation: () => 
        set({ gardenLocation: null }),
    }),
    {
      name: 'garden-location-store',
      partialize: (state) => ({ 
        gardenLocation: state.gardenLocation 
      }),
    }
  )
);