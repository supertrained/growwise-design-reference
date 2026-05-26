
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useRealtimeSubscription } from "@/hooks/useRealtimeSubscription";

export const usePlantsData = () => {
  const { user } = useAuth();
  const { plants, spaces, isLoading, error, fetchPlants, fetchSpaces } = useEnhancedGardenStore();
  const { setSourcePage, setPlantNavigationContext } = useNavigationStore();

  console.log('usePlantsData - Auth state:', { user: !!user, userId: user?.id, isLoading });

  // Real-time subscription
  const { isConnected } = useRealtimeSubscription({ 
    userId: user?.id || '', 
    enabled: !!user?.id 
  });

  useEffect(() => {
    if (user?.id) {
      fetchPlants(user.id);
      fetchSpaces(user.id);
    }
  }, [user?.id, fetchPlants, fetchSpaces]);

  useEffect(() => {
    setSourcePage('/plants');
    setPlantNavigationContext('plants', plants);
  }, [setSourcePage, setPlantNavigationContext, plants]);

  const handleRetry = () => {
    if (user?.id) {
      fetchPlants(user.id, true); // Force refresh
      fetchSpaces(user.id, true);
    }
  };

  return {
    plants,
    spaces,
    isLoading,
    error,
    isConnected,
    handleRetry
  };
};
