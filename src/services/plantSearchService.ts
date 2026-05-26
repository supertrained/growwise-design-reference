
import { supabase } from '@/integrations/supabase/client';

export interface PlantSearchResult {
  id: string;
  common_name: string;
  scientific_name: string;
  difficulty: "easy" | "moderate" | "hard";
  image_url?: string;
  other_names?: string[];
  perenual_data?: any;
}

export interface PlantSearchResponse {
  results: PlantSearchResult[];
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    has_more: boolean;
  };
}

export const plantSearchService = {
  async searchPlants(query: string, page: number = 1): Promise<PlantSearchResponse> {
    
    try {
      const { data, error } = await supabase.functions.invoke('perenual-proxy', {
        body: { query, page },
      });

      if (error) {
        console.error('❌ Supabase function error:', error);
        throw new Error(error.message || 'Failed to search plants');
      }

      if (data.error) {
        console.error('❌ Plant search API error:', data.error);
        throw new Error(data.error);
      }

      return data;
    } catch (error) {
      console.error('❌ Plant search service error:', error);
      throw error;
    }
  }
};
