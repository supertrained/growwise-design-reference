
import { useState, useEffect } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TBPlant } from './usePlantLibrary';

type PlantRow = TBPlant;

interface PlantExplorerState {
  featuredPlant: PlantRow | null;
  lastSelectionTime: number;
  lastUserId: string | null; // Track which user this state belongs to
  topFacts: string[];
  setFeaturedPlant: (plant: PlantRow | null) => void;
  setTopFacts: (facts: string[]) => void;
  shouldRefreshPlant: (currentUserId?: string) => boolean;
  forceRefresh: (userId?: string) => void; // New method for explicit refresh
  markPlantAsSelected: (userId?: string) => void;
  clearState: () => void;
}

// Store with persistence
const usePlantExplorerStore = create<PlantExplorerState>()(
  persist(
    (set, get) => ({
      featuredPlant: null,
      lastSelectionTime: 0,
      lastUserId: null,
      topFacts: [],
      
      setFeaturedPlant: (plant) => set({ featuredPlant: plant }),
      setTopFacts: (facts) => set({ topFacts: facts }),
      
      shouldRefreshPlant: (currentUserId?: string) => {
        const { lastSelectionTime, lastUserId, featuredPlant } = get();
        
        // Never refresh if we have a featured plant and user hasn't changed
        // Only refresh on explicit user action or user change
        if (featuredPlant && currentUserId === lastUserId) {
          return false;
        }
        
        // Refresh only if no plant exists or user has changed
        return !featuredPlant || (currentUserId !== lastUserId);
      },
      
      forceRefresh: (userId?: string) => set({ 
        featuredPlant: null, // Clear plant to force fresh fetch
        lastSelectionTime: Date.now(),
        lastUserId: userId || null
      }),
      
      markPlantAsSelected: (userId?: string) => set({ 
        lastSelectionTime: Date.now(),
        lastUserId: userId || null
      }),
      
      clearState: () => set({
        featuredPlant: null,
        lastSelectionTime: 0,
        lastUserId: null,
        topFacts: []
      }),
    }),
    {
      name: 'plant-explorer-state',
        partialize: (state) => ({
          featuredPlant: state.featuredPlant,
          lastSelectionTime: state.lastSelectionTime,
          lastUserId: state.lastUserId,
          topFacts: state.topFacts,
        }),
    }
  )
);

// Hook for components to use
export const usePlantExplorerState = () => {
  const store = usePlantExplorerStore();
  
  return {
    featuredPlant: store.featuredPlant,
    topFacts: store.topFacts,
    setFeaturedPlant: store.setFeaturedPlant,
    setTopFacts: store.setTopFacts,
    shouldRefreshPlant: store.shouldRefreshPlant,
    forceRefresh: store.forceRefresh,
    markPlantAsSelected: store.markPlantAsSelected,
    clearState: store.clearState,
  };
};
