
export const formatSliderValue = (field: string, value: number) => {
  switch (field) {
    case 'slope_grade':
      return ['Flat', 'Gentle Slope', 'Steep'][value] || 'Unknown';
    case 'soil_depth':
      return ['Shallow', 'Medium', 'Deep'][value] || 'Unknown';
    case 'water_retention':
      return ['Drains Fast', 'Moderate', 'Stays Wet'][value] || 'Unknown';
    case 'wind_level':
      return ['Low', 'Medium', 'High'][value] || 'Unknown';
    case 'rain_exposure':
      return ['Protected', 'Partial', 'Full Exposure'][value] || 'Unknown';
    case 'overall_light_level':
      return ['Very Low', 'Low', 'Medium', 'High', 'Very High'][value] || 'Unknown';
    default:
      return value?.toString() || 'Not set';
  }
};

export const formatLightType = (light: string) => {
  switch (light) {
    case 'full_sun':
      return 'Full Sun (6+ hours)';
    case 'partial_shade':
      return 'Partial Shade (3-6 hours)';
    case 'full_shade':
      return 'Full Shade (<3 hours)';
    default:
      return light?.replace('_', ' ') || 'Not specified';
  }
};

export const formatGroundType = (type: string) => {
  const types: Record<string, string> = {
    'raised_bed': 'Raised Bed',
    'ground_level': 'Ground Level',
    'pot_container': 'Pot/Container',
    'hanging': 'Hanging'
  };
  return types[type] || type?.replace('_', ' ') || 'Not specified';
};

export const formatSoilType = (type: string) => {
  return type?.charAt(0).toUpperCase() + type?.slice(1) + ' Soil' || 'Not specified';
};

export const formatSize = (size: string) => {
  const sizes: Record<string, string> = {
    'windowsill': 'Windowsill',
    'small': 'Small',
    'medium': 'Medium', 
    'large': 'Large',
    'huge': 'Huge',
    'custom': 'Custom'
  };
  return sizes[size] || size?.replace('_', ' ') || 'Not specified';
};
