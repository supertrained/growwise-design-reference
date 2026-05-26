
import { useMemo, useCallback } from "react";
import { Plant, PlantingSpace } from "@/types";
import { PlantFilterState } from "@/components/plants/PlantSpecificFilters";

interface UsePlantsSpecificFilteringProps {
  plants: Plant[];
  spaces: PlantingSpace[];
  searchQuery: string;
  filters: PlantFilterState;
  sortConfig?: { key: string; direction: 'asc' | 'desc' } | null;
}

export const usePlantsSpecificFiltering = ({
  plants,
  spaces,
  searchQuery,
  filters,
  sortConfig
}: UsePlantsSpecificFilteringProps) => {
  const getSpaceName = useCallback((spaceId: string) => {
    const space = spaces.find(s => s.id === spaceId);
    return space?.name || 'Unknown Space';
  }, [spaces]);

  const filteredAndSearchedPlants = useMemo(() => {
    console.log('🔄 Filtering and sorting plants:', {
      plantsCount: plants.length,
      searchQuery,
      filtersCount: Object.keys(filters).length,
      sortConfig
    });

    let filtered = plants;

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(plant => 
        plant.plant_name.toLowerCase().includes(query) ||
        plant.scientific_name.toLowerCase().includes(query) ||
        plant.plant_data?.common_name?.toLowerCase().includes(query)
      );
    }

    // Apply specific filters
    if (filters.space) {
      filtered = filtered.filter(plant => plant.space_id === filters.space);
    }

    if (filters.maturity_stage) {
      filtered = filtered.filter(plant => plant.maturity_stage === filters.maturity_stage);
    }

    if (filters.watering_needs) {
      filtered = filtered.filter(plant => 
        plant.plant_data?.watering === filters.watering_needs
      );
    }

    if (filters.sunlight_requirements) {
      filtered = filtered.filter(plant => 
        plant.plant_data?.sunlight && 
        Array.isArray(plant.plant_data.sunlight) &&
        plant.plant_data.sunlight.includes(filters.sunlight_requirements)
      );
    }

    // Apply sorting
    if (sortConfig) {
      console.log('🔄 Applying sort:', sortConfig);
      filtered = filtered.sort((a, b) => {
        let aValue: any;
        let bValue: any;

        switch (sortConfig.key) {
          case 'plant_name':
            aValue = a.plant_name.toLowerCase();
            bValue = b.plant_name.toLowerCase();
            break;
          case 'scientific_name':
            aValue = a.scientific_name?.toLowerCase() || '';
            bValue = b.scientific_name?.toLowerCase() || '';
            break;
          case 'created_at':
            aValue = new Date(a.created_at);
            bValue = new Date(b.created_at);
            break;
          case 'space_name':
            aValue = getSpaceName(a.space_id).toLowerCase();
            bValue = getSpaceName(b.space_id).toLowerCase();
            break;
          case 'maturity_stage':
            aValue = a.maturity_stage || '';
            bValue = b.maturity_stage || '';
            break;
          case 'watering':
            aValue = a.plant_data?.watering || '';
            bValue = b.plant_data?.watering || '';
            break;
          case 'sunlight':
            aValue = a.plant_data?.sunlight?.[0] || '';
            bValue = b.plant_data?.sunlight?.[0] || '';
            break;
          default:
            return 0;
        }

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    console.log('🔄 Final filtered plants count:', filtered.length);
    console.log('🔄 Final plant order:', filtered.map(p => ({ name: p.plant_name, id: p.id })));
    return filtered;
  }, [plants, spaces, searchQuery, filters, sortConfig, getSpaceName]);

  return { filteredAndSearchedPlants };
};
