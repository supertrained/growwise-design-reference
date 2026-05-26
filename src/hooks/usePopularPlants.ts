
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface PopularPlant {
  plant_id: number;
  common_name: string | null;
  scientific_name: string | null;
  default_image: string | null;
  usage_count: number;
}

export const usePopularPlants = (limit: number = 10) => {
  const [popularPlants, setPopularPlants] = useState<PopularPlant[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPopularPlants = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      console.log('🔥 Fetching popular plants (tb_plants-based) with limit:', limit);

      // 1) Count user_plants by plant_id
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

      if (sortedIds.length === 0) {
        setPopularPlants([]);
        return;
      }

      // 2) Fetch tb_plants for those ids
      const { data: plants, error: pErr } = await supabase
        .from('tb_plants')
        .select('plant_id, common_name, scientific_name, default_image')
        .in('plant_id', sortedIds);
      if (pErr) throw pErr;

      const byId = new Map((plants || []).map(p => [p.plant_id, p] as [number, any]));
      const result: PopularPlant[] = sortedIds.map(id => ({
        plant_id: id,
        common_name: byId.get(id)?.common_name ?? null,
        scientific_name: byId.get(id)?.scientific_name ?? null,
        default_image: byId.get(id)?.default_image ?? null,
        usage_count: counts.get(id) || 0,
      }));

      console.log('✅ Successfully fetched popular tb_plants:', result.length);
      setPopularPlants(result);
      
    } catch (err) {
      console.error('💥 Unexpected error fetching popular plants:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch popular plants');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPopularPlants();
  }, [limit]);

  return {
    popularPlants,
    isLoading,
    error,
    refetch: fetchPopularPlants
  };
};
