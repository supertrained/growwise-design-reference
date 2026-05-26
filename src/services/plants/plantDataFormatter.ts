
import { Plant, PerenualPlantData, PlantPreferences } from '@/types';

export const formatPlantData = (rawPlantData: any[]): Plant[] => {
  console.log('=== FORMATTING PLANT DATA FROM TB_PLANTS ===');
  
  return rawPlantData.map(plant => {
    // Get tb_plants data (species information)
    const tbPlantsData = plant.tb_plants;
    console.log(`=== PROCESSING PLANT: ${plant.plant_name || tbPlantsData?.common_name} ===`);
    console.log(`TB Plants data:`, tbPlantsData);
    
    const formattedPlant: Plant = {
      ...plant,
      api_plant_id: tbPlantsData?.plant_id ? String(tbPlantsData.plant_id) : '',
      maturity_stage: (plant.maturity_stage as 'seed' | 'seedling' | 'young' | 'mature') || 'seed',
      planting_stage: (plant.maturity_stage as 'seed' | 'seedling' | 'young' | 'mature') || 'seed',
      planting_date: plant.planting_date || plant.created_at,
      is_pinned: plant.is_pinned || false,
      // Use tb_plants data for plant information
      plant_data: tbPlantsData ? {
        id: tbPlantsData.plant_id,
        common_name: tbPlantsData.common_name,
        scientific_name: tbPlantsData.scientific_name,
        other_names: tbPlantsData.other_names,
        default_image: tbPlantsData.default_image,
        watering: tbPlantsData.when_to_water,
        sunlight: tbPlantsData.light_preferred ? [tbPlantsData.light_preferred] : [],
        care: {
          watering: tbPlantsData.when_to_water,
          light: tbPlantsData.light_preferred,
          fertilizing: tbPlantsData.fertilizer_suitable_types_vegetative_growth
        },
        dimensions: {
          max_height: tbPlantsData.mature_height_cm,
          max_width: tbPlantsData.mature_width_cm
        },
        hardiness: {
          min: tbPlantsData.hardiness_zone_min,
          max: tbPlantsData.hardiness_zone_max
        },
        toxicity: {
          pets: tbPlantsData.toxicity_pets,
          humans: tbPlantsData.toxicity_humans
        },
        indoor: tbPlantsData.container_suitable === 'Yes'
      } : undefined,
      // Use tb_plants data for basic plant info
      scientific_name: plant.scientific_name || tbPlantsData?.scientific_name || '',
      plant_name: plant.plant_name || tbPlantsData?.common_name || 'Unknown Plant'
    };

    console.log(`✅ Final formatted plant ${formattedPlant.plant_name}`);
    return formattedPlant;
  });
};
