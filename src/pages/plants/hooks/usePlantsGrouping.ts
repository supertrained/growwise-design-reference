import { useMemo } from 'react';
import { Plant, PlantingSpace } from '@/types';
import { groupPlantsByType } from '@/types/plantGrouping';
import { format } from 'date-fns';

export type GroupByOption = 'none' | 'space' | 'maturity_stage' | 'planting_date';

interface PlantsByGroup {
  [groupKey: string]: Plant[];
}

interface GroupInfo {
  key: string;
  label: string;
  plants: Plant[];
}

export const usePlantsGrouping = (
  plants: Plant[],
  spaces: PlantingSpace[],
  groupBy: GroupByOption
) => {
  const groupedData = useMemo(() => {
    if (groupBy === 'none') {
      return { groups: [], isGrouped: false };
    }

    const getSpaceName = (spaceId: string) => {
      const space = spaces.find(s => s.id === spaceId);
      return space?.name || 'Unknown Space';
    };

    const getGroupKey = (plant: Plant): string => {
      switch (groupBy) {
        case 'space':
          return plant.space_id;
        case 'maturity_stage':
          return plant.maturity_stage || 'Unknown';
        case 'planting_date':
          return format(new Date(plant.planting_date), 'yyyy-MM');
        default:
          return 'Unknown';
      }
    };

    const getGroupLabel = (groupKey: string, plant: Plant): string => {
      switch (groupBy) {
        case 'space':
          return getSpaceName(groupKey);
        case 'maturity_stage':
          return groupKey === 'Unknown' ? 'No Maturity Stage' : groupKey;
        case 'planting_date':
          return format(new Date(plant.planting_date), 'MMMM yyyy');
        default:
          return groupKey;
      }
    };

    // Group plants
    const plantsByGroup: PlantsByGroup = {};
    plants.forEach(plant => {
      const groupKey = getGroupKey(plant);
      if (!plantsByGroup[groupKey]) {
        plantsByGroup[groupKey] = [];
      }
      plantsByGroup[groupKey].push(plant);
    });

    // Convert to groups array with labels
    const groups: GroupInfo[] = Object.entries(plantsByGroup).map(([groupKey, groupPlants]) => ({
      key: groupKey,
      label: getGroupLabel(groupKey, groupPlants[0]),
      plants: groupPlants
    }));

    // Sort groups by label
    groups.sort((a, b) => a.label.localeCompare(b.label));

    return { groups, isGrouped: true };
  }, [plants, spaces, groupBy]);

  return groupedData;
};