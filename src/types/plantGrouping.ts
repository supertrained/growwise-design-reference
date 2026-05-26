
import { Plant } from "./index";
import { getPlantImageUrl } from "@/utils/plantImageUtils";

export interface PlantGroup {
  plantName: string;
  scientificName: string;
  quantity: number;
  plants: Plant[];
  earliestPlantingDate: string;
  latestPlantingDate: string;
  maturityStages: string[];
  imageUrl?: string;
  apiPlantId?: string;
  plantData?: any;
}

export const groupPlantsByType = (plants: Plant[], preserveOrder: boolean = false): PlantGroup[] => {
  const groupMap = new Map<string, Plant[]>();
  
  // Group plants by plant_name + scientific_name combination
  plants.forEach(plant => {
    const key = `${plant.plant_name}|${plant.scientific_name}`;
    if (!groupMap.has(key)) {
      groupMap.set(key, []);
    }
    groupMap.get(key)!.push(plant);
  });
  
  // Convert to PlantGroup objects
  const groups = Array.from(groupMap.entries()).map(([key, plantList]) => {
    const [plantName, scientificName] = key.split('|');
    const sortedByDate = plantList.sort((a, b) => 
      new Date(a.planting_date).getTime() - new Date(b.planting_date).getTime()
    );
    
    // Get the image URL using the same logic as individual plant cards
    const representativePlant = plantList[0];
    const imageUrl = getPlantImageUrl(representativePlant, 'medium');
    
    return {
      plantName,
      scientificName,
      quantity: plantList.length,
      plants: plantList,
      earliestPlantingDate: sortedByDate[0].planting_date,
      latestPlantingDate: sortedByDate[sortedByDate.length - 1].planting_date,
      maturityStages: [...new Set(plantList.map(p => p.maturity_stage).filter(Boolean))],
      imageUrl,
      apiPlantId: plantList[0].api_plant_id,
      plantData: plantList[0].plant_data,
    };
  });
  
  // Only sort alphabetically if preserveOrder is false
  return preserveOrder ? groups : groups.sort((a, b) => a.plantName.localeCompare(b.plantName));
};
