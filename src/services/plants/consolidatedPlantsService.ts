import { supabase } from '@/integrations/supabase/client';
import { Plant } from '@/types';

interface PlantServiceResponse<T> {
  data: T | null;
  error: Error | null;
}

export const consolidatedPlantsService = {
  async fetchPlants(userId: string): Promise<PlantServiceResponse<Plant[]>> {
    try {
      const { data: ups, error: upError } = await supabase
        .from('user_plants')
        .select('id,user_id,space_id,created_at,is_pinned,notes,plant_id')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (upError) return { data: null, error: upError };

      const userPlants = ups || [];
      const speciesIds = Array.from(new Set(userPlants.map(u => u.plant_id)));
      let speciesMap = new Map<number, { plant_id: number; common_name: string | null; scientific_name: string | null; default_image: string | null }>();
      if (speciesIds.length > 0) {
        const { data: species, error: speciesError } = await supabase
          .from('tb_plants')
          .select('plant_id,common_name,scientific_name,default_image')
          .in('plant_id', speciesIds);
        if (speciesError) return { data: null, error: speciesError };
        (species || []).forEach(s => speciesMap.set(s.plant_id, s));
      }

      const formattedPlants: Plant[] = userPlants.map(up => {
        const sp = speciesMap.get(up.plant_id);
        return {
          id: up.id,
          user_id: up.user_id,
          space_id: up.space_id,
          plant_name: sp?.common_name || 'Unknown Plant',
          scientific_name: sp?.scientific_name || '',
          api_plant_id: sp ? String(sp.plant_id) : undefined,
          planting_date: up.created_at,
          is_pinned: !!up.is_pinned,
          created_at: up.created_at,
          notes: (up as any).notes || undefined,
        } as Plant;
      });

      return { data: formattedPlants, error: null };
    } catch (error) {
      return {
        data: null,
        error: error instanceof Error ? error : new Error('Unknown error occurred')
      };
    }
  },

  async addPlant(userId: string, plantData: Omit<Plant, 'id' | 'user_id' | 'created_at'>): Promise<PlantServiceResponse<Plant>> {
    try {
      const numericPlantId = (() => {
        if (plantData.api_plant_id) {
          const n = parseInt(String(plantData.api_plant_id), 10);
          if (!isNaN(n)) return n;
        }
        const fromData = (plantData as any)?.plant_data?.id;
        if (typeof fromData === 'number') return fromData;
        throw new Error('Missing required plant species id (api_plant_id or plant_data.id)');
      })();

      const { data: inserted, error: insertError } = await supabase
        .from('user_plants')
        .insert({
          user_id: userId,
          space_id: plantData.space_id,
          plant_id: numericPlantId,
          is_pinned: !!plantData.is_pinned,
          notes: (plantData as any).notes || null,
        })
        .select('id,user_id,space_id,created_at,is_pinned,notes,plant_id')
        .single();

      if (insertError) return { data: null, error: insertError };

      const { data: species, error: speciesError } = await supabase
        .from('tb_plants')
        .select('plant_id,common_name,scientific_name,default_image')
        .eq('plant_id', inserted.plant_id)
        .maybeSingle();

      if (speciesError) return { data: null, error: speciesError };

      const mapped: Plant = {
        id: inserted.id,
        user_id: inserted.user_id,
        space_id: inserted.space_id,
        plant_name: species?.common_name || 'Unknown Plant',
        scientific_name: species?.scientific_name || '',
        api_plant_id: species ? String(species.plant_id) : undefined,
        planting_date: inserted.created_at,
        is_pinned: !!inserted.is_pinned,
        created_at: inserted.created_at,
        notes: (inserted as any).notes || undefined,
      };

      return { data: mapped, error: null };
    } catch (error) {
      return {
        data: null,
        error: error instanceof Error ? error : new Error('Unknown error occurred')
      };
    }
  },

  async updatePlant(updatedPlant: Plant): Promise<PlantServiceResponse<void>> {
    try {
      const updatePayload: Record<string, any> = {};
      if (typeof updatedPlant.is_pinned === 'boolean') updatePayload.is_pinned = updatedPlant.is_pinned;
      if ((updatedPlant as any).notes !== undefined) updatePayload.notes = (updatedPlant as any).notes;
      if (updatedPlant.space_id) updatePayload.space_id = updatedPlant.space_id;
      if ((updatedPlant as any).plant_id) updatePayload.plant_id = (updatedPlant as any).plant_id;

      const { error } = await supabase
        .from('user_plants')
        .update(updatePayload)
        .eq('id', updatedPlant.id);

      if (error) return { data: null, error };
      return { data: null, error: null };
    } catch (error) {
      return {
        data: null,
        error: error instanceof Error ? error : new Error('Unknown error occurred')
      };
    }
  },

  async deletePlant(plantId: string): Promise<PlantServiceResponse<void>> {
    try {
      const { error } = await supabase
        .from('user_plants')
        .delete()
        .eq('id', plantId);

      if (error) return { data: null, error };
      return { data: null, error: null };
    } catch (error) {
      return {
        data: null,
        error: error instanceof Error ? error : new Error('Unknown error occurred')
      };
    }
  },

  async pinPlant(plantId: string): Promise<PlantServiceResponse<void>> {
    return this.updatePinStatus(plantId, true);
  },

  async unpinPlant(plantId: string): Promise<PlantServiceResponse<void>> {
    return this.updatePinStatus(plantId, false);
  },

  updatePinStatus: async function(plantId: string, isPinned: boolean): Promise<PlantServiceResponse<void>> {
    try {
      const { error } = await supabase
        .from('user_plants')
        .update({ is_pinned: isPinned })
        .eq('id', plantId);

      if (error) return { data: null, error };
      return { data: null, error: null };
    } catch (error) {
      return {
        data: null,
        error: error instanceof Error ? error : new Error('Unknown error occurred')
      };
    }
  }
};