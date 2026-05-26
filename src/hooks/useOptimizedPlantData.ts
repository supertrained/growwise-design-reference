
import { useEffect, useMemo } from 'react';
import { useOptimizedGardenStore } from '@/store/optimizedGardenStore';
import { useAuthState } from '@/hooks/useAuthState';

export const useOptimizedPlantData = () => {
  const { user } = useAuthState();
  const { 
    plants, 
    spaces, 
    isLoading, 
    error, 
    fetchData, 
    clearError 
  } = useOptimizedGardenStore();

  // Fetch data when user is available
  useEffect(() => {
    if (user?.id) {
      fetchData(user.id);
    }
  }, [user?.id, fetchData]);

  // Memoized derived data
  const pinnedPlants = useMemo(() => 
    plants.filter(plant => plant.is_pinned), 
    [plants]
  );

  const plantsBySpace = useMemo(() => {
    const grouped = new Map();
    plants.forEach(plant => {
      const spaceId = plant.space_id;
      if (!grouped.has(spaceId)) {
        grouped.set(spaceId, []);
      }
      grouped.get(spaceId).push(plant);
    });
    return grouped;
  }, [plants]);

  const handleRetry = () => {
    clearError();
    if (user?.id) {
      fetchData(user.id, true);
    }
  };

  return {
    plants,
    spaces,
    pinnedPlants,
    plantsBySpace,
    isLoading,
    error,
    handleRetry
  };
};
