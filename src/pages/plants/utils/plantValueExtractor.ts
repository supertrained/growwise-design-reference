
import { Plant, PlantingSpace } from "@/types";

export const getPlantValue = (plant: Plant, field: string, getSpaceName?: (spaceId: string) => string): any => {
  switch (field) {
    case 'plant_name':
      return plant.plant_name || '';
    case 'scientific_name':
      return plant.scientific_name || '';
    case 'space':
      return getSpaceName ? getSpaceName(plant.space_id) : 'Unknown Space';
    case 'planting_date':
      return plant.planting_date ? new Date(plant.planting_date) : new Date(0);
    case 'maturity_stage':
      return plant.maturity_stage || '';
    case 'watering':
      const watering = plant.plant_data?.watering;
      return Array.isArray(watering) ? watering.join(', ') : (watering || '');
    case 'sunlight':
      const sunlight = plant.plant_data?.sunlight;
      return Array.isArray(sunlight) ? sunlight.join(', ') : (sunlight || '');
    case 'cycle':
      return plant.plant_data?.cycle || '';
    case 'difficulty':
      return plant.plant_library?.difficulty || 'Unknown';
    case 'indoor_suitable':
      return Boolean(plant.plant_data?.preferences?.indoor_suitable);
    case 'outdoor_suitable':
      return Boolean(plant.plant_data?.preferences?.outdoor_suitable);
    default:
      return '';
  }
};

export const getColumnLabel = (key: string): string => {
  const labelMap: { [key: string]: string } = {
    'plant_name': 'Plant Name',
    'scientific_name': 'Scientific Name',
    'space': 'Space',
    'planting_date': 'Planting Date',
    'maturity_stage': 'Maturity Stage',
    'watering': 'Watering',
    'sunlight': 'Sunlight',
    'cycle': 'Cycle',
    'difficulty': 'Difficulty',
    'indoor_suitable': 'Indoor Suitable',
    'outdoor_suitable': 'Outdoor Suitable'
  };

  return labelMap[key] || key;
};
