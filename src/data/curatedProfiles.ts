import { SeasonOption, getSeasonOptionsForUser } from "@/utils/seasonUtils";

export interface CuratedProfile {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'curated' | 'user';
  settings: {
    selectedSpaces: string[];
    selectedPlantTypes: string[];
    selectedSeasons: string[];
    indoorOutdoor: 'both' | 'indoor' | 'outdoor';
    difficulty?: string[];
    characteristics?: string[];
  };
  isLocationBased?: boolean;
  isSeasonBased?: boolean;
}

export const getCuratedProfiles = (gardenLocation?: any, userSpaces?: any[]): CuratedProfile[] => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1; // 1-12
  const seasonOptions = getSeasonOptionsForUser(gardenLocation);
  
  // Determine current season
  const getCurrentSeason = (): string => {
    const hemisphere = gardenLocation?.latitude >= 0 ? 'northern' : 'southern';
    if (hemisphere === 'northern') {
      if (currentMonth >= 3 && currentMonth <= 5) return 'spring';
      if (currentMonth >= 6 && currentMonth <= 8) return 'summer';
      if (currentMonth >= 9 && currentMonth <= 11) return 'fall';
      return 'winter';
    } else {
      if (currentMonth >= 9 && currentMonth <= 11) return 'spring';
      if (currentMonth >= 12 || currentMonth <= 2) return 'summer';
      if (currentMonth >= 3 && currentMonth <= 5) return 'fall';
      return 'winter';
    }
  };

  const currentSeason = getCurrentSeason();

  return [
    {
      id: 'plant-now',
      name: 'Plant Now',
      description: `Perfect plants for ${currentSeason} planting`,
      icon: '⏰',
      category: 'curated',
      isSeasonBased: true,
      isLocationBased: true,
      settings: {
        selectedSpaces: [],
        selectedPlantTypes: ['vegetable', 'herb', 'flower'],
        selectedSeasons: [currentSeason],
        indoorOutdoor: 'both'
      }
    },
    {
      id: 'beginner-friendly',
      name: 'Beginner Friendly',
      description: 'Easy-care plants perfect for new gardeners',
      icon: '🌱',
      category: 'curated',
      settings: {
        selectedSpaces: [],
        selectedPlantTypes: ['houseplant', 'herb', 'succulent'],
        selectedSeasons: [],
        indoorOutdoor: 'both',
        difficulty: ['easy']
      }
    },
    {
      id: 'indoor-garden',
      name: 'Indoor Garden',
      description: 'Perfect houseplants and container growing',
      icon: '🏠',
      category: 'curated',
      settings: {
        selectedSpaces: [],
        selectedPlantTypes: ['houseplant', 'herb', 'succulent'],
        selectedSeasons: [],
        indoorOutdoor: 'indoor'
      }
    },
    {
      id: 'outdoor-seasonal',
      name: 'Outdoor Seasonal',
      description: `Garden plants for ${currentSeason}`,
      icon: '🌿',
      category: 'curated',
      isSeasonBased: true,
      settings: {
        selectedSpaces: [],
        selectedPlantTypes: ['vegetable', 'flower', 'tree', 'shrub'],
        selectedSeasons: [currentSeason],
        indoorOutdoor: 'outdoor'
      }
    },
    {
      id: 'herb-garden',
      name: 'Herb Garden',
      description: 'Culinary and medicinal herbs',
      icon: '🌿',
      category: 'curated',
      settings: {
        selectedSpaces: [],
        selectedPlantTypes: ['herb'],
        selectedSeasons: [],
        indoorOutdoor: 'both'
      }
    },
    {
      id: 'flower-power',
      name: 'Flower Power',
      description: 'Colorful flowering plants',
      icon: '🌸',
      category: 'curated',
      settings: {
        selectedSpaces: [],
        selectedPlantTypes: ['flower', 'flowering_tree'],
        selectedSeasons: [],
        indoorOutdoor: 'both'
      }
    },
    {
      id: 'edible-garden',
      name: 'Edible Garden',
      description: 'Vegetables, fruits, and edible plants',
      icon: '🥕',
      category: 'curated',
      settings: {
        selectedSpaces: [],
        selectedPlantTypes: ['vegetable', 'fruit', 'herb'],
        selectedSeasons: [],
        indoorOutdoor: 'both'
      }
    },
    {
      id: 'low-maintenance',
      name: 'Low Maintenance',
      description: 'Drought-tolerant and easy-care plants',
      icon: '🌵',
      category: 'curated',
      settings: {
        selectedSpaces: [],
        selectedPlantTypes: ['succulent', 'cactus', 'native'],
        selectedSeasons: [],
        indoorOutdoor: 'both',
        characteristics: ['drought_tolerant', 'low_water']
      }
    },
    {
      id: 'air-purifiers',
      name: 'Air Purifiers',
      description: 'Plants that improve indoor air quality',
      icon: '💨',
      category: 'curated',
      settings: {
        selectedSpaces: [],
        selectedPlantTypes: ['houseplant'],
        selectedSeasons: [],
        indoorOutdoor: 'indoor',
        characteristics: ['air_purifying']
      }
    },
    {
      id: 'pollinator-garden',
      name: 'Pollinator Garden',
      description: 'Plants that attract bees and butterflies',
      icon: '🦋',
      category: 'curated',
      settings: {
        selectedSpaces: [],
        selectedPlantTypes: ['flower', 'herb', 'native'],
        selectedSeasons: [],
        indoorOutdoor: 'outdoor',
        characteristics: ['pollinator_friendly']
      }
    }
  ];
};

export const getProfileRecommendations = (
  userSpaces: any[], 
  gardenLocation: any,
  recentlyUsedProfiles: string[] = []
): CuratedProfile[] => {
  const allProfiles = getCuratedProfiles(gardenLocation, userSpaces);
  
  // Filter out recently used profiles for diversity
  const recommendations = allProfiles.filter(profile => 
    !recentlyUsedProfiles.includes(profile.id)
  );
  
  // Prioritize seasonal and location-based profiles
  return recommendations
    .sort((a, b) => {
      const aScore = (a.isSeasonBased ? 2 : 0) + (a.isLocationBased ? 1 : 0);
      const bScore = (b.isSeasonBased ? 2 : 0) + (b.isLocationBased ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 6); // Return top 6 recommendations
};