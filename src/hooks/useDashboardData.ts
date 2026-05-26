
import { useGarden } from "@/context/GardenContext";
import { useMemo } from "react";
import { Plant, PlantingSpace } from "@/types";

export const useDashboardData = () => {
  const { 
    spaces, 
    plants, 
    gardenLocation, 
    isLoading 
  } = useGarden();

  console.log("useDashboardData - Garden location:", gardenLocation);
  console.log("useDashboardData - Spaces:", spaces?.length || 0);
  console.log("useDashboardData - Plants:", plants?.length || 0);

  // Memoized pinned plants with strict filtering
  const pinnedPlants = useMemo(() => {
    const pinned = plants.filter(plant => plant.is_pinned === true);
    console.log("useDashboardData - Pinned plants:", pinned.length);
    return pinned;
  }, [plants]);

  // Memoized pinned spaces
  const pinnedSpaces = useMemo(() => {
    return spaces.filter(space => space.is_pinned === true);
  }, [spaces]);

  // Memoized grouped plants by space for better performance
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

  // Memoized helper functions for better performance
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

  return {
    spaces,
    plants,
    gardenLocation,
    isLoading,
    pinnedPlants,
    pinnedSpaces,
    allPlantsBySpace,
    ...helpers
  };
};
