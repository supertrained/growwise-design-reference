import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { escapeLike } from '@/utils/security';

export interface TBPlant {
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

const fetchPlantLibraryData = async (): Promise<TBPlant[]> => {
  const { data, error } = await supabase
    .from('tb_plants')
    .select('*')
    .order('common_name', { ascending: true });

  if (error) throw error;
  
  console.log('📚 Fetched tb_plants list:', data);
  return (data || []) as TBPlant[];
};

const searchPlantsQuery = async (query: string): Promise<TBPlant[]> => {
  const safeQuery = escapeLike(query.trim());
  const { data, error } = await supabase
    .from('tb_plants')
    .select('*')
    .or(`common_name.ilike.%${safeQuery}%,scientific_name.ilike.%${safeQuery}%`)
    .order('common_name', { ascending: true });

  if (error) throw error;

  console.log(`🔍 Search results for "${query}" in tb_plants:`, data);
  return (data || []) as TBPlant[];
};

const getPopularPlantsQuery = async (limit: number = 10): Promise<(TBPlant & { usage_count: number })[]> => {
  // Fetch all user_plants and count usages by plant_id, then join with tb_plants
  const { data: userPlants, error: upErr } = await supabase
    .from('user_plants')
    .select('plant_id');
  if (upErr) throw upErr;

  const counts = new Map<number, number>();
  (userPlants || []).forEach(row => {
    const id = row.plant_id as number;
    if (typeof id === 'number') counts.set(id, (counts.get(id) || 0) + 1);
  });

  const sortedIds = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id]) => id);

  if (sortedIds.length === 0) return [];

  const { data: plants, error: pErr } = await supabase
    .from('tb_plants')
    .select('*')
    .in('plant_id', sortedIds);
  if (pErr) throw pErr;

  const byId = new Map((plants || []).map(p => [p.plant_id, p] as [number, any]));
  const result = sortedIds
    .map(id => {
      const plant = byId.get(id) as TBPlant | undefined;
      if (!plant) return null;
      return { ...(plant as TBPlant), usage_count: counts.get(id) || 0 };
    })
    .filter(Boolean) as (TBPlant & { usage_count: number })[];

  console.log('🔥 Popular tb_plants with usage counts:', result);
  return result;
};

export const usePlantLibrary = () => {
  const queryClient = useQueryClient();

  const { 
    data: plantLibrary = [], 
    isLoading, 
    error 
  } = useQuery({
    queryKey: ['plantLibrary'],
    queryFn: fetchPlantLibraryData,
    staleTime: 1000 * 60 * 30,
    gcTime: 1000 * 60 * 60,
  });

  const searchPlants = async (query: string) => {
    try {
      return await searchPlantsQuery(query);
    } catch (err) {
      console.error('Error searching plants:', err);
      return [];
    }
  };

  const getPopularPlants = async (limit: number = 10) => {
    try {
      return await getPopularPlantsQuery(limit);
    } catch (err) {
      console.error('Error fetching popular plants:', err);
      return [];
    }
  };

  const fetchPlantLibrary = async () => {
    await queryClient.invalidateQueries({ queryKey: ['plantLibrary'] });
  };

  return {
    plantLibrary,
    isLoading,
    error: error instanceof Error ? error.message : null,
    fetchPlantLibrary,
    searchPlants,
    getPopularPlants
  };
};