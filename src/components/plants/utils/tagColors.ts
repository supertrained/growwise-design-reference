// Utility functions for generating colored tags in Plant Details

export const getTypeTagColor = (type: string): string => {
  const typeColors: { [key: string]: string } = {
    'herb': 'bg-white text-green-700 border-green-200',
    'flower': 'bg-white text-pink-700 border-pink-200',
    'tree': 'bg-white text-amber-700 border-amber-200',
    'shrub': 'bg-white text-emerald-700 border-emerald-200',
    'grass': 'bg-white text-lime-700 border-lime-200',
    'vine': 'bg-white text-purple-700 border-purple-200',
    'succulent': 'bg-white text-teal-700 border-teal-200',
    'fern': 'bg-white text-green-700 border-green-200',
    'moss': 'bg-white text-emerald-700 border-emerald-200',
    'bulb': 'bg-white text-yellow-700 border-yellow-200',
    'cactus': 'bg-white text-orange-700 border-orange-200',
    'palm': 'bg-white text-green-700 border-green-200',
    'bamboo': 'bg-white text-green-700 border-green-200',
    'aquatic': 'bg-white text-blue-700 border-blue-200'
  };
  
  const normalizedType = type.toLowerCase();
  return typeColors[normalizedType] || 'bg-white text-gray-700 border-gray-200';
};

export const getGrowthRateTagColor = (growthRate: string): string => {
  const growthColors: { [key: string]: string } = {
    'slow': 'bg-white text-red-700 border-red-200',
    'moderate': 'bg-white text-yellow-700 border-yellow-200',
    'fast': 'bg-white text-green-700 border-green-200',
    'rapid': 'bg-white text-emerald-700 border-emerald-200',
    'clumping': 'bg-white text-blue-700 border-blue-200',
    'spreading': 'bg-white text-purple-700 border-purple-200'
  };
  
  const normalizedRate = growthRate.toLowerCase();
  return growthColors[normalizedRate] || 'bg-white text-gray-700 border-gray-200';
};

export const getMaintenanceTagColor = (maintenance: string): string => {
  const maintenanceColors: { [key: string]: string } = {
    'low': 'bg-white text-green-700 border-green-200',
    'moderate': 'bg-white text-yellow-700 border-yellow-200',
    'high': 'bg-white text-red-700 border-red-200',
    'minimal': 'bg-white text-green-700 border-green-200',
    'average': 'bg-white text-yellow-700 border-yellow-200',
    'intensive': 'bg-white text-red-700 border-red-200'
  };
  
  const normalizedMaintenance = maintenance.toLowerCase();
  return maintenanceColors[normalizedMaintenance] || 'bg-white text-gray-700 border-gray-200';
};

export const getLifeCycleTagColor = (cycle: string): string => {
  const cycleColors: { [key: string]: string } = {
    'annual': 'bg-white text-orange-700 border-orange-200',
    'biennial': 'bg-white text-blue-700 border-blue-200',
    'perennial': 'bg-white text-purple-700 border-purple-200',
    'evergreen': 'bg-white text-green-700 border-green-200',
    'deciduous': 'bg-white text-amber-700 border-amber-200'
  };
  
  const normalizedCycle = cycle.toLowerCase();
  return cycleColors[normalizedCycle] || 'bg-white text-gray-700 border-gray-200';
};

export const getCareLevelTagColor = (careLevel: string): string => {
  const careLevelColors: { [key: string]: string } = {
    'easy': 'bg-white text-green-700 border-green-200',
    'moderate': 'bg-white text-yellow-700 border-yellow-200',
    'difficult': 'bg-white text-red-700 border-red-200',
    'beginner': 'bg-white text-green-700 border-green-200',
    'intermediate': 'bg-white text-yellow-700 border-yellow-200',
    'advanced': 'bg-white text-red-700 border-red-200',
    'expert': 'bg-white text-red-700 border-red-200'
  };
  
  const normalizedLevel = careLevel.toLowerCase();
  return careLevelColors[normalizedLevel] || 'bg-white text-gray-700 border-gray-200';
};

export const getSafetyTagColor = (safety: string): string => {
  const safetyColors: { [key: string]: string } = {
    'safe': 'bg-white text-green-700 border-green-200',
    'toxic': 'bg-white text-red-700 border-red-200',
    'poisonous': 'bg-white text-red-700 border-red-200',
    'mildly toxic': 'bg-white text-orange-700 border-orange-200',
    'non-toxic': 'bg-white text-green-700 border-green-200',
    'edible': 'bg-white text-blue-700 border-blue-200'
  };
  
  const normalizedSafety = safety.toLowerCase();
  return safetyColors[normalizedSafety] || 'bg-white text-gray-700 border-gray-200';
};

export const getGenericTagColor = (value: string, index: number = 0): string => {
  const colors = [
    'bg-white text-blue-700 border-blue-200',
    'bg-white text-purple-700 border-purple-200',
    'bg-white text-pink-700 border-pink-200',
    'bg-white text-indigo-700 border-indigo-200',
    'bg-white text-teal-700 border-teal-200',
    'bg-white text-cyan-700 border-cyan-200'
  ];
  
  return colors[index % colors.length];
};

// Helper function to create colored badge props
export const getColoredBadgeProps = (value: string, type: 'type' | 'growth_rate' | 'maintenance' | 'life_cycle' | 'care_level' | 'safety' | 'generic', index?: number) => {
  let colorClass = '';
  
  switch (type) {
    case 'type':
      colorClass = getTypeTagColor(value);
      break;
    case 'growth_rate':
      colorClass = getGrowthRateTagColor(value);
      break;
    case 'maintenance':
      colorClass = getMaintenanceTagColor(value);
      break;
    case 'life_cycle':
      colorClass = getLifeCycleTagColor(value);
      break;
    case 'care_level':
      colorClass = getCareLevelTagColor(value);
      break;
    case 'safety':
      colorClass = getSafetyTagColor(value);
      break;
    case 'generic':
    default:
      colorClass = getGenericTagColor(value, index || 0);
      break;
  }
  
  return {
    className: `${colorClass} border font-medium`,
    variant: 'outline' as const
  };
};