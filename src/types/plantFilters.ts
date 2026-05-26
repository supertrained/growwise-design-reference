export interface PlantFilters {
  plant_category?: string;
  watering?: string;
  light_tolerable?: string;
}

export interface PlantFilterOptions {
  plantCategories: string[];
  wateringOptions: string[];
  lightTolerableOptions: string[];
}

// Consolidated plant category mapping
export interface ConsolidatedCategory {
  displayName: string;
  filterKeywords: string[];
  description: string;
}

export const CONSOLIDATED_PLANT_CATEGORIES: ConsolidatedCategory[] = [
  {
    displayName: '🌿 Herbs & Forbs',
    filterKeywords: ['herb', 'forb', 'carnivorous'],
    description: 'Small non-woody plants, medicinal and culinary herbs'
  },
  {
    displayName: '🌳 Trees',
    filterKeywords: ['tree', 'conifer'],
    description: 'Large woody plants with single trunk'
  },
  {
    displayName: '🌸 Flowering Plants',
    filterKeywords: ['flower', 'flowering', 'ornamental'],
    description: 'Ornamental and decorative flowering plants'
  },
  {
    displayName: '🌿 Shrubs & Bushes',
    filterKeywords: ['shrub', 'bush', 'broadleaf evergreen'],
    description: 'Woody plants with multiple stems'
  },
  {
    displayName: '🍇 Vines & Climbers',
    filterKeywords: ['vine', 'climber', 'climbing'],
    description: 'Plants that climb or trail'
  },
  {
    displayName: '🌾 Grasses & Sedges',
    filterKeywords: ['grass', 'sedge', 'bamboo', 'cereal'],
    description: 'Grass-like plants and grains'
  },
  {
    displayName: '🌴 Ferns & Specialized',
    filterKeywords: ['fern', 'moss', 'bryophyte', 'epiphyte'],
    description: 'Spore-producing and epiphytic plants'
  },
  {
    displayName: '🌵 Succulents & Cacti',
    filterKeywords: ['succulent', 'cactus'],
    description: 'Water-storing plants'
  },
  {
    displayName: '💧 Aquatic Plants',
    filterKeywords: ['aquatic', 'bog', 'water plant', 'pond'],
    description: 'Plants that grow in or near water'
  },
  {
    displayName: '🌷 Bulbs & Tubers',
    filterKeywords: ['bulb', 'tuber', 'corm', 'rhizome'],
    description: 'Plants growing from underground storage organs'
  },
  {
    displayName: '🌴 Palms & Cycads',
    filterKeywords: ['palm', 'cycad'],
    description: 'Tropical palm-like plants'
  },
  {
    displayName: '🌺 Orchids',
    filterKeywords: ['orchid'],
    description: 'Exotic flowering orchids'
  }
];

export const PLANT_FILTER_OPTIONS: PlantFilterOptions = {
  plantCategories: CONSOLIDATED_PLANT_CATEGORIES.map(cat => cat.displayName),
  wateringOptions: [
    'Low',
    'Moderate',
    'Regular',
    'High'
  ],
  lightTolerableOptions: [
    'Full Sun',
    'Partial Sun/Shade',
    'Full Shade'
  ]
};

// Helper function to get filter keywords for a consolidated category
export const getCategoryFilterKeywords = (displayName: string): string[] => {
  const category = CONSOLIDATED_PLANT_CATEGORIES.find(cat => cat.displayName === displayName);
  return category ? category.filterKeywords : [];
};
