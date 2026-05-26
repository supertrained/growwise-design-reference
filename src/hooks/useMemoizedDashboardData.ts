
import { useGarden } from "@/context/GardenContext";
import { useMemo, useCallback } from "react";
import { Plant, PlantingSpace } from "@/types";

export const useMemoizedDashboardData = () => {
  const { 
    spaces, 
    plants, 
    gardenLocation, 
    isLoading 
  } = useGarden();

  // Memoized pinned plants with better performance
  const pinnedPlants = useMemo(() => {
    return plants.filter(plant => plant.is_pinned);
  }, [plants]);

  // Memoized pinned spaces with better performance
  const pinnedSpaces = useMemo(() => {
    return spaces.filter(space => space.is_pinned);
  }, [spaces]);

  // Memoized grouped plants by space with optimized grouping
  const pinnedPlantsBySpace = useMemo(() => {
    const grouped: Record<string, Plant[]> = {};
    
    for (const plant of pinnedPlants) {
      if (!grouped[plant.space_id]) {
        grouped[plant.space_id] = [];
      }
      grouped[plant.space_id].push(plant);
    }
    
    return grouped;
  }, [pinnedPlants]);

  // Memoized all plants by space with optimized grouping
  const allPlantsBySpace = useMemo(() => {
    const grouped: Record<string, Plant[]> = {};
    
    for (const plant of plants) {
      if (!grouped[plant.space_id]) {
        grouped[plant.space_id] = [];
      }
      grouped[plant.space_id].push(plant);
    }
    
    return grouped;
  }, [plants]);

  // Create space lookup map for O(1) access
  const spaceMap = useMemo(() => {
    const map = new Map<string, PlantingSpace>();
    for (const space of spaces) {
      map.set(space.id, space);
    }
    return map;
  }, [spaces]);

  // Memoized helper functions with better performance
  const helpers = useMemo(() => ({
    getSpaceName: (spaceId: string) => {
      const space = spaceMap.get(spaceId);
      return space?.name || 'Unknown Space';
    },
    getPlantCountForSpace: (spaceId: string) => {
      return allPlantsBySpace[spaceId]?.length || 0;
    },
    getPlantsForSpace: (spaceId: string) => {
      return allPlantsBySpace[spaceId] || [];
    }
  }), [spaceMap, allPlantsBySpace]);

  // Memoized stats for performance monitoring
  const stats = useMemo(() => ({
    totalSpaces: spaces.length,
    totalPlants: plants.length,
    pinnedSpacesCount: pinnedSpaces.length,
    pinnedPlantsCount: pinnedPlants.length,
    spacesWithPlants: Object.keys(allPlantsBySpace).length
  }), [spaces.length, plants.length, pinnedSpaces.length, pinnedPlants.length, allPlantsBySpace]);

  return {
    spaces,
    plants,
    gardenLocation,
    isLoading,
    pinnedPlants,
    pinnedSpaces,
    pinnedPlantsBySpace,
    allPlantsBySpace,
    stats,
    ...helpers
  };
};
