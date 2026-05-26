
import { PlantPreferences, PlantingSpace } from "@/types";

export interface CompatibilityResult {
  good: boolean;
  ok?: boolean;
}

export const getLightCompatibility = (preferences: PlantPreferences, space: PlantingSpace): CompatibilityResult => {
  const spaceLight = space.light_type;
  const needsFullSun = preferences.light_requirements.types.some(type => 
    type.toLowerCase().includes('full sun')
  );
  
  if (spaceLight === 'full_sun' && needsFullSun) return { good: true };
  if (spaceLight === 'partial_shade' && !needsFullSun) return { good: true };
  if (spaceLight === 'partial_shade' && needsFullSun) return { good: false, ok: true };
  return { good: false };
};

export const getTemperatureCompatibility = (space: PlantingSpace): CompatibilityResult => {
  // Simplified compatibility - indoor spaces are generally better for temperature control
  return space.is_indoor ? { good: true } : { good: false, ok: true };
};

export const getHumidityCompatibility = (preferences: PlantPreferences, space: PlantingSpace): CompatibilityResult => {
  if (space.is_indoor && space.is_humid_room && preferences.humidity.optimal > 60) {
    return { good: true };
  }
  if (space.is_indoor && !space.is_humid_room && preferences.humidity.optimal <= 60) {
    return { good: true };
  }
  return { good: false, ok: true };
};

export const getWindCompatibility = (preferences: PlantPreferences, space: PlantingSpace): CompatibilityResult => {
  const plantTolerance = preferences.wind_tolerance;
  
  if (space.is_indoor && space.draft_level === 'low' && plantTolerance === 'low') {
    return { good: true };
  }
  if (!space.is_indoor && plantTolerance === 'high') {
    return { good: true };
  }
  return { good: false, ok: true };
};

export const getDrainageCompatibility = (preferences: PlantPreferences, space: PlantingSpace): CompatibilityResult => {
  const needsGoodDrainage = preferences.drainage_needs === 'fast';
  const hasGoodDrainage = space.is_indoor ? space.has_drainage : true;
  
  if (needsGoodDrainage && hasGoodDrainage) return { good: true };
  if (!needsGoodDrainage) return { good: true };
  return { good: false };
};

export const getSoilCompatibility = (preferences: PlantPreferences, space: PlantingSpace): CompatibilityResult => {
  if (!space.soil_type) return { good: false, ok: true };
  const hasMatchingSoil = preferences.soil_types.includes(space.soil_type);
  return { good: hasMatchingSoil };
};
