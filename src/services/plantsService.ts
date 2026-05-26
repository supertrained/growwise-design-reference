
import { Plant } from '@/types';
import { fetchPlantsFromDB } from './plants/plantQueries';
import { formatPlantData } from './plants/plantDataFormatter';
import { 
  addPlantToDatabase, 
  updatePlantInDatabase, 
  deletePlantFromDatabase, 
  pinPlantInDatabase, 
  unpinPlantInDatabase 
} from './plants/plantCRUD';

export const plantsService = {
  async fetchPlants(userId: string): Promise<Plant[]> {
    const rawData = await fetchPlantsFromDB(userId);
    const formattedPlants = formatPlantData(rawData);
    
    console.log('=== FINAL FORMATTED PLANTS ===', formattedPlants);
    return formattedPlants;
  },

  async addPlant(userId: string, plantData: Omit<Plant, 'id' | 'user_id' | 'created_at'>): Promise<Plant> {
    return await addPlantToDatabase(userId, plantData);
  },

  async updatePlant(updatedPlant: Plant): Promise<void> {
    await updatePlantInDatabase(updatedPlant);
  },

  async pinPlant(plantId: string): Promise<void> {
    await pinPlantInDatabase(plantId);
  },

  async unpinPlant(plantId: string): Promise<void> {
    await unpinPlantInDatabase(plantId);
  },

  async deletePlant(plantId: string): Promise<void> {
    await deletePlantFromDatabase(plantId);
  }
};
