
import { useMemo } from "react";
import { Plant } from "@/types";
import { PlantFilterState } from "@/components/plants/PlantSpecificFilters";

export const useSpacePlantsSearchAndFilter = (
  spacePlants: Plant[],
  searchQuery: string,
  filters: PlantFilterState,
  sortConfig?: { key: string; direction: 'asc' | 'desc' } | null
) => {
  return useMemo(() => {
    let filtered = spacePlants;

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(plant => 
        plant.plant_name.toLowerCase().includes(query) ||
        plant.scientific_name.toLowerCase().includes(query) ||
        (plant.notes && plant.notes.toLowerCase().includes(query))
      );
    }

    // Apply specific filters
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

    // Note: space filter is not relevant for space-specific plants

    // Apply sorting
    if (sortConfig) {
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

    return filtered;
  }, [spacePlants, searchQuery, filters, sortConfig]);
};
