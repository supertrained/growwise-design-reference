import { supabase } from '@/integrations/supabase/client';
import { escapeLike } from '@/utils/security';

export interface TBPlantLight {
  plant_id: number;
  common_name: string | null;
  scientific_name: string | null;
  default_image: string | null;
  other_names: string[] | null;
  lifecycle_category: string | null;
  light_preferred: string | null;
  light_tolerable: string | null;
  humidity_ideal_range: string | null;
  fun_facts: string[] | null;
}

export interface TBPlantFull {
  plant_id: number;
  common_name: string | null;
  scientific_name: string | null;
  default_image: string | null;
  other_names: string[] | null;
  plant_category: string | null;
  lifecycle_category: string | null;
  light_preferred: string | null;
  light_tolerable: string | null;
  humidity_ideal_range: string | null;
  fun_facts: string[] | null;
  // Add other fields as needed
}

export interface PopularPlant {
  plant_id: number;
  common_name: string | null;
  scientific_name: string | null;
  default_image: string | null;
  other_names: string[] | null;
  lifecycle_category: string | null;
  light_preferred: string | null;
  light_tolerable: string | null;
  humidity_ideal_range: string | null;
  fun_facts: string[] | null;
  usage_count: number;
}

export interface SearchResponse {
  results: TBPlantLight[];
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    has_more: boolean;
  };
}

export const optimizedPlantLibraryService = {
  async getFeaturedPlant(): Promise<TBPlantLight | null> {
    
    try {
      // Step 1: Count total plants to get the range
      const { count, error: countError } = await supabase
        .from('tb_plants')
        .select('*', { count: 'exact', head: true })
        .not('common_name', 'is', null);

      if (countError) throw countError;
      if (!count || count === 0) return null;

      // Step 2: Generate a random number within the range
      const randomNumber = Math.floor(Math.random() * count) + 1;

      // Step 3: Get all plant IDs to select the random one
      const { data: allPlantIds, error: idsError } = await supabase
        .from('tb_plants')
        .select('plant_id')
        .not('common_name', 'is', null)
        .order('plant_id', { ascending: true });

      if (idsError) throw idsError;
      if (!allPlantIds || allPlantIds.length === 0) return null;

      // Step 4: Select the plant at the random index
      const randomIndex = Math.floor(Math.random() * allPlantIds.length);
      const selectedPlantId = allPlantIds[randomIndex].plant_id;

      // Step 5: Fetch the complete plant information using the random ID
      const { data, error } = await supabase
        .from('tb_plants')
        .select(`
          plant_id,
          common_name,
          scientific_name,
          default_image,
          other_names,
          lifecycle_category,
          light_preferred,
          light_tolerable,
          humidity_ideal_range,
          fun_facts
        `)
        .eq('plant_id', selectedPlantId)
        .single();

      if (error) throw error;

      return data as TBPlantLight;
    } catch (error) {
      return null;
    }
  },

  async getPopularPlants(limit: number = 10): Promise<PopularPlant[]> {
    
    try {
      // Get popular plants by usage count
      const { data: userPlants, error: upErr } = await supabase
        .from('user_plants')
        .select('plant_id');
      
      if (upErr) throw upErr;

      // Count usage
      const counts = new Map<number, number>();
      (userPlants || []).forEach(row => {
        const id = row.plant_id as number;
        if (typeof id === 'number') {
          counts.set(id, (counts.get(id) || 0) + 1);
        }
      });

      // Get top plant IDs
      const sortedIds = Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([id]) => id);

      if (sortedIds.length === 0) {
        // Fallback to random plants if no user plants exist
        const { data: fallbackPlants, error: fbErr } = await supabase
          .from('tb_plants')
        .select(`
          plant_id,
          common_name,
          scientific_name,
          default_image,
          other_names,
          lifecycle_category,
          light_preferred,
          light_tolerable,
          humidity_ideal_range,
          fun_facts
        `)
          .not('common_name', 'is', null)
          .limit(limit);
        
        if (fbErr) throw fbErr;
        
        return (fallbackPlants || []).map(plant => ({
          ...plant,
          usage_count: 0
        })) as PopularPlant[];
      }

      // Get plant details for popular IDs
      const { data: plants, error: pErr } = await supabase
        .from('tb_plants')
        .select(`
          plant_id,
          common_name,
          scientific_name,
          default_image,
          other_names,
          lifecycle_category,
          light_preferred,
          light_tolerable,
          humidity_ideal_range,
          fun_facts
        `)
        .in('plant_id', sortedIds);
      
      if (pErr) throw pErr;

      // Combine with usage counts
      const byId = new Map((plants || []).map(p => [p.plant_id, p]));
      const result = sortedIds
        .map(id => {
          const plant = byId.get(id);
          if (!plant) return null;
          return {
            ...(plant as TBPlantLight),
            usage_count: counts.get(id) || 0
          };
        })
        .filter(Boolean) as PopularPlant[];

      return result;
    } catch (error) {
      return [];
    }
  },

  async searchPlants(query: string, page: number = 1, limit: number = 20): Promise<SearchResponse> {
    
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    try {
      let queryBuilder = supabase
        .from('tb_plants')
        .select(`
          plant_id,
          common_name,
          scientific_name,
          default_image,
          other_names,
          lifecycle_category,
          light_preferred,
          light_tolerable,
          humidity_ideal_range,
          fun_facts
        `, { count: 'exact' });

      // Add text search only if query is provided and not empty
      if (query && query.trim()) {
        const safeQuery = escapeLike(query.trim());
        queryBuilder = queryBuilder.or(`common_name.ilike.%${safeQuery}%,scientific_name.ilike.%${safeQuery}%`);
      }

      const { data, error, count } = await queryBuilder
        .not('common_name', 'is', null)
        .order('common_name', { ascending: true })
        .range(from, to);

      if (error) throw error;

      const results = (data || []) as TBPlantLight[];
      const total = count || 0;
      const lastPage = Math.max(1, Math.ceil(total / limit));

      return {
        results,
        pagination: {
          current_page: page,
          last_page: lastPage,
          per_page: limit,
          total,
          has_more: page < lastPage,
        },
      };
    } catch (error) {
      return {
        results: [],
        pagination: {
          current_page: page,
          last_page: 1,
          per_page: limit,
          total: 0,
          has_more: false,
        },
      };
    }
  },

  async getPlantDetails(plantId: number): Promise<TBPlantFull | null> {
    
    try {
      const { data, error } = await supabase
        .from('tb_plants')
        .select('*')
        .eq('plant_id', plantId)
        .single();

      if (error) throw error;

      return data as TBPlantFull;
    } catch (error) {
      return null;
    }
  }
};