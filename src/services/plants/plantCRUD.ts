import { Plant } from '@/types';
import { insertPlantToDB, updatePlantInDB, deletePlantFromDB, updatePlantPinStatus } from './plantQueries';
import { supabase } from '@/integrations/supabase/client';

export const addPlantToDatabase = async (
  userId: string,
  plantData: Omit<Plant, 'id' | 'user_id' | 'created_at'>
): Promise<Plant> => {
  console.log('🌱 Adding plant to user_plants');

  // Derive numeric plant_id from api_plant_id or nested plant_data.id
  const apiIdStr = plantData.api_plant_id ?? String((plantData as any)?.plant_data?.id ?? '');
  const numericPlantId = apiIdStr ? parseInt(apiIdStr, 10) : undefined;
  if (!numericPlantId || Number.isNaN(numericPlantId)) {
    throw new Error('A valid plant_id (from api_plant_id or plant_data.id) is required to add a plant');
  }

  const insertData = {
    user_id: userId,
    space_id: plantData.space_id,
    plant_id: numericPlantId,
    is_pinned: !!plantData.is_pinned,
    notes: plantData.notes ?? null,
    maturity_stage: plantData.maturity_stage ?? 'seed',
    planting_date: plantData.planting_date ?? null,
  };

  const inserted = await insertPlantToDB(insertData);

  // Hydrate species information from tb_plants
  const { data: species } = await supabase
    .from('tb_plants')
    .select('plant_id, common_name, scientific_name')
    .eq('plant_id', inserted.plant_id)
    .maybeSingle();

  const maturityStage = (inserted.maturity_stage as 'seed' | 'seedling' | 'young' | 'mature') ?? 'seed';
  
  const result: Plant = {
    id: inserted.id,
    user_id: inserted.user_id,
    space_id: inserted.space_id,
    plant_name: species?.common_name || 'Unknown Plant',
    scientific_name: species?.scientific_name || '',
    api_plant_id: species ? String(species.plant_id) : undefined,
    planting_date: inserted.planting_date ?? inserted.created_at,
    maturity_stage: maturityStage,
    planting_stage: maturityStage,
    is_pinned: !!inserted.is_pinned,
    notes: inserted.notes ?? undefined,
    created_at: inserted.created_at,
  };

  console.log('✅ Plant added successfully to user_plants');
  return result;
};

export const updatePlantInDatabase = async (updatedPlant: Plant): Promise<void> => {
  console.log('=== UPDATING USER PLANT ===', updatedPlant.id);

  const updateData: any = {};
  if (typeof updatedPlant.is_pinned !== 'undefined') updateData.is_pinned = updatedPlant.is_pinned;
  if (typeof updatedPlant.notes !== 'undefined') updateData.notes = updatedPlant.notes ?? null;
  if (typeof updatedPlant.space_id !== 'undefined') updateData.space_id = updatedPlant.space_id;
  if (typeof updatedPlant.maturity_stage !== 'undefined') updateData.maturity_stage = updatedPlant.maturity_stage;
  if (typeof updatedPlant.planting_date !== 'undefined') updateData.planting_date = updatedPlant.planting_date;

  // Optionally allow changing species if provided
  const apiIdStr = updatedPlant.api_plant_id ?? String((updatedPlant as any)?.plant_data?.id ?? '');
  const newPlantId = apiIdStr ? parseInt(apiIdStr, 10) : undefined;
  if (newPlantId && !Number.isNaN(newPlantId)) {
    updateData.plant_id = newPlantId;
  }

  await updatePlantInDB(updatedPlant.id, updateData);
};

export const deletePlantFromDatabase = async (plantId: string): Promise<void> => {
  console.log('🗑️ Deleting user plant', plantId);
  await deletePlantFromDB(plantId);
};

export const pinPlantInDatabase = async (plantId: string): Promise<void> => {
  await updatePlantPinStatus(plantId, true);
};

export const unpinPlantInDatabase = async (plantId: string): Promise<void> => {
  await updatePlantPinStatus(plantId, false);
};
