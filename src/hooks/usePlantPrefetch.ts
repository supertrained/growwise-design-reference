import { useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useEnhancedPlantExplorerStore } from './useEnhancedPlantExplorerState';
import { enhancedPlantSearchService } from '@/services/enhancedPlantSearchService';

/**
 * Background prefetching hook for Plant Explorer
 * Fetches a random plant during idle time so it's ready when user navigates to Plant Explorer
 */
export const usePlantPrefetch = () => {
  const { user } = useAuth();
  const prefetchedRef = useRef(false);

  useEffect(() => {
    // Only prefetch once per session
    if (prefetchedRef.current) return;
    
    // Only prefetch for authenticated users
    if (!user?.id) return;

    // Check if plant already exists in store
    const currentPlant = useEnhancedPlantExplorerStore.getState().filteredFeaturedPlant;
    if (currentPlant) {
      prefetchedRef.current = true;
      return;
    }

    // Use requestIdleCallback for non-blocking prefetch (with fallback for Safari)
    const scheduleCallback = window.requestIdleCallback || ((cb) => setTimeout(cb, 2000));
    const cancelCallback = window.cancelIdleCallback || clearTimeout;

    const id = scheduleCallback(() => {
      console.log('🔄 [PREFETCH] Starting background plant prefetch...');
      const startTime = performance.now();

      enhancedPlantSearchService.getRandomPlant({}).then(plant => {
        if (plant) {
          // Only set if store is still empty (user hasn't navigated to explorer yet)
          const storeState = useEnhancedPlantExplorerStore.getState();
          if (!storeState.filteredFeaturedPlant) {
            // Generate basic facts
            const facts: string[] = [];
            if (plant.fun_facts && Array.isArray(plant.fun_facts) && plant.fun_facts.length > 0) {
              facts.push(...plant.fun_facts.slice(0, 3));
            }
            
            storeState.setPlantWithUser(plant, facts, user.id);
            const duration = performance.now() - startTime;
            console.log(`✅ [PREFETCH] Prefetched "${plant.common_name}" in ${duration.toFixed(0)}ms`);
          }
        }
        prefetchedRef.current = true;
      }).catch(err => {
        console.warn('⚠️ [PREFETCH] Failed to prefetch plant:', err);
        prefetchedRef.current = true;
      });
    }, { timeout: 5000 });

    return () => cancelCallback(id);
  }, [user?.id]);
};
