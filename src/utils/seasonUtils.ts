export interface SeasonOption {
  id: string;
  label: string;
  icon: string;
  months: string;
}

export type Hemisphere = 'northern' | 'southern';

/**
 * Determines hemisphere based on latitude
 */
export const getHemisphereFromLatitude = (latitude: number): Hemisphere => {
  return latitude >= 0 ? 'northern' : 'southern';
};

/**
 * Get seasonal months based on hemisphere
 */
export const getSeasonalMonths = (hemisphere: Hemisphere): SeasonOption[] => {
  if (hemisphere === 'southern') {
    return [
      { id: 'spring', label: 'Spring', icon: '🌱', months: 'Sep-Nov' },
      { id: 'summer', label: 'Summer', icon: '☀️', months: 'Dec-Feb' },
      { id: 'fall', label: 'Fall', icon: '🍂', months: 'Mar-May' },
      { id: 'winter', label: 'Winter', icon: '❄️', months: 'Jun-Aug' },
    ];
  }
  
  // Northern hemisphere (default)
  return [
    { id: 'spring', label: 'Spring', icon: '🌱', months: 'Mar-May' },
    { id: 'summer', label: 'Summer', icon: '☀️', months: 'Jun-Aug' },
    { id: 'fall', label: 'Fall', icon: '🍂', months: 'Sep-Nov' },
    { id: 'winter', label: 'Winter', icon: '❄️', months: 'Dec-Feb' },
  ];
};

/**
 * Get season options for user based on their garden location
 */
export const getSeasonOptionsForUser = (gardenLocation: any): SeasonOption[] => {
  if (!gardenLocation?.latitude) {
    // Default to Northern Hemisphere if no location data
    return getSeasonalMonths('northern');
  }
  
  const hemisphere = getHemisphereFromLatitude(gardenLocation.latitude);
  return getSeasonalMonths(hemisphere);
};