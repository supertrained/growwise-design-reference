import { useEffect, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';
import { PlantFilters } from '@/types/plantFilters';

interface EnhancedPlantExplorerCache {
  filteredFeaturedPlant: any | null;
  featuredPlantFacts: string[];
  filters: PlantFilters;
  timestamp: number;
  userId: string | null;
  queryCache?: any;
}

const CACHE_KEY = 'enhanced-plant-explorer-instant-cache';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export const useEnhancedPlantExplorerPersistence = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Save current state to cache
  const saveToCache = useCallback((
    filteredFeaturedPlant: any,
    featuredPlantFacts: string[],
    filters: PlantFilters
  ) => {
    if (!filteredFeaturedPlant) return;

    const cacheData: EnhancedPlantExplorerCache = {
      filteredFeaturedPlant,
      featuredPlantFacts,
      filters,
      timestamp: Date.now(),
      userId: user?.id || null,
      queryCache: {
        popularPlants: queryClient.getQueryData(['popularPlants'])
      }
    };

    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.warn('Failed to save enhanced plant explorer cache:', error);
    }
  }, [user?.id, queryClient]);

  // Load state from cache instantly
  const loadFromCache = useCallback((): EnhancedPlantExplorerCache | null => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (!cached) return null;

      const cacheData: EnhancedPlantExplorerCache = JSON.parse(cached);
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
      console.warn('Failed to load enhanced plant explorer cache:', error);
      return null;
    }
  }, [user?.id]);

  // Restore state immediately on component mount
  const restoreFromCache = useCallback(() => {
    const cached = loadFromCache();
    if (!cached) return null;

    // Restore React Query cache if available
    if (cached.queryCache?.popularPlants) {
      queryClient.setQueryData(['popularPlants'], cached.queryCache.popularPlants);
    }

    return {
      filteredFeaturedPlant: cached.filteredFeaturedPlant,
      featuredPlantFacts: cached.featuredPlantFacts,
      filters: cached.filters
    };
  }, [loadFromCache, queryClient]);

  // Clear cache when user logs out or cache becomes invalid
  const clearCache = useCallback(() => {
    try {
      localStorage.removeItem(CACHE_KEY);
    } catch (error) {
      console.warn('Failed to clear enhanced plant explorer cache:', error);
    }
  }, []);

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
      return !!cached?.filteredFeaturedPlant;
    }
  };
};