
import { PlantPreferences } from "@/types";

export interface NutritionTableData {
  what: string;
  when: string;
  visualCues: string;
}

export interface WateringTableData {
  when: string;
  how: string;
  method: string;
}

export interface PruningTableData {
  when: string;
  how: string;
  visualCues: string;
}

export const getNutritionTableData = (
  fertilizer_vegetative: string | null, 
  fertilizer_frequency_vegetative: string | null,
  fertilizer_flowering: string | null,
  fertilizer_frequency_flowering: string | null
): NutritionTableData[] => {
  const data: NutritionTableData[] = [];
  
  // Only use real database data
  if (fertilizer_vegetative && fertilizer_frequency_vegetative) {
    data.push({
      what: fertilizer_vegetative,
      when: fertilizer_frequency_vegetative,
      visualCues: 'During vegetative growth period'
    });
  }
  
  if (fertilizer_flowering && fertilizer_frequency_flowering) {
    data.push({
      what: fertilizer_flowering,
      when: fertilizer_frequency_flowering,
      visualCues: 'During flowering/fruiting period'
    });
  }

  return data;
};

export const getNutritionSensitivities = (fertilizer_avoid: string | null): string[] => {
  // Only return real database data
  if (fertilizer_avoid) {
    return [fertilizer_avoid];
  }
  return [];
};

export const getWateringTableData = (when_to_water: string | null): WateringTableData[] => {
  // Only return real database data
  if (when_to_water) {
    return [{
      when: when_to_water,
      how: 'Follow plant-specific guidance',
      method: 'Based on plant requirements'
    }];
  }
  return [];
};

export const getWateringSensitivities = (water_avoid: string | null): string[] => {
  // Only return real database data
  if (water_avoid) {
    return [water_avoid];
  }
  return [];
};

export const getPruningTableData = (
  pruning_vegetative: string | null,
  pruning_flowering: string | null,
  pruning_dormancy: string | null
): PruningTableData[] => {
  const data: PruningTableData[] = [];
  
  // Only use real database data
  if (pruning_vegetative) {
    data.push({
      when: 'During vegetative growth',
      how: pruning_vegetative,
      visualCues: 'Vegetative growth period'
    });
  }
  
  if (pruning_flowering) {
    data.push({
      when: 'During flowering/fruiting',
      how: pruning_flowering,
      visualCues: 'Flowering/fruiting period'
    });
  }
  
  if (pruning_dormancy) {
    data.push({
      when: 'During dormancy',
      how: pruning_dormancy,
      visualCues: 'Dormant period'
    });
  }

  return data;
};

export const getPruningSensitivities = (pruning_avoid: string | null): string[] => {
  // Only return real database data
  if (pruning_avoid) {
    return [pruning_avoid];
  }
  return [];
};
