
import { hybridPlantService } from './hybridPlantService';
import type { TBPlantSearchResponse } from './hybridPlantService';
import type { PlantFilters } from '@/types/plantFilters';

export const enhancedPlantSearchService = {
  async searchPlants(query: string, page: number = 1, filters: PlantFilters = {}): Promise<TBPlantSearchResponse> {
    console.log('🔧 [DEBUG] enhancedPlantSearchService.searchPlants called with:', { query, page, filters });
    
    try {
      const result = await hybridPlantService.searchPlants(query, page, filters);
      console.log('🔧 [DEBUG] hybridPlantService returned:', {
        resultsCount: result.results.length,
        pagination: result.pagination,
        firstResult: result.results[0]
      });
      return result;
    } catch (error) {
      console.error('🔧 [DEBUG] enhancedPlantSearchService error:', error);
      throw error;
    }
  },

  async getRandomPlant(filters: PlantFilters = {}) {
    console.log('🔧 [DEBUG] enhancedPlantSearchService.getRandomPlant called with filters:', filters);
    
    try {
      const result = await hybridPlantService.getRandomPlantWithFilters(filters);
      console.log('🔧 [DEBUG] hybridPlantService.getRandomPlantWithFilters returned:', result?.common_name);
      return result;
    } catch (error) {
      console.error('🔧 [DEBUG] enhancedPlantSearchService.getRandomPlant error:', error);
      throw error;
    }
  },

  async getSuggestedFilters(currentFilters: PlantFilters) {
    console.log('🔧 [DEBUG] enhancedPlantSearchService.getSuggestedFilters called with:', currentFilters);
    
    try {
      const suggestions = await hybridPlantService.getSuggestedFilters(currentFilters);
      console.log('🔧 [DEBUG] getSuggestedFilters returned:', suggestions.length, 'suggestions');
      return suggestions;
    } catch (error) {
      console.error('🔧 [DEBUG] enhancedPlantSearchService.getSuggestedFilters error:', error);
      throw error;
    }
  },
};
