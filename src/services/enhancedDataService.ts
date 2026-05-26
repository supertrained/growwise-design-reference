import { supabase } from "@/integrations/supabase/client";
import { Plant, PlantingSpace } from "@/types";

export const enhancedDataService = {
  // Fetch plants with user-specific pin status
  async fetchPlantsWithPinStatus(userId: string): Promise<Plant[]> {
    // 1) Fetch user_plants (user's instances)
    const { data: ups, error: upError } = await supabase
      .from('user_plants')
      .select('id,user_id,space_id,created_at,is_pinned,notes,plant_id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (upError) {
      throw upError;
    }

    const userPlants = ups || [];

    // 2) Batch load species from tb_plants by plant_id with more fields for plant_data
    const speciesIds = Array.from(new Set(userPlants.map(u => u.plant_id)));
    let speciesMap = new Map<number, any>();
    if (speciesIds.length > 0) {
      const { data: species, error: speciesError } = await supabase
        .from('tb_plants')
        .select('plant_id,common_name,scientific_name,default_image,other_names,when_to_water,light_preferred,fertilizer_suitable_types_vegetative_growth,mature_height_cm,mature_width_cm,hardiness_zone_min,hardiness_zone_max,toxicity_pets,toxicity_humans,container_suitable')
        .in('plant_id', speciesIds);
      if (speciesError) {
        throw speciesError;
      }
      (species || []).forEach(s => speciesMap.set(s.plant_id, s));
    }

    // 3) Fetch user favorites to compute pinned status (by user_plants.id)
    const { data: favs, error: favError } = await supabase
      .from('user_favorites')
      .select('plant_id,pinned')
      .eq('user_id', userId)
      .eq('pinned', true)
      .not('plant_id', 'is', null);

    if (favError) {
      throw favError;
    }

    const pinned = new Set((favs || []).map(f => f.plant_id));

    // 4) Map to Plant with plant_data structure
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
        is_pinned: pinned.has(up.id) || !!up.is_pinned,
        created_at: up.created_at,
        notes: (up as any).notes || undefined,
        // Add plant_data structure with tb_plants data including default_image
        plant_data: sp ? {
          id: sp.plant_id,
          common_name: sp.common_name,
          scientific_name: sp.scientific_name,
          other_names: sp.other_names,
          default_image: sp.default_image,
          watering: sp.when_to_water,
          sunlight: sp.light_preferred ? [sp.light_preferred] : [],
          care: {
            watering: sp.when_to_water,
            light: sp.light_preferred,
            fertilizing: sp.fertilizer_suitable_types_vegetative_growth
          },
          dimensions: {
            max_height: sp.mature_height_cm,
            max_width: sp.mature_width_cm
          },
          hardiness: {
            min: sp.hardiness_zone_min,
            max: sp.hardiness_zone_max
          },
          toxicity: {
            pets: sp.toxicity_pets,
            humans: sp.toxicity_humans
          },
          indoor: sp.container_suitable === 'Yes'
        } : undefined,
      } as Plant;
    });
  },

  // Fetch spaces with user-specific pin status
  async fetchSpacesWithPinStatus(userId: string): Promise<PlantingSpace[]> {
    const { data, error } = await supabase
      .from('planting_spaces')
      .select(`
        *,
        user_favorites!left (
          pinned
        )
      `)
      .eq('user_id', userId)
      .eq('user_favorites.user_id', userId)
      .order('display_order', { ascending: true });

    if (error) {
      throw error;
    }

    // Transform the data to include the is_pinned flag based on user_favorites
    const spaces = (data || []).map(space => {
      const { user_favorites, ...spaceData } = space as any;
      return {
        ...spaceData,
        is_pinned: user_favorites && user_favorites.length > 0 && user_favorites[0]?.pinned === true
      } as PlantingSpace;
    });

    return spaces;
  },

  // Get pinned plants for a user
  async getPinnedPlants(userId: string): Promise<Plant[]> {
    // 1) Get favorites for this user (plant_id refers to user_plants.id)
    const { data: favs, error: favError } = await supabase
      .from('user_favorites')
      .select('plant_id')
      .eq('user_id', userId)
      .eq('pinned', true)
      .not('plant_id', 'is', null);

    if (favError) {
      throw favError;
    }

    const upIds = (favs || []).map(f => f.plant_id).filter(Boolean) as string[];
    if (upIds.length === 0) return [];

    // 2) Load the corresponding user_plants
    const { data: ups, error: upError } = await supabase
      .from('user_plants')
      .select('id,user_id,space_id,created_at,is_pinned,notes,plant_id')
      .in('id', upIds);

    if (upError) {
      throw upError;
    }

    const userPlants = ups || [];

    // 3) Batch load species data with more fields for plant_data
    const speciesIds = Array.from(new Set(userPlants.map(u => u.plant_id)));
    let speciesMap = new Map<number, any>();
    if (speciesIds.length > 0) {
      const { data: species, error: speciesError } = await supabase
        .from('tb_plants')
        .select('plant_id,common_name,scientific_name,default_image,other_names,when_to_water,light_preferred,fertilizer_suitable_types_vegetative_growth,mature_height_cm,mature_width_cm,hardiness_zone_min,hardiness_zone_max,toxicity_pets,toxicity_humans,container_suitable')
        .in('plant_id', speciesIds);
      if (speciesError) {
        throw speciesError;
      }
      (species || []).forEach(s => speciesMap.set(s.plant_id, s));
    }

    // 4) Map to Plant with is_pinned true and plant_data structure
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
        is_pinned: true,
        created_at: up.created_at,
        notes: (up as any).notes || undefined,
        // Add plant_data structure with tb_plants data including default_image
        plant_data: sp ? {
          id: sp.plant_id,
          common_name: sp.common_name,
          scientific_name: sp.scientific_name,
          other_names: sp.other_names,
          default_image: sp.default_image,
          watering: sp.when_to_water,
          sunlight: sp.light_preferred ? [sp.light_preferred] : [],
          care: {
            watering: sp.when_to_water,
            light: sp.light_preferred,
            fertilizing: sp.fertilizer_suitable_types_vegetative_growth
          },
          dimensions: {
            max_height: sp.mature_height_cm,
            max_width: sp.mature_width_cm
          },
          hardiness: {
            min: sp.hardiness_zone_min,
            max: sp.hardiness_zone_max
          },
          toxicity: {
            pets: sp.toxicity_pets,
            humans: sp.toxicity_humans
          },
          indoor: sp.container_suitable === 'Yes'
        } : undefined,
      } as Plant;
    });
  },

  // Get pinned spaces for a user
  async getPinnedSpaces(userId: string): Promise<PlantingSpace[]> {
    const { data, error } = await supabase
      .from('user_favorites')
      .select(`
        space_id,
        planting_spaces (*)
      `)
      .eq('user_id', userId)
      .eq('pinned', true)
      .not('space_id', 'is', null);

    if (error) {
      throw error;
    }

    return (data || [])
      .filter(item => (item as any).planting_spaces)
      .map(item => ({
        ...((item as any).planting_spaces),
        is_pinned: true
      } as PlantingSpace));
  }
};
