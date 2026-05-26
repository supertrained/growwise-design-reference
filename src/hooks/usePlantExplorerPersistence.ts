import { useEffect, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { TBPlant } from './usePlantLibrary';
import { usePlantExplorerState } from './usePlantExplorerState';
import { useAuth } from '@/context/AuthContext';

interface PlantExplorerCache {
  featuredPlant: TBPlant | null;
  topFacts: string[];
  timestamp: number;
  userId: string | null;
  queryCache?: any; // Store React Query cache data
}

const CACHE_KEY = 'plant-explorer-instant-cache';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export const usePlantExplorerPersistence = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const {
    featuredPlant,
    topFacts,
    setFeaturedPlant,
    setTopFacts,
    markPlantAsSelected
  } = usePlantExplorerState();

  // Save current state to cache
  const saveToCache = useCallback(() => {
    if (!featuredPlant) return;

    const cacheData: PlantExplorerCache = {
      featuredPlant,
      topFacts,
      timestamp: Date.now(),
      userId: user?.id || null,
      queryCache: {
        featuredPlant: queryClient.getQueryData(['featuredPlant']),
        popularPlants: queryClient.getQueryData(['popularPlants'])
      }
    };

    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.warn('Failed to save plant explorer cache:', error);
    }
  }, [featuredPlant, topFacts, user?.id, queryClient]);

  // Load state from cache instantly
  const loadFromCache = useCallback((): PlantExplorerCache | null => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (!cached) return null;

      const cacheData: PlantExplorerCache = JSON.parse(cached);
      const now = Date.now();
      
      // Check if cache is still valid
      if (now - cacheData.timestamp > CACHE_DURATION) {
        localStorage.removeItem(CACHE_KEY);
        return null;
      }

      // Check if user matches (for multi-user support)
      if (cacheData.userId !== (user?.id || null)) {
        return null;
      }

      return cacheData;
    } catch (error) {
      console.warn('Failed to load plant explorer cache:', error);
      return null;
    }
  }, [user?.id]);

  // Restore state immediately on component mount
  const restoreFromCache = useCallback(() => {
    const cached = loadFromCache();
    if (!cached) return false;

    // Restore state instantly
    setFeaturedPlant(cached.featuredPlant);
    setTopFacts(cached.topFacts);
    markPlantAsSelected(cached.userId);

    // Restore React Query cache if available
    if (cached.queryCache) {
      if (cached.queryCache.featuredPlant) {
        queryClient.setQueryData(['featuredPlant'], cached.queryCache.featuredPlant);
      }
      if (cached.queryCache.popularPlants) {
        queryClient.setQueryData(['popularPlants'], cached.queryCache.popularPlants);
      }
    }

    return true;
  }, [loadFromCache, setFeaturedPlant, setTopFacts, markPlantAsSelected, queryClient]);

  // Clear cache when user logs out or cache becomes invalid
  const clearCache = useCallback(() => {
    try {
      localStorage.removeItem(CACHE_KEY);
    } catch (error) {
      console.warn('Failed to clear plant explorer cache:', error);
    }
  }, []);

  // Auto-save when featured plant or facts change
  useEffect(() => {
    if (featuredPlant && topFacts.length > 0) {
      saveToCache();
    }
  }, [featuredPlant, topFacts, saveToCache]);

  // Auto-restore on initial load
  useEffect(() => {
    if (!featuredPlant) {
      restoreFromCache();
    }
  }, [featuredPlant, restoreFromCache]);

  // Clear cache when user changes
  useEffect(() => {
    const cached = loadFromCache();
    if (cached && cached.userId !== (user?.id || null)) {
      clearCache();
    }
  }, [user?.id, loadFromCache, clearCache]);

  return {
    saveToCache,
    loadFromCache,
    restoreFromCache,
    clearCache,
    hasCachedData: () => {
      const cached = loadFromCache();
      return !!cached?.featuredPlant;
    }
  };
};