
import { useUIStore } from "@/store/useUIStore";
import { usePlantsData } from "./usePlantsData";
import { usePlantsSpecificFiltering } from "./usePlantsSpecificFiltering";
import { usePlantsSorting } from "./usePlantsSorting";

export const usePlantsLogic = () => {
  // Data fetching and management
  const {
    plants,
    spaces,
    isLoading,
    error,
    isConnected,
    handleRetry
  } = usePlantsData();

  // UI state management
  const {
    plantsView,
    plantsSearchQuery,
    plantsVisibleColumns,
    plantsFilters,
    plantsGroupBy,
    setPlantsView,
    setPlantsSearchQuery,
    togglePlantColumn,
    setPlantsFilters,
    setPlantsGroupBy
  } = useUIStore();

  // Sorting logic
  const {
    plantsSortConfig,
    handleSort,
    handleSortDirection,
    handleClearSort
  } = usePlantsSorting();

  // Filtering and searching
  const { filteredAndSearchedPlants } = usePlantsSpecificFiltering({
    plants,
    spaces,
    searchQuery: plantsSearchQuery,
    filters: plantsFilters,
    sortConfig: plantsSortConfig
  });

  return {
    // Data
    plants,
    spaces,
    filteredAndSearchedPlants,
    isLoading,
    error,
    isConnected,
    
    // UI State
    plantsView,
    plantsSearchQuery,
    plantsVisibleColumns,
    plantsSortConfig,
    plantsFilters,
    plantsGroupBy,
    
    // Actions
    setPlantsView,
    setPlantsSearchQuery,
    togglePlantColumn,
    setPlantsFilters,
    setPlantsGroupBy,
    handleSort,
    handleSortDirection,
    handleClearSort,
    handleRetry
  };
};
