import { useState, useEffect, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { optimizedPlantLibraryService, TBPlantLight, PopularPlant } from '@/services/optimizedPlantLibraryService';
import { usePlantExplorerState } from './usePlantExplorerState';
import { usePlantExplorerPersistence } from './usePlantExplorerPersistence';
import { useAuth } from '@/context/AuthContext';

export const useOptimizedPlantExplorer = () => {
  const { user } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const {
    featuredPlant,
    topFacts,
    setFeaturedPlant,
    setTopFacts,
    shouldRefreshPlant,
    forceRefresh,
    markPlantAsSelected
  } = usePlantExplorerState();

  // Add persistence for instant loading
  const { restoreFromCache, hasCachedData } = usePlantExplorerPersistence();

  // Featured plant query - ONLY fetch if we have no plant at all
  const { 
    data: freshFeaturedPlant, 
    isLoading: isFeaturedLoading,
    refetch: refetchFeatured 
  } = useQuery({
    queryKey: ['featuredPlant'],
    queryFn: optimizedPlantLibraryService.getFeaturedPlant,
    staleTime: Infinity, // Never consider cached data stale
    gcTime: 1000 * 60 * 60 * 24, // Keep in cache for 24 hours
    enabled: !featuredPlant, // Only fetch if we have no plant at all
  });

  // Popular plants query - loads only top 10
  const { 
    data: popularPlants = [], 
    isLoading: isPopularLoading 
  } = useQuery({
    queryKey: ['popularPlants'],
    queryFn: () => optimizedPlantLibraryService.getPopularPlants(10),
    staleTime: 1000 * 60 * 30, // 30 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
  });


  // Helper function to generate plant facts
  const generatePlantFacts = useCallback((plant: TBPlantLight): string[] => {
    const facts: string[] = [];
    
    // Use actual plant facts if available
    if (plant.fun_facts && plant.fun_facts.length > 0) {
      facts.push(...plant.fun_facts.slice(0, 3));
    }
    
    // Add generated facts based on plant properties
    if (plant.lifecycle_category) {
      facts.push(`🌱 This is a ${plant.lifecycle_category} plant with unique growing characteristics.`);
    }
    
    if (plant.light_preferred) {
      facts.push(`☀️ Thrives in ${plant.light_preferred.toLowerCase()} lighting conditions.`);
    }
    
    if (plant.humidity_ideal_range) {
      facts.push(`💧 Prefers ${plant.humidity_ideal_range.toLowerCase()} humidity levels.`);
    }
    
    // Ensure we have at least 3 facts
    while (facts.length < 3) {
      const genericFacts = [
        '🌿 This plant can add natural beauty to any space.',
        '🏡 Perfect for both indoor and outdoor gardening.',
        '💚 A wonderful addition to any plant collection.',
      ];
      const randomFact = genericFacts[Math.floor(Math.random() * genericFacts.length)];
      if (!facts.includes(randomFact)) {
        facts.push(randomFact);
      }
    }
    
    return facts.slice(0, 3);
  }, []);

  // Set featured plant when fresh data arrives - ONLY if we don't have one already
  useEffect(() => {
    if (freshFeaturedPlant && !featuredPlant) {
      setFeaturedPlant(freshFeaturedPlant);
      const facts = generatePlantFacts(freshFeaturedPlant);
      setTopFacts(facts);
      markPlantAsSelected(user?.id);
    }
  }, [freshFeaturedPlant, featuredPlant, setFeaturedPlant, setTopFacts, markPlantAsSelected, user?.id, generatePlantFacts]);

  // Manual refresh function - now uses forceRefresh to clear cache first
  const refreshFeaturedPlant = useCallback(async () => {
    setIsRefreshing(true);
    try {
      // Clear current plant to force fresh fetch
      forceRefresh(user?.id);
      
      const { data: newPlant } = await refetchFeatured();
      if (newPlant) {
        setFeaturedPlant(newPlant);
        const facts = generatePlantFacts(newPlant);
        setTopFacts(facts);
        markPlantAsSelected(user?.id);
      }
    } catch (error) {
      console.error('Failed to refresh featured plant:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, [refetchFeatured, forceRefresh, setFeaturedPlant, setTopFacts, markPlantAsSelected, user?.id, generatePlantFacts]);

  return {
    // Featured plant data
    featuredPlant,
    topFacts,
    isFeaturedLoading: isFeaturedLoading && !featuredPlant && !hasCachedData(),
    isRefreshing,
    refreshFeaturedPlant,

    // Popular plants data
    popularPlants,
    isPopularLoading,

    // Loading states - show as loaded if we have cached data
    isLoading: (isFeaturedLoading && !featuredPlant && !hasCachedData()) || isPopularLoading,
    
    // Cache utilities
    hasCachedData,
    restoreFromCache,
  };
};