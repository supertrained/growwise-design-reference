import { supabase } from '@/integrations/supabase/client';
import { Plant } from '@/types';

export const enhancedPlantsService = {
  // Fetch user's plants using user_plants + tb_plants two-step
  async fetchPlants(userId: string): Promise<Plant[]> {
    const { data: ups, error: upError } = await supabase
      .from('user_plants')
      .select('id,user_id,space_id,created_at,is_pinned,notes,plant_id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (upError) throw upError;
    const userPlants = ups || [];

    const speciesIds = Array.from(new Set(userPlants.map(u => u.plant_id)));
    let speciesMap = new Map<number, { plant_id: number; common_name: string | null; scientific_name: string | null; default_image: string | null }>();
    if (speciesIds.length > 0) {
      const { data: species, error: speciesError } = await supabase
        .from('tb_plants')
        .select('plant_id,common_name,scientific_name,default_image')
        .in('plant_id', speciesIds);
      if (speciesError) throw speciesError;
      (species || []).forEach(s => speciesMap.set(s.plant_id, s));
    }

    return userPlants.map(up => {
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
  },

  // Add a new plant instance for the user
  async addPlant(userId: string, plantData: Omit<Plant, 'id' | 'user_id' | 'created_at'>): Promise<Plant> {
    // Determine numeric plant_id
    const numericPlantId = (() => {
      if (plantData.api_plant_id) {
        const n = parseInt(String(plantData.api_plant_id), 10);
        if (!isNaN(n)) return n;
      }
      const fromData = (plantData as any)?.plant_data?.id;
      if (typeof fromData === 'number') return fromData;
      throw new Error('Missing required plant species id (api_plant_id or plant_data.id)');
    })();

    const insertPayload = {
      user_id: userId,
      space_id: plantData.space_id,
      plant_id: numericPlantId,
      is_pinned: !!plantData.is_pinned,
      notes: (plantData as any).notes || null,
    } as const;

    const { data: inserted, error: insertError } = await supabase
      .from('user_plants')
      .insert(insertPayload)
      .select('id,user_id,space_id,created_at,is_pinned,notes,plant_id')
      .single();

    if (insertError) throw insertError;

    // Load species to hydrate UI fields
    const { data: species, error: speciesError } = await supabase
      .from('tb_plants')
      .select('plant_id,common_name,scientific_name,default_image')
      .eq('plant_id', inserted.plant_id)
      .maybeSingle();

    if (speciesError) throw speciesError;

    return {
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
    } as Plant;
  },

  // Update fields supported by user_plants
  async updatePlant(updatedPlant: Plant): Promise<void> {
    const updatePayload: Record<string, any> = {};
    if (typeof updatedPlant.is_pinned === 'boolean') updatePayload.is_pinned = updatedPlant.is_pinned;
    if ((updatedPlant as any).notes !== undefined) updatePayload.notes = (updatedPlant as any).notes;
    if (updatedPlant.space_id) updatePayload.space_id = updatedPlant.space_id;
    // Optional: allow changing species
    if ((updatedPlant as any).plant_id) updatePayload.plant_id = (updatedPlant as any).plant_id;

    if (Object.keys(updatePayload).length === 0) return; // nothing to update

    const { error } = await supabase
      .from('user_plants')
      .update(updatePayload)
      .eq('id', updatedPlant.id);

    if (error) throw error;
  },

  async deletePlant(plantId: string): Promise<void> {
    const { error } = await supabase
      .from('user_plants')
      .delete()
      .eq('id', plantId);

    if (error) throw error;
  },

  async pinPlant(plantId: string): Promise<void> {
    const { error } = await supabase
      .from('user_plants')
      .update({ is_pinned: true })
      .eq('id', plantId);

    if (error) throw error;
  },

  async unpinPlant(plantId: string): Promise<void> {
    const { error } = await supabase
      .from('user_plants')
      .update({ is_pinned: false })
      .eq('id', plantId);

    if (error) throw error;
  },

  // No custom image column on user_plants in current schema; keep as no-op to avoid breaking callers
  async updatePlantImage(_plantId: string, _customImageUrl: string | null): Promise<void> {
    console.warn('updatePlantImage is a no-op: user_plants has no custom_image_url column');
    return;
  },
};
