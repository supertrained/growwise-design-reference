import { PlantPreferences } from "@/types";

export const getHungerLevel = (fertilizer_frequency_vegetative: string | null, fertilizer_frequency_flowering: string | null) => {
  // Return null if no real data available
  if (!fertilizer_frequency_vegetative && !fertilizer_frequency_flowering) {
    return null;
  }
  
  const frequency = fertilizer_frequency_vegetative || fertilizer_frequency_flowering;
  return {
    frequency: frequency,
    description: `Fertilizer frequency: ${frequency}`
  };
};

export const getPreferredNutrients = (nutrients: any) => {
  const nutrientList = [];
  if (nutrients.nitrogen === 'high') nutrientList.push('Nitrogen (N)');
  if (nutrients.phosphorus === 'high') nutrientList.push('Phosphorus (P)');
  if (nutrients.potassium === 'high') nutrientList.push('Potassium (K)');
  
  if (nutrientList.length === 0) {
    // If no high needs, show medium needs
    if (nutrients.nitrogen === 'medium') nutrientList.push('Nitrogen (N)');
    if (nutrients.phosphorus === 'medium') nutrientList.push('Phosphorus (P)');
    if (nutrients.potassium === 'medium') nutrientList.push('Potassium (K)');
  }
  
  return nutrientList.length > 0 ? nutrientList : ['Balanced nutrition'];
};

export const getAvoidedNutrients = (nutrients: any) => {
  const avoidedList = [];
  
  // Plants with low nutrient needs are sensitive to over-fertilization
  if (nutrients.nitrogen === 'low') avoidedList.push('Over-fertilization with Nitrogen');
  if (nutrients.phosphorus === 'low') avoidedList.push('Excess Phosphorus');
  if (nutrients.potassium === 'low') avoidedList.push('Too much Potassium');
  
  // General sensitivities for most plants
  avoidedList.push('High salt content');
  avoidedList.push('Chemical burn from fertilizers');
  
  // If plant has high needs, it's still sensitive to imbalanced feeding
  const hasHighNeeds = Object.values(nutrients).some(level => level === 'high');
  if (hasHighNeeds) {
    avoidedList.push('Unbalanced nutrient ratios');
  }
  
  return avoidedList.length > 0 ? avoidedList : ['Sudden fertilizer changes'];
};

export const getBestFeedingTime = (frequency: string) => {
  switch (frequency) {
    case 'daily':
      return 'Daily light feeding';
    case 'every_2_days':
      return 'Every 2-3 days';
    case 'every_3_days':
      return 'Twice weekly';
    case 'weekly':
      return 'Weekly feeding';
    default:
      return 'As needed';
  }
};

export const getThirstinessLevel = (when_to_water: string | null) => {
  // Return null if no real data available
  if (!when_to_water) {
    return null;
  }
  
  return {
    when_to_water: when_to_water,
    description: `Watering guidance: ${when_to_water}`
  };
};

export const getPruningInfo = (pruning_vegetative: string | null, pruning_flowering: string | null, pruning_dormancy: string | null) => {
  // Return null if no real data available
  if (!pruning_vegetative && !pruning_flowering && !pruning_dormancy) {
    return null;
  }
  
  const info = [];
  if (pruning_vegetative) info.push(`Vegetative growth: ${pruning_vegetative}`);
  if (pruning_flowering) info.push(`Flowering/fruiting: ${pruning_flowering}`);
  if (pruning_dormancy) info.push(`Dormancy: ${pruning_dormancy}`);
  
  return {
    info: info,
    description: info.join('; ')
  };
};

export const getPruningTimes = (timing: string[]) => {
  return timing.length > 0 ? timing : ['Late winter', 'Early spring'];
};

export const getPruningMethods = (methods: string[]) => {
  return methods.length > 0 ? methods : ['Light trimming', 'Deadheading'];
};
