import { supabase } from '@/integrations/supabase/client';
import { PlantingSpace } from '@/types';

// Helper functions for type conversion
const convertRainExposureForDB = (value: number | 'protected' | 'exposed' | undefined): string => {
  if (value === undefined) return 'protected';
  return String(value);
};

const convertRainExposureFromDB = (value: string | null): number | 'protected' | 'exposed' => {
  if (!value) return 'protected';
  if (value === 'protected' || value === 'exposed') return value;
  const num = Number(value);
  return isNaN(num) ? 'protected' : num;
};

const convertWindLevelForDB = (value: number | 'low' | 'medium' | 'high' | undefined): string => {
  if (value === undefined) return 'low';
  return String(value);
};

const convertWindLevelFromDB = (value: string | null): number | 'low' | 'medium' | 'high' => {
  if (!value) return 'low';
  if (value === 'low' || value === 'medium' || value === 'high') return value;
  const num = Number(value);
  return isNaN(num) ? 'low' : num;
};

const convertDraftLevelForDB = (value: number | 'none' | 'low' | 'medium' | 'high' | undefined): string => {
  // Handle numeric values from form (0-3)
  if (typeof value === 'number') {
    const levels = ['none', 'low', 'medium', 'high'];
    return levels[value] || 'none';
  }
  return value || 'none';
};

const convertDraftLevelFromDB = (value: string | null): 'none' | 'low' | 'medium' | 'high' => {
  if (value && ['none', 'low', 'medium', 'high'].includes(value)) {
    return value as 'none' | 'low' | 'medium' | 'high';
  }
  return 'none';
};

export const spacesService = {
  async fetchSpaces(userId: string): Promise<PlantingSpace[]> {
    const { data, error } = await supabase
      .from('planting_spaces')
      .select('*')
      .eq('user_id', userId)
      .order('display_order', { ascending: true });

    if (error) throw error;

    const formattedSpaces: PlantingSpace[] = data.map(space => {
      // Safely handle draft_level conversion
      let draftLevel: 'none' | 'low' | 'medium' | 'high' = 'none';
      if (space.draft_level && ['none', 'low', 'medium', 'high'].includes(space.draft_level)) {
        draftLevel = space.draft_level as 'none' | 'low' | 'medium' | 'high';
      }

      // Safely handle rain_exposure conversion
      let rainExposure: number | 'protected' | 'exposed' = 'protected';
      if (space.rain_exposure) {
        if (space.rain_exposure === 'protected' || space.rain_exposure === 'exposed') {
          rainExposure = space.rain_exposure;
        } else if (!isNaN(Number(space.rain_exposure))) {
          rainExposure = Number(space.rain_exposure);
        }
      }

      // Safely handle wind_level conversion
      let windLevel: number | 'low' | 'medium' | 'high' = 'low';
      if (space.wind_level) {
        if (space.wind_level === 'low' || space.wind_level === 'medium' || space.wind_level === 'high') {
          windLevel = space.wind_level;
        } else if (!isNaN(Number(space.wind_level))) {
          windLevel = Number(space.wind_level);
        }
      }

      return {
        ...space,
        size_dimensions: space.size_dimensions as any || undefined,
        sun_exposure: space.sun_exposure as any || undefined,
        light_distribution: space.light_distribution as any || undefined,
        rain_exposure: rainExposure,
        wind_level: windLevel,
        draft_level: draftLevel,
        light_type: space.light_type as 'full_sun' | 'partial_shade' | 'full_shade' || undefined,
        is_pinned: space.is_pinned || false,
        plants: []
      };
    });

    return formattedSpaces;
  },

  async addSpace(userId: string, spaceData: Omit<PlantingSpace, 'id' | 'user_id' | 'created_at'>): Promise<PlantingSpace> {
    // Get the max display_order for this user and add 1
    const { data: maxOrderData } = await supabase
      .from('planting_spaces')
      .select('display_order')
      .eq('user_id', userId)
      .order('display_order', { ascending: false })
      .limit(1);

    const nextOrder = maxOrderData && maxOrderData.length > 0 ? maxOrderData[0].display_order + 1 : 1;

    // Process size_dimensions to include custom container values
    let sizeDimensions = spaceData.size_dimensions || null;
    const formDataWithCustom = spaceData as any;
    
    // If custom diameter or depth is set, store them in size_dimensions
    // Values are already converted to inches from the form
    if (formDataWithCustom.custom_diameter_value || formDataWithCustom.custom_depth_value) {
      sizeDimensions = {
        ...(sizeDimensions || {}),
        diameter: formDataWithCustom.custom_diameter_value || undefined,
        depth: formDataWithCustom.custom_depth_value || undefined,
        units: 'inches', // Explicitly store the unit type
      };
    }

    // Prepare data for Supabase with proper type conversion
    const insertData: any = {
      ...spaceData,
      user_id: userId,
      display_order: nextOrder,
      rain_exposure: convertRainExposureForDB(spaceData.rain_exposure),
      wind_level: convertWindLevelForDB(spaceData.wind_level),
      draft_level: convertDraftLevelForDB(spaceData.draft_level),
      size_dimensions: sizeDimensions,
      sun_exposure: spaceData.sun_exposure || null,
      light_distribution: spaceData.light_distribution || null,
      is_pinned: spaceData.is_pinned || false
    };

    // Remove custom value fields that aren't in the database schema
    delete insertData.custom_diameter_value;
    delete insertData.custom_depth_value;
    // Remove the plants property as it's not a database field
    delete insertData.plants;

    // Remove the plants property as it's not a database field
    delete insertData.plants;

    const { data, error } = await supabase
      .from('planting_spaces')
      .insert(insertData)
      .select()
      .single();

    if (error) throw error;

    const newSpace: PlantingSpace = { 
      ...data,
      size_dimensions: data.size_dimensions as any || undefined,
      sun_exposure: data.sun_exposure as any || undefined,
      light_distribution: data.light_distribution as any || undefined,
      rain_exposure: convertRainExposureFromDB(data.rain_exposure),
      wind_level: convertWindLevelFromDB(data.wind_level),
      draft_level: convertDraftLevelFromDB(data.draft_level),
      light_type: data.light_type as 'full_sun' | 'partial_shade' | 'full_shade' || undefined,
      is_pinned: data.is_pinned || false,
      plants: [] 
    };

    return newSpace;
  },

  async updateSpace(updatedSpace: PlantingSpace): Promise<void> {
    // Process size_dimensions to include custom container values
    let sizeDimensions = updatedSpace.size_dimensions || null;
    const formDataWithCustom = updatedSpace as any;
    
    // If custom diameter or depth is set, store them in size_dimensions
    // Values are already converted to inches from the form
    if (formDataWithCustom.custom_diameter_value || formDataWithCustom.custom_depth_value) {
      sizeDimensions = {
        ...(sizeDimensions || {}),
        diameter: formDataWithCustom.custom_diameter_value || undefined,
        depth: formDataWithCustom.custom_depth_value || undefined,
        units: 'inches', // Explicitly store the unit type
      };
    }

    // Prepare data for Supabase with proper type conversion
    const updateData: any = {
      ...updatedSpace,
      rain_exposure: convertRainExposureForDB(updatedSpace.rain_exposure),
      wind_level: convertWindLevelForDB(updatedSpace.wind_level),
      draft_level: convertDraftLevelForDB(updatedSpace.draft_level),
      size_dimensions: sizeDimensions,
      sun_exposure: updatedSpace.sun_exposure || null,
      light_distribution: updatedSpace.light_distribution || null,
      is_pinned: updatedSpace.is_pinned
    };

    // Remove custom value fields that aren't in the database schema
    delete updateData.custom_diameter_value;
    delete updateData.custom_depth_value;
    // Remove the plants property as it's not a database field
    delete updateData.plants;

    const { error } = await supabase
      .from('planting_spaces')
      .update(updateData)
      .eq('id', updatedSpace.id);

    if (error) throw error;
  },

  async updateSpaceOrder(userId: string, orderedSpaceIds: string[]): Promise<void> {
    console.log('Updating space order for user:', userId, 'with order:', orderedSpaceIds);
    
    // Create update operations for each space with its new display_order
    const updates = orderedSpaceIds.map((spaceId, index) => ({
      id: spaceId,
      display_order: index + 1
    }));

    // Use upsert to update display_order for each space
    for (const update of updates) {
      const { error } = await supabase
        .from('planting_spaces')
        .update({ display_order: update.display_order })
        .eq('id', update.id)
        .eq('user_id', userId); // Extra security check

      if (error) {
        console.error('Error updating space order:', error);
        throw error;
      }
    }

    console.log('Successfully updated space order');
  },

  async deleteSpace(spaceId: string): Promise<void> {
    const { error } = await supabase
      .from('planting_spaces')
      .delete()
      .eq('id', spaceId);

    if (error) throw error;
  },

  async pinSpace(spaceId: string): Promise<void> {
    console.log('Pinning space:', spaceId);
    const { error } = await supabase
      .from('planting_spaces')
      .update({ is_pinned: true })
      .eq('id', spaceId);

    if (error) {
      console.error('Error pinning space:', error);
      throw error;
    }
    
    console.log('Successfully pinned space');
  },

  async unpinSpace(spaceId: string): Promise<void> {
    console.log('Unpinning space:', spaceId);
    const { error } = await supabase
      .from('planting_spaces')
      .update({ is_pinned: false })
      .eq('id', spaceId);

    if (error) {
      console.error('Error unpinning space:', error);
      throw error;
    }
    
    console.log('Successfully unpinned space');
  }
};
