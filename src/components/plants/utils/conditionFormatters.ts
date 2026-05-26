
import { PlantingSpace } from "@/types";

export const formatActualLight = (space: PlantingSpace): string => {
  if (space.is_indoor) {
    // For indoor spaces, be more specific about light conditions
    const directions = space.window_directions?.join(', ') || 'Unknown direction';
    switch (space.light_type) {
      case 'full_sun': return `Bright (${directions} window)`;
      case 'partial_shade': return `Moderate (${directions} window)`;
      case 'full_shade': return `Low light (${directions} window)`;
      default: return `Indoor light (${directions})`;
    }
  } else {
    // For outdoor spaces
    const sunHours = space.sun_exposure?.hours_of_direct_sun;
    switch (space.light_type) {
      case 'full_sun': return sunHours ? `Full Sun (${sunHours}h direct)` : 'Full Sun (6+ hours)';
      case 'partial_shade': return sunHours ? `Partial Shade (${sunHours}h direct)` : 'Partial Shade (3-6 hours)';
      case 'full_shade': return 'Full Shade (<3 hours)';
      default: return 'Variable outdoor light';
    }
  }
};

export const formatActualHumidity = (space: PlantingSpace): string => {
  if (space.is_indoor) {
    if (space.is_humid_room) {
      return `High humidity (${space.room_type || 'humid room'})`;
    }
    return `Standard humidity (${space.room_type || 'living space'})`;
  }
  return 'Variable (outdoor conditions)';
};

export const formatActualWind = (space: PlantingSpace): string => {
  if (space.is_indoor) {
    if (space.draft_level === 'none') return 'No drafts';
    if (space.draft_level === 'low') return 'Minimal drafts';
    if (space.draft_level === 'medium') return 'Some drafts';
    if (space.draft_level === 'high') return 'Drafty area';
    return 'Indoor (protected)';
  }
  
  const windLevel = space.wind_level;
  if (windLevel === 'low') return 'Sheltered (low wind)';
  if (windLevel === 'medium') return 'Moderate wind exposure';
  if (windLevel === 'high') return 'Windy (high exposure)';
  return 'Variable wind exposure';
};

export const formatActualDrainage = (space: PlantingSpace): string => {
  if (space.is_indoor) {
    if (space.pot_type) {
      const drainage = space.has_drainage || space.container_has_drainage ? 'with drainage' : 'no drainage';
      return `${space.pot_type} pot (${drainage})`;
    }
    return space.has_drainage ? 'Good drainage' : 'Limited drainage';
  }
  
  if (space.slope_grade !== undefined && space.slope_grade > 0) {
    return `Sloped (${space.slope_grade}% grade)`;
  }
  
  return space.soil_type ? `Natural drainage (${space.soil_type} soil)` : 'Natural drainage';
};

export const formatActualSoil = (space: PlantingSpace): string => {
  if (space.is_indoor) {
    if (space.pot_type) {
      const material = space.container_material ? ` ${space.container_material}` : '';
      return `${space.pot_type}${material} container`;
    }
    return 'Potting medium';
  }
  
  if (space.soil_type) {
    const depth = space.soil_depth ? ` (${space.soil_depth}cm deep)` : '';
    return `${space.soil_type} soil${depth}`;
  }
  
  return 'Garden soil';
};
