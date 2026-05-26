// Utility to organize and categorize all tb_plants properties for display
export interface PlantPropertySection {
  sectionName: string;
  properties: PlantProperty[];
}

export interface PlantProperty {
  key: string;
  label: string;
  value: any;
  type: 'text' | 'array' | 'boolean' | 'number' | 'range';
  icon?: string;
  category: 'spotlight' | 'critical' | 'care' | 'environment' | 'growth' | 'safety' | 'advanced';
}

// Complete mapping of all 70 tb_plants properties
export const PLANT_PROPERTY_CONFIG: Record<string, Omit<PlantProperty, 'value'>> = {
  // Spotlight section - Fun and engaging info
  fun_facts: { key: 'fun_facts', label: 'Fun Facts', type: 'array', icon: '✨', category: 'spotlight' },
  common_name: { key: 'common_name', label: 'Common Name', type: 'text', icon: '🌿', category: 'spotlight' },
  other_names: { key: 'other_names', label: 'Other Names', type: 'array', icon: '📝', category: 'spotlight' },
  plant_category: { key: 'plant_category', label: 'Plant Category', type: 'text', icon: '🏷️', category: 'spotlight' },
  native_to: { key: 'native_to', label: 'Native To', type: 'text', icon: '🌍', category: 'spotlight' },
  lifecycle_category: { key: 'lifecycle_category', label: 'Lifecycle', type: 'text', icon: '🔄', category: 'spotlight' },

  // Critical safety information
  toxicity_pets: { key: 'toxicity_pets', label: 'Pet Safety', type: 'text', icon: '🐕', category: 'safety' },
  toxicity_humans: { key: 'toxicity_humans', label: 'Human Safety', type: 'text', icon: '👤', category: 'safety' },
  toxicity_notes: { key: 'toxicity_notes', label: 'Safety Notes', type: 'text', icon: '⚠️', category: 'safety' },

  // Care section - Essential growing information
  light_preferred: { key: 'light_preferred', label: 'Preferred Light', type: 'text', icon: '☀️', category: 'care' },
  light_tolerable: { key: 'light_tolerable', label: 'Tolerable Light', type: 'text', icon: '🌤️', category: 'care' },
  light_avoid: { key: 'light_avoid', label: 'Avoid Light', type: 'text', icon: '🌑', category: 'care' },
  light_hours_optimal: { key: 'light_hours_optimal', label: 'Optimal Light Hours', type: 'text', icon: '⏰', category: 'care' },
  light_hours_minimum: { key: 'light_hours_minimum', label: 'Minimum Light Hours', type: 'text', icon: '⏱️', category: 'care' },
  when_to_water: { key: 'when_to_water', label: 'When to Water', type: 'text', icon: '💧', category: 'care' },
  water_avoid: { key: 'water_avoid', label: 'Watering to Avoid', type: 'text', icon: '🚫', category: 'care' },
  
  // Fertilizer care
  fertilizer_suitable_types_vegetative_growth: { key: 'fertilizer_suitable_types_vegetative_growth', label: 'Fertilizer (Vegetative)', type: 'text', icon: '🌱', category: 'care' },
  fertilizer_frequency_vegetative_growth: { key: 'fertilizer_frequency_vegetative_growth', label: 'Fertilizer Frequency (Vegetative)', type: 'text', icon: '📅', category: 'care' },
  fertilizer_suitable_types_flowering_fruiting: { key: 'fertilizer_suitable_types_flowering_fruiting', label: 'Fertilizer (Flowering)', type: 'text', icon: '🌸', category: 'care' },
  fertilizer_frequency_flowering_fruiting: { key: 'fertilizer_frequency_flowering_fruiting', label: 'Fertilizer Frequency (Flowering)', type: 'text', icon: '📅', category: 'care' },
  fertilizer_suitable_types_dormancy: { key: 'fertilizer_suitable_types_dormancy', label: 'Fertilizer (Dormancy)', type: 'text', icon: '😴', category: 'care' },
  fertilizer_frequency_dormancy: { key: 'fertilizer_frequency_dormancy', label: 'Fertilizer Frequency (Dormancy)', type: 'text', icon: '📅', category: 'care' },
  fertilizer_avoid: { key: 'fertilizer_avoid', label: 'Fertilizer to Avoid', type: 'text', icon: '❌', category: 'care' },

  // Environment section
  temperature_min_celsius: { key: 'temperature_min_celsius', label: 'Min Temperature (°C)', type: 'text', icon: '🌡️', category: 'environment' },
  temperature_max_celsius: { key: 'temperature_max_celsius', label: 'Max Temperature (°C)', type: 'text', icon: '🌡️', category: 'environment' },
  humidity_ideal_range: { key: 'humidity_ideal_range', label: 'Ideal Humidity', type: 'text', icon: '💨', category: 'environment' },
  wind_tolerance: { key: 'wind_tolerance', label: 'Wind Tolerance', type: 'text', icon: '💨', category: 'environment' },
  drought_tolerance: { key: 'drought_tolerance', label: 'Drought Tolerance', type: 'text', icon: '🏜️', category: 'environment' },
  indoor_outdoor_suitability: { key: 'indoor_outdoor_suitability', label: 'Indoor/Outdoor Suitability', type: 'text', icon: '🏠', category: 'environment' },
  hardiness_zone_min: { key: 'hardiness_zone_min', label: 'Min Hardiness Zone', type: 'number', icon: '❄️', category: 'environment' },
  hardiness_zone_max: { key: 'hardiness_zone_max', label: 'Max Hardiness Zone', type: 'number', icon: '❄️', category: 'environment' },

  // Soil requirements
  soil_type: { key: 'soil_type', label: 'Soil Type', type: 'text', icon: '🌱', category: 'environment' },
  soil_drainage: { key: 'soil_drainage', label: 'Soil Drainage', type: 'text', icon: '💧', category: 'environment' },
  soil_ph: { key: 'soil_ph', label: 'Soil pH', type: 'text', icon: '🧪', category: 'environment' },

  // Growth section - Lifecycle and development
  vegetative_growth_period: { key: 'vegetative_growth_period', label: 'Vegetative Growth Period', type: 'text', icon: '🌱', category: 'growth' },
  flowering_fruiting_period: { key: 'flowering_fruiting_period', label: 'Flowering/Fruiting Period', type: 'text', icon: '🌸', category: 'growth' },
  dormant_period: { key: 'dormant_period', label: 'Dormant Period', type: 'text', icon: '😴', category: 'growth' },
  
  // Lifecycle timing
  seed_to_germination_weeks: { key: 'seed_to_germination_weeks', label: 'Seed to Germination (weeks)', type: 'text', icon: '🌱', category: 'growth' },
  germination_to_seedling_weeks: { key: 'germination_to_seedling_weeks', label: 'Germination to Seedling (weeks)', type: 'text', icon: '🌿', category: 'growth' },
  seedling_to_juvenile_months: { key: 'seedling_to_juvenile_months', label: 'Seedling to Juvenile (months)', type: 'text', icon: '🌿', category: 'growth' },
  juvenile_to_adult_vegetative_months: { key: 'juvenile_to_adult_vegetative_months', label: 'Juvenile to Adult (months)', type: 'text', icon: '🌳', category: 'growth' },
  adult_vegetative_to_budding_months: { key: 'adult_vegetative_to_budding_months', label: 'Adult to Budding (months)', type: 'text', icon: '🌸', category: 'growth' },
  budding_to_flowering_months: { key: 'budding_to_flowering_months', label: 'Budding to Flowering (months)', type: 'text', icon: '🌺', category: 'growth' },
  flowering_to_fruit_set_months: { key: 'flowering_to_fruit_set_months', label: 'Flowering to Fruit Set (months)', type: 'text', icon: '🍎', category: 'growth' },
  fruit_set_to_ripening_months: { key: 'fruit_set_to_ripening_months', label: 'Fruit Set to Ripening (months)', type: 'text', icon: '🍇', category: 'growth' },
  ripening_to_maturity_months: { key: 'ripening_to_maturity_months', label: 'Ripening to Maturity (months)', type: 'text', icon: '🍊', category: 'growth' },
  total_lifecycle_months: { key: 'total_lifecycle_months', label: 'Total Lifecycle (months)', type: 'text', icon: '⏳', category: 'growth' },

  // Physical characteristics
  mature_height_cm: { key: 'mature_height_cm', label: 'Mature Height (cm)', type: 'text', icon: '📏', category: 'growth' },
  mature_width_cm: { key: 'mature_width_cm', label: 'Mature Width (cm)', type: 'text', icon: '📐', category: 'growth' },
  growth_habit: { key: 'growth_habit', label: 'Growth Habit', type: 'text', icon: '🌿', category: 'growth' },
  root_type: { key: 'root_type', label: 'Root Type', type: 'text', icon: '🌿', category: 'growth' },

  // Pruning care
  pruning_vegetative_growth: { key: 'pruning_vegetative_growth', label: 'Pruning (Vegetative)', type: 'text', icon: '✂️', category: 'care' },
  pruning_flowering_fruiting: { key: 'pruning_flowering_fruiting', label: 'Pruning (Flowering)', type: 'text', icon: '✂️', category: 'care' },
  pruning_dormancy: { key: 'pruning_dormancy', label: 'Pruning (Dormancy)', type: 'text', icon: '✂️', category: 'care' },
  pruning_avoid: { key: 'pruning_avoid', label: 'Pruning to Avoid', type: 'text', icon: '🚫', category: 'care' },
  pruning_tips: { key: 'pruning_tips', label: 'Pruning Tips', type: 'text', icon: '💡', category: 'care' },

  // Planting and harvest timing
  planting_seeds_timing: { key: 'planting_seeds_timing', label: 'Seed Planting Timing', type: 'text', icon: '🌱', category: 'care' },
  planting_seedlings_timing: { key: 'planting_seedlings_timing', label: 'Seedling Planting Timing', type: 'text', icon: '🌿', category: 'care' },
  planting_mature_timing: { key: 'planting_mature_timing', label: 'Mature Plant Timing', type: 'text', icon: '🌳', category: 'care' },
  harvest_timing_by_season: { key: 'harvest_timing_by_season', label: 'Harvest Timing', type: 'text', icon: '🗓️', category: 'care' },

  // Advanced botanical information
  scientific_name: { key: 'scientific_name', label: 'Scientific Name', type: 'text', icon: '🔬', category: 'advanced' },
  special_care_notes: { key: 'special_care_notes', label: 'Special Care Notes', type: 'text', icon: '📝', category: 'advanced' },
  companion_plants: { key: 'companion_plants', label: 'Companion Plants', type: 'array', icon: '🤝', category: 'advanced' },
  pest_resistance: { key: 'pest_resistance', label: 'Pest Resistance', type: 'text', icon: '🛡️', category: 'advanced' },
  disease_resistance: { key: 'disease_resistance', label: 'Disease Resistance', type: 'text', icon: '🛡️', category: 'advanced' },
  propagation_methods: { key: 'propagation_methods', label: 'Propagation Methods', type: 'array', icon: '🌱', category: 'advanced' },
  container_suitable: { key: 'container_suitable', label: 'Container Suitable', type: 'text', icon: '🪴', category: 'advanced' },
  staking_support_needs: { key: 'staking_support_needs', label: 'Staking Support Needs', type: 'text', icon: '🏗️', category: 'advanced' },
};

/**
 * Recursively flatten nested arrays
 * Handles cases where database has arrays within arrays
 */
const flattenArray = (value: any): any[] => {
  if (!Array.isArray(value)) return [value];
  
  const result: any[] = [];
  for (const item of value) {
    if (Array.isArray(item)) {
      // Recursively flatten nested arrays
      result.push(...flattenArray(item));
    } else {
      result.push(item);
    }
  }
  return result;
};

/**
 * Remove leading/trailing quotes from a string
 */
const stripWrappingQuotes = (s: string): string => {
  return s.replace(/^["']|["']$/g, '').trim();
};

/**
 * Remove bracket artifacts from edge items
 */
const stripEdgeArtifacts = (s: string, isFirst: boolean, isLast: boolean): string => {
  let result = s;
  if (isFirst) result = result.replace(/^\[["']?/, '');
  if (isLast) result = result.replace(/["']?\]$/, '');
  return stripWrappingQuotes(result);
};

/**
 * Parse stringified array format like "['item1', 'item2']"
 */
const parseStringifiedArray = (input: string): string[] | null => {
  if (typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed.startsWith('[') || !trimmed.endsWith(']')) return null;
  
  const inner = trimmed.slice(1, -1);
  if (!inner) return [];
  
  const parts = inner.split(/,\s*/).map(s => stripWrappingQuotes(s));
  return parts.filter(s => s.length > 0);
};

/**
 * Check if array parts need rejoining (contain artifacts)
 */
const needsRejoin = (parts: string[]): boolean => {
  return parts.some(part => 
    part.includes('[') || 
    part.includes(']') || 
    part.startsWith('"') || 
    part.startsWith("'") ||
    part.endsWith('"') || 
    part.endsWith("'")
  );
};

/**
 * Rejoin sentence fragments that were incorrectly split
 */
const rejoinSentenceFragments = (parts: string[]): string[] => {
  const result: string[] = [];
  let current = '';
  
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i].trim();
    if (!part) continue;
    
    current += (current ? ' ' : '') + part;
    
    // Check if this completes a sentence
    const endsWithTerminal = /[.!?…]['"]?$/.test(current);
    const isLastPart = i === parts.length - 1;
    
    if (endsWithTerminal || isLastPart) {
      // Collapse multiple spaces and add to result
      result.push(current.replace(/\s+/g, ' ').trim());
      current = '';
    }
  }
  
  if (current) {
    result.push(current.replace(/\s+/g, ' ').trim());
  }
  
  return result;
};

/**
 * Process plant facts array to merge fragmented sentences.
 * Rule: If a string (from 2nd position onwards) starts with a lowercase letter,
 * it's considered a continuation of the previous fact and should be merged.
 */
export const processPlantFacts = (rawFacts: string[]): string[] => {
  if (!Array.isArray(rawFacts) || rawFacts.length === 0) {
    return [];
  }

  const result: string[] = [];
  
  for (let i = 0; i < rawFacts.length; i++) {
    const fact = rawFacts[i].trim();
    if (!fact) continue;
    
    // Get the first character
    const firstChar = fact.charAt(0);
    
    // Check if this starts with a lowercase letter (continuation)
    const isLowercase = firstChar >= 'a' && firstChar <= 'z';
    
    if (i > 0 && isLowercase && result.length > 0) {
      // Merge with the previous fact
      result[result.length - 1] = result[result.length - 1] + ' ' + fact;
    } else {
      // Start a new fact
      result.push(fact);
    }
  }
  
  return result;
};

/**
 * Normalize array strings - main processing function
 * @param arrIn - Input array to normalize
 * @param isFactsArray - If true, applies fragment merging for plant facts
 */
const normalizeArrayStrings = (arrIn: any[], isFactsArray: boolean = false): string[] => {
  // Handle stringified array format
  if (arrIn.length === 1 && typeof arrIn[0] === 'string') {
    const parsed = parseStringifiedArray(arrIn[0]);
    if (parsed) {
      arrIn = parsed;
    }
  }
  
  // Strip edge artifacts
  const cleaned = arrIn.map((item, idx) => {
    const str = String(item);
    return stripEdgeArtifacts(str, idx === 0, idx === arrIn.length - 1);
  }).filter(s => s.length > 0);
  
  // Rejoin sentence fragments if needed
  let processed = needsRejoin(cleaned) ? rejoinSentenceFragments(cleaned) : cleaned;
  
  // Apply fragment merging for facts arrays (lowercase start = continuation)
  if (isFactsArray) {
    processed = processPlantFacts(processed);
  }
  
  // Final cleanup
  return processed.map(s => s.replace(/\s+/g, ' ').trim());
};

export const organizePlantData = (tbPlantData: any): PlantPropertySection[] => {
  if (!tbPlantData) return [];

  const sections: PlantPropertySection[] = [
    { sectionName: 'Plant Spotlight', properties: [] },
    { sectionName: 'Safety Information', properties: [] },
    { sectionName: 'Essential Care', properties: [] },
    { sectionName: 'Environment & Soil', properties: [] },
    { sectionName: 'Growth & Development', properties: [] },
    { sectionName: 'Advanced Information', properties: [] },
  ];

  // Process each property and organize into sections
  Object.entries(PLANT_PROPERTY_CONFIG).forEach(([key, config]) => {
    const value = tbPlantData[key];
    
    // Only include properties that have data
    if (value !== null && value !== undefined && value !== '' && 
        !(Array.isArray(value) && value.length === 0)) {
      
      // Process array-type properties with normalization
      // Pass isFactsArray flag for fun_facts to enable fragment merging
      const isFactsArray = key === 'fun_facts';
      const processedValue = config.type === 'array'
        ? Array.isArray(value)
          ? normalizeArrayStrings(flattenArray(value), isFactsArray)
          : typeof value === 'string'
            ? (() => {
                const parsed = parseStringifiedArray(value);
                return parsed ? normalizeArrayStrings(parsed, isFactsArray) : [value];
              })()
            : []
        : value;

      const property: PlantProperty = {
        ...config,
        value: processedValue
      };

      // Add to appropriate section
      switch (config.category) {
        case 'spotlight':
          sections[0].properties.push(property);
          break;
        case 'safety':
          sections[1].properties.push(property);
          break;
        case 'care':
          sections[2].properties.push(property);
          break;
        case 'environment':
          sections[3].properties.push(property);
          break;
        case 'growth':
          sections[4].properties.push(property);
          break;
        case 'advanced':
          sections[5].properties.push(property);
          break;
      }
    }
  });

  // Filter out empty sections
  return sections.filter(section => section.properties.length > 0);
};

export const formatPropertyValue = (property: PlantProperty): string => {
  const { value, type } = property;
  
  if (value === null || value === undefined) return 'Not available';
  
  switch (type) {
    case 'array':
      return Array.isArray(value) ? value.join(', ') : String(value);
    case 'boolean':
      return value ? 'Yes' : 'No';
    case 'number':
      return String(value);
    case 'range':
      // Handle range values like "6.0-7.5"
      return String(value);
    case 'text':
    default:
      return String(value);
  }
};