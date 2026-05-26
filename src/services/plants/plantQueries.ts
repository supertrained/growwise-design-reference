
import { supabase } from '@/integrations/supabase/client';

export const PLANT_SELECT_QUERY = `
  *,
  tb_plants!plant_id (
    plant_id,
    common_name,
    scientific_name,
    other_names,
    default_image,
    light_preferred,
    when_to_water,
    fertilizer_suitable_types_vegetative_growth,
    mature_height_cm,
    mature_width_cm,
    toxicity_pets,
    toxicity_humans,
    container_suitable,
    hardiness_zone_min,
    hardiness_zone_max
  )
`;

export const fetchPlantsFromDB = async (userId: string) => {
  console.log('=== FETCHING PLANTS FROM DATABASE WITH ENHANCED LIBRARY DATA ===');
  console.log('Fetching plants for user:', userId);
  
  // Add timestamp to force fresh data
  const timestamp = new Date().getTime();
  console.log('Fetch timestamp:', timestamp);
  
  const { data, error } = await supabase
    .from('user_plants')
    .select(PLANT_SELECT_QUERY)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('❌ Error fetching plants:', error);
    throw error;
  }

  // Fetch user favorites to determine pin status
  const { data: favorites, error: favError } = await supabase
    .from('user_favorites')
    .select('plant_id, pinned')
    .eq('user_id', userId)
    .eq('pinned', true)
    .not('plant_id', 'is', null);

  if (favError) {
    console.error('❌ Error fetching user favorites:', favError);
  }

  // Create a Set of pinned plant IDs for fast lookup
  const pinnedPlantIds = new Set((favorites || []).map(f => f.plant_id));

  // Update plants with correct pin status from user_favorites table
  const plantsWithPinStatus = (data || []).map(plant => ({
    ...plant,
    is_pinned: pinnedPlantIds.has(plant.id)
  }));

  console.log('✅ Raw plant data from database with source tracking (timestamp', timestamp, '):', plantsWithPinStatus);
  return plantsWithPinStatus;
};

export const insertPlantToDB = async (insertData: any) => {
  console.log('🌱 Inserting plant into user_plants');
  
  const { data, error } = await supabase
    .from('user_plants')
    .insert(insertData)
    .select('id,user_id,space_id,created_at,is_pinned,notes,plant_id,maturity_stage,planting_date')
    .single();

  if (error) {
    console.error('❌ Error inserting plant:', error);
    throw error;
  }
  
  console.log('✅ Plant inserted successfully');
  return data;
};

export const updatePlantInDB = async (plantId: string, updateData: any) => {
  console.log('=== UPDATING PLANT IN DATABASE ===');
  console.log('Clean update data (excluding plant_library):', updateData);

  const { error } = await supabase
    .from('user_plants')
    .update(updateData)
    .eq('id', plantId);

  if (error) {
    console.error('❌ Error updating plant:', error);
    throw error;
  }

  console.log('✅ Plant updated successfully');
};

export const deletePlantFromDB = async (plantId: string) => {
  console.log('🗑️ Deleting plant - usage count will be decremented by trigger');
  
  const { error } = await supabase
    .from('user_plants')
    .delete()
    .eq('id', plantId);

  if (error) {
    console.error('❌ Error deleting plant:', error);
    throw error;
  }
  
  console.log('✅ Plant deleted successfully');
};

export const updatePlantPinStatus = async (plantId: string, isPinned: boolean) => {
  const { error } = await supabase
    .from('user_plants')
    .update({ is_pinned: isPinned })
    .eq('id', plantId);

  if (error) throw error;
};
