import { supabase } from '@/integrations/supabase/client';
import { Plant } from '@/types';

interface ServiceResponse<T> {
  data: T | null;
  error: Error | null;
}

// Optimized plant service that consolidates all plant operations using user_plants + tb_plants
export const optimizedPlantsService = {
  // Fetch user's plants
  async fetchPlantsOptimized(userId: string): Promise<ServiceResponse<Plant[]>> {
    try {
      console.log('🔍 fetchPlantsOptimized - Fetching for user:', userId);
      
      const { data: ups, error: upError } = await supabase
        .from('user_plants')
        .select('id,user_id,space_id,created_at,is_pinned,notes,plant_id,custom_plant_name,custom_scientific_name,maturity_stage,planting_date,custom_image_url')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (upError) {
        console.error('❌ fetchPlantsOptimized - Error fetching user_plants:', upError);
        return { data: null, error: upError };
      }

      const userPlants = ups || [];
      console.log('📊 fetchPlantsOptimized - Found user plants:', userPlants.length);
      
      const speciesIds = Array.from(new Set(userPlants.map(u => u.plant_id)));
      let speciesMap = new Map<number, { plant_id: number; common_name: string | null; scientific_name: string | null; default_image: string | null }>();
      
      if (speciesIds.length > 0) {
        const { data: species, error: speciesError } = await supabase
          .from('tb_plants')
          .select('plant_id,common_name,scientific_name,default_image')
          .in('plant_id', speciesIds);
          
        if (speciesError) {
          console.error('❌ fetchPlantsOptimized - Error fetching species:', speciesError);
          return { data: null, error: speciesError };
        }
        
        (species || []).forEach(s => speciesMap.set(s.plant_id, s));
      }

      const plants = userPlants.map(up => {
        const sp = speciesMap.get(up.plant_id);
        return {
          id: up.id,
          user_id: up.user_id,
          space_id: up.space_id,
          plant_name: (up as any).custom_plant_name || sp?.common_name || 'Unknown Plant',
          scientific_name: (up as any).custom_scientific_name || sp?.scientific_name || '',
          api_plant_id: sp ? String(sp.plant_id) : undefined,
          planting_date: (up as any).planting_date || up.created_at,
          maturity_stage: (up as any).maturity_stage,
          custom_plant_name: (up as any).custom_plant_name,
          custom_scientific_name: (up as any).custom_scientific_name,
          custom_image_url: (up as any).custom_image_url,
          is_pinned: !!up.is_pinned,
          created_at: up.created_at,
          notes: (up as any).notes || undefined,
          plant_data: sp ? {
            id: sp.plant_id,
            common_name: sp.common_name,
            scientific_name: sp.scientific_name,
            default_image: sp.default_image
          } : undefined,
        } as Plant;
      });

      console.log('✅ fetchPlantsOptimized - Successfully formatted plants:', plants.length);
      console.log('📌 fetchPlantsOptimized - Pinned plants count:', plants.filter(p => p.is_pinned).length);
      
      return { data: plants, error: null };
    } catch (error) {
      console.error('❌ fetchPlantsOptimized - Unexpected error:', error);
      return {
        data: null,
        error: error instanceof Error ? error : new Error('Unknown error occurred')
      };
    }
  },

  async updatePlantOptimized(plant: Plant): Promise<ServiceResponse<Plant>> {
    try {
      const updatePayload: Record<string, any> = {};
      if (typeof plant.is_pinned === 'boolean') updatePayload.is_pinned = plant.is_pinned;
      if ((plant as any).notes !== undefined) updatePayload.notes = (plant as any).notes;
      if (plant.space_id) updatePayload.space_id = plant.space_id;
      if ((plant as any).plant_id) updatePayload.plant_id = (plant as any).plant_id;
      if (plant.custom_plant_name !== undefined) updatePayload.custom_plant_name = plant.custom_plant_name;
      if (plant.custom_scientific_name !== undefined) updatePayload.custom_scientific_name = plant.custom_scientific_name;
      if (plant.maturity_stage !== undefined) updatePayload.maturity_stage = plant.maturity_stage;
      if (plant.planting_date !== undefined) updatePayload.planting_date = plant.planting_date;
      if (plant.custom_image_url !== undefined) updatePayload.custom_image_url = plant.custom_image_url;

      const { data: updated, error: updateError } = await supabase
        .from('user_plants')
        .update(updatePayload)
        .eq('id', plant.id)
        .select('id,user_id,space_id,created_at,is_pinned,notes,plant_id,custom_plant_name,custom_scientific_name,maturity_stage,planting_date,custom_image_url')
        .maybeSingle();

      if (updateError) return { data: null, error: updateError };
      if (!updated) return { data: null, error: new Error('Plant not found after update') };

      const { data: species, error: speciesError } = await supabase
        .from('tb_plants')
        .select('plant_id,common_name,scientific_name,default_image')
        .eq('plant_id', updated.plant_id)
        .maybeSingle();

      if (speciesError) return { data: null, error: speciesError };

      const mapped: Plant = {
        id: updated.id,
        user_id: updated.user_id,
        space_id: updated.space_id,
        plant_name: (updated as any).custom_plant_name || species?.common_name || 'Unknown Plant',
        scientific_name: (updated as any).custom_scientific_name || species?.scientific_name || '',
        api_plant_id: species ? String(species.plant_id) : undefined,
        planting_date: (updated as any).planting_date || updated.created_at,
        maturity_stage: (updated as any).maturity_stage,
        custom_plant_name: (updated as any).custom_plant_name,
        custom_scientific_name: (updated as any).custom_scientific_name,
        custom_image_url: (updated as any).custom_image_url,
        is_pinned: !!updated.is_pinned,
        created_at: updated.created_at,
        notes: (updated as any).notes || undefined,
        plant_data: species ? {
          id: species.plant_id,
          common_name: species.common_name,
          scientific_name: species.scientific_name,
          default_image: species.default_image
        } : undefined,
      };

      return { data: mapped, error: null };
    } catch (error) {
      return {
        data: null,
        error: error instanceof Error ? error : new Error('Unknown error occurred')
      };
    }
  },

  async batchCreatePlants(userId: string, plants: Array<Omit<Plant, 'id' | 'user_id' | 'created_at'>>): Promise<ServiceResponse<Plant[]>> {
    try {
      // Build insert rows
        const insertRows = plants.map(p => {
          const numericPlantId = (() => {
            if (p.api_plant_id) {
              const n = parseInt(String(p.api_plant_id), 10);
              if (!isNaN(n)) return n;
            }
            const fromData = (p as any)?.plant_data?.id;
            if (typeof fromData === 'number') return fromData;
            throw new Error('Missing api_plant_id or plant_data.id for batchCreatePlants');
          })();
          return {
            user_id: userId,
            space_id: p.space_id,
            plant_id: numericPlantId,
            is_pinned: !!p.is_pinned,
            notes: (p as any).notes || null,
            custom_plant_name: p.custom_plant_name,
            custom_scientific_name: p.custom_scientific_name,
            maturity_stage: p.maturity_stage,
            planting_date: p.planting_date,
            custom_image_url: p.custom_image_url,
          };
        });

        const { data: inserted, error: insertError } = await supabase
          .from('user_plants')
          .insert(insertRows)
          .select('id,user_id,space_id,created_at,is_pinned,notes,plant_id,custom_plant_name,custom_scientific_name,maturity_stage,planting_date,custom_image_url');

      if (insertError) return { data: null, error: insertError };

      const ups = inserted || [];
      const speciesIds = Array.from(new Set(ups.map(u => u.plant_id)));
      let speciesMap = new Map<number, { plant_id: number; common_name: string | null; scientific_name: string | null; default_image: string | null }>();
      if (speciesIds.length > 0) {
        const { data: species, error: speciesError } = await supabase
          .from('tb_plants')
          .select('plant_id,common_name,scientific_name,default_image')
          .in('plant_id', speciesIds);
        if (speciesError) return { data: null, error: speciesError };
        (species || []).forEach(s => speciesMap.set(s.plant_id, s));
      }

        const mapped: Plant[] = ups.map(up => {
          const sp = speciesMap.get(up.plant_id);
          return {
            id: up.id,
            user_id: up.user_id,
            space_id: up.space_id,
            plant_name: (up as any).custom_plant_name || sp?.common_name || 'Unknown Plant',
            scientific_name: (up as any).custom_scientific_name || sp?.scientific_name || '',
            api_plant_id: sp ? String(sp.plant_id) : undefined,
            planting_date: (up as any).planting_date || up.created_at,
            maturity_stage: (up as any).maturity_stage,
            custom_plant_name: (up as any).custom_plant_name,
            custom_scientific_name: (up as any).custom_scientific_name,
            custom_image_url: (up as any).custom_image_url,
            is_pinned: !!up.is_pinned,
            created_at: up.created_at,
            notes: (up as any).notes || undefined,
            plant_data: sp ? {
              id: sp.plant_id,
              common_name: sp.common_name,
              scientific_name: sp.scientific_name,
              default_image: sp.default_image
            } : undefined,
          } as Plant;
        });

      return { data: mapped, error: null };
    } catch (error) {
      return {
        data: null,
        error: error instanceof Error ? error : new Error('Unknown error occurred')
      };
    }
  },

  async deletePlantOptimized(plantId: string): Promise<ServiceResponse<void>> {
    try {
      const { error } = await supabase
        .from('user_plants')
        .delete()
        .eq('id', plantId);

      if (error) {
        return { data: null, error: new Error(`Database error: ${error.message}`) };
      }

      return { data: null, error: null };
    } catch (error) {
      return {
        data: null,
        error: error instanceof Error ? error : new Error('Unknown error occurred')
      };
    }
  },

  // Enhanced toggle pin status with better error handling and atomicity
  async togglePinStatus(plantId: string, isPinned: boolean): Promise<ServiceResponse<void>> {
    try {
      console.log(`🔄 togglePinStatus - Updating plant ${plantId} to pinned: ${isPinned}`);
      
      const { error } = await supabase
        .from('user_plants')
        .update({ is_pinned: isPinned })
        .eq('id', plantId);

      if (error) {
        console.error('❌ togglePinStatus - Database error:', error);
        return { data: null, error: new Error(`Database error: ${error.message}`) };
      }

      console.log(`✅ togglePinStatus - Successfully updated plant ${plantId} pin status to: ${isPinned}`);
      return { data: null, error: null };
      
    } catch (error) {
      console.error('❌ togglePinStatus - Unexpected error:', error);
      return {
        data: null,
        error: error instanceof Error ? error : new Error('Unknown error occurred')
      };
    }
  }
};
