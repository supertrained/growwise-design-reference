import { enhancedPlantSearchService } from "@/services/enhancedPlantSearchService";
import type { TBPlant } from "@/services/hybridPlantService";
import type { PlantFilters } from "@/types/plantFilters";

interface UseAddPlantSearchProps {
  searchQuery: string;
  currentPage: number;
  filters: PlantFilters;
  setCurrentPage: (page: number) => void;
  setSearchResults: (results: TBPlant[] | ((prev: TBPlant[]) => TBPlant[])) => void;
  setHasMoreResults: (hasMore: boolean) => void;
  setLastPage: (lastPage: number) => void;
  setTotal: (total: number) => void;
  setIsLoading: (loading: boolean) => void;
  setSelectedPlant: (plant: any) => void;
  setStep: (step: number) => void;
}

export const useAddPlantSearch = ({
  searchQuery,
  currentPage,
  filters,
  setCurrentPage,
  setSearchResults,
  setHasMoreResults,
  setLastPage,
  setTotal,
  setIsLoading,
  setSelectedPlant,
  setStep,
}: UseAddPlantSearchProps) => {

  const handleSearch = async (directQuery?: string, newFilters?: PlantFilters) => {
    const queryToUse = directQuery || searchQuery;
    const filtersToUse = newFilters !== undefined ? newFilters : filters;
    
    console.log('🔍 [DEBUG] Search initiated with query:', queryToUse, 'filters:', filtersToUse);
    
    // Allow search with filters only (empty text) OR with 3+ characters
    const hasValidQuery = queryToUse.trim().length >= 3;
    const hasActiveFilters = Object.keys(filtersToUse).length > 0;
    
    if (!hasValidQuery && !hasActiveFilters) {
      console.log('⚠️ [DEBUG] Search validation failed: need 3+ characters OR active filters');
      return;
    }

    setIsLoading(true);
    setCurrentPage(1);
    
    try {
      console.log('🔍 [DEBUG] Starting tb_plants search for:', queryToUse, 'with filters:', filtersToUse);
      const response = await enhancedPlantSearchService.searchPlants(queryToUse, 1, filtersToUse);
      
      console.log('✅ [DEBUG] Search response:', {
        resultsCount: response.results.length,
        pagination: response.pagination,
        firstResult: response.results[0]
      });
      
      setSearchResults(response.results);
      setCurrentPage(response.pagination.current_page);
      setLastPage(response.pagination.last_page);
      setTotal(response.pagination.total);
      setHasMoreResults(response.pagination.has_more);
      
      if (response.results.length === 0) {
        console.log('❌ [DEBUG] No results found for query:', queryToUse);
      } else {
        console.log('✅ [DEBUG] Search successful, found', response.results.length, 'plants');
      }
    } catch (error) {
      console.error('❌ [DEBUG] Search error:', error);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadMore = async () => {
    const nextPage = currentPage + 1;
    setIsLoading(true);
    
    try {
      console.log('📄 [DEBUG] Loading more results, page:', nextPage, 'with filters:', filters);
      const response = await enhancedPlantSearchService.searchPlants(searchQuery, nextPage, filters);
      setSearchResults(prev => [...prev, ...response.results]);
      setCurrentPage(nextPage);
      setLastPage(response.pagination.last_page);
      setTotal(response.pagination.total);
      setHasMoreResults(response.pagination.has_more);
    } catch (error) {
      console.error('Load more error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPlant = async (plant: TBPlant) => {
    console.log(`🎯 User selected plant: ${plant.common_name} (plant_id: ${plant.plant_id}) - navigating to Plant Details Review`);
    setSelectedPlant(plant);
    setStep(2); // Navigate to Plant Details Review step
  };

  // Handle direct page navigation (for pagination component)
  const handlePageChange = async (page: number) => {
    console.log('📄 [DEBUG] Page change requested to page:', page);
    setCurrentPage(page);
    setIsLoading(true);
    
    try {
      const response = await enhancedPlantSearchService.searchPlants(searchQuery, page, filters);
      setSearchResults(response.results);
      setLastPage(response.pagination.last_page);
      setTotal(response.pagination.total);
      setHasMoreResults(response.pagination.has_more);
    } catch (error) {
      console.error('❌ [DEBUG] Page change failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    handleSearch,
    handleLoadMore,
    handleSelectPlant,
    handlePageChange,
  };
};
