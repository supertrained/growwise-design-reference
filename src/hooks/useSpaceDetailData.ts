
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { PlantingSpace } from "@/types";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";

export const useSpaceDetailData = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { spaces, plants, fetchSpaces, fetchPlants, isLoading, invalidateCache } = useEnhancedGardenStore();
  const [loadingTimeout, setLoadingTimeout] = useState(false);

  // Set up a timeout for loading states
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingTimeout(true);
    }, 10000); // 10 second timeout

    return () => clearTimeout(timer);
  }, []);

  // Natural refresh data when component mounts and when space ID changes
  useEffect(() => {
    if (user?.id && id) {
      // Invalidate cache to ensure fresh data
      invalidateCache();
      
      // Fetch fresh data silently
      fetchSpaces(user.id, true);
      fetchPlants(user.id, true);
    }
  }, [user?.id, id, fetchSpaces, fetchPlants, invalidateCache]);

  const space = spaces.find(s => s.id === id);
  const spacePlants = plants.filter(p => p.space_id === id);

  return {
    id,
    space,
    spacePlants,
    spaces,
    isLoading,
    loadingTimeout
  };
};
