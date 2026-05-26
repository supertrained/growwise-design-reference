import { PlantSpeciesDetails } from './plantDetailsService';
import { Plant } from '@/types';

interface PlantLibraryData {
  id?: number;
  common_name?: string;
  scientific_name?: string;
  description?: string;
  type?: string;
  cycle?: string;
  growth_rate?: string;
  maintenance?: string;
  care_level?: string;
  sunlight?: string[];
  watering?: string;
  watering_general_benchmark?: {
    value: string;
    unit: string;
  };
  xWateringQuality?: string[];
  xWateringPeriod?: string[];
  xWateringPhLevel?: {
    min: number;
    max: number;
  };
  xWateringBasedTemperature?: {
    min: number;
    max: number;
    unit: string;
  };
  xSunlightDuration?: {
    min: number;
    max: number;
    unit: string;
  };
  soil?: string[];
  pruning_month?: string[];
  pruning_count?: {
    amount: number;
    interval: string;
  };
  hardiness?: {
    min: number;
    max: number;
  };
  plant_anatomy?: Array<{
    part: string;
    color: string[];
  }>;
  leaf?: boolean;
  flowers?: boolean;
  fruits?: boolean;
  cones?: boolean;
  edible_fruit?: boolean;
  edible_leaf?: boolean;
  poisonous_to_humans?: boolean;
  poisonous_to_pets?: boolean;
  thorny?: boolean;
  indoor?: boolean;
  medicinal?: boolean;
  cuisine?: boolean;
  drought_tolerant?: boolean;
  salt_tolerant?: boolean;
  rare?: boolean;
  invasive?: boolean;
  tropical?: boolean;
  attracts?: string[];
  propagation?: string[];
  flowering_season?: string[];
  fruiting_season?: string[];
  harvest_season?: string[];
  harvest_method?: string;
  seeds?: number;
  pest_susceptibility?: string;
  default_image?: {
    original_url?: string;
    regular_url?: string;
    medium_url?: string;
    small_url?: string;
    thumbnail?: string;
  };
  other_images?: Array<{
    original_url?: string;
    regular_url?: string;
    medium_url?: string;
    small_url?: string;
    thumbnail?: string;
  }>;
  dimensions?: {
    min_value?: number;
    max_value?: number;
    unit?: string;
  };
  family?: string;
  origin?: string | string[];
  other_name?: string | string[];
  preferences?: any;
}

export class PlantLibraryDataService {
  /**
   * Transform plant_library.plant_data to PlantSpeciesDetails structure
   */
  transformPlantLibraryData(plant: Plant): PlantSpeciesDetails | null {
    const libraryData = plant.plant_library?.plant_data as PlantLibraryData;
    if (!libraryData || !plant.plant_library) {
      return null;
    }

    
    return {
      id: libraryData.id || parseInt(plant.plant_library.api_plant_id || '0') || 0,
      common_name: plant.plant_library.common_name || plant.plant_name,
      scientific_name: plant.plant_library.scientific_name || plant.scientific_name,
      other_name: this.normalizeArray(libraryData.other_name) || plant.plant_library.other_names || [],
      family: libraryData.family || '',
      origin: this.normalizeArray(libraryData.origin) || [],
      type: this.capitalizeFirst(libraryData.type) || '',
      description: libraryData.description || '',
      dimensions: {
        min_value: libraryData.dimensions?.min_value || 0,
        max_value: libraryData.dimensions?.max_value || 0,
        unit: libraryData.dimensions?.unit || 'cm'
      },
      cycle: this.capitalizeFirst(libraryData.cycle || plant.plant_library.cycle) || '',
      growth_rate: this.capitalizeFirst(libraryData.growth_rate) || '',
      maintenance: this.capitalizeFirst(libraryData.maintenance) || '',
      care_level: this.capitalizeFirst(libraryData.care_level) || '',
      sunlight: libraryData.sunlight || plant.plant_library.sunlight || [],
      watering: this.capitalizeFirst(libraryData.watering || plant.plant_library.watering) || '',
      watering_general_benchmark: libraryData.watering_general_benchmark || { value: '', unit: '' },
      xWateringQuality: libraryData.xWateringQuality || [],
      xWateringPeriod: libraryData.xWateringPeriod || [],
      xWateringPhLevel: libraryData.xWateringPhLevel || { min: 0, max: 0 },
      xWateringBasedTemperature: libraryData.xWateringBasedTemperature ? {
        min: libraryData.xWateringBasedTemperature.min || 0,
        max: libraryData.xWateringBasedTemperature.max || 0,
        unit: libraryData.xWateringBasedTemperature.unit || 'celsius'
      } : { min: 0, max: 0, unit: 'celsius' },
      xSunlightDuration: libraryData.xSunlightDuration ? {
        min: libraryData.xSunlightDuration.min || 0,
        max: libraryData.xSunlightDuration.max || 0,
        unit: libraryData.xSunlightDuration.unit || 'hours'
      } : { min: 0, max: 0, unit: 'hours' },
      soil: libraryData.soil || [],
      pruning_month: libraryData.pruning_month || [],
      pruning_count: libraryData.pruning_count || { amount: 0, interval: '' },
      hardiness: libraryData.hardiness || { min: 0, max: 0 },
      plant_anatomy: libraryData.plant_anatomy || [],
      leaf: libraryData.leaf ?? false,
      flowers: libraryData.flowers ?? false,
      fruits: libraryData.fruits ?? false,
      cones: libraryData.cones ?? false,
      edible_fruit: libraryData.edible_fruit ?? false,
      edible_leaf: libraryData.edible_leaf ?? false,
      poisonous_to_humans: libraryData.poisonous_to_humans ?? false,
      poisonous_to_pets: libraryData.poisonous_to_pets ?? false,
      thorny: libraryData.thorny ?? false,
      indoor: libraryData.indoor ?? false,
      medicinal: libraryData.medicinal ?? false,
      cuisine: libraryData.cuisine ?? false,
      drought_tolerant: libraryData.drought_tolerant ?? false,
      salt_tolerant: libraryData.salt_tolerant ?? false,
      rare: libraryData.rare ?? false,
      invasive: libraryData.invasive ?? false,
      tropical: libraryData.tropical ?? false,
      attracts: libraryData.attracts || [],
      propagation: libraryData.propagation || [],
      flowering_season: this.normalizeArray(libraryData.flowering_season) || [],
      fruiting_season: this.normalizeArray(libraryData.fruiting_season) || [],
      harvest_season: this.normalizeArray(libraryData.harvest_season) || [],
      harvest_method: libraryData.harvest_method || '',
      seeds: libraryData.seeds || 0,
      pest_susceptibility: this.normalizeArray(libraryData.pest_susceptibility) || [],
      image_url: libraryData.default_image?.original_url || plant.plant_library.image_url || '',
      other_images: (libraryData.other_images || []).map(img => img.original_url || '').filter(Boolean),
      default_image: libraryData.default_image ? {
        original_url: libraryData.default_image.original_url || '',
        regular_url: libraryData.default_image.regular_url,
        medium_url: libraryData.default_image.medium_url,
        small_url: libraryData.default_image.small_url,
        thumbnail: libraryData.default_image.thumbnail
      } : undefined,
      preferences: libraryData.preferences,
      raw_data: libraryData
    };
  }

  /**
   * Check if plant library data has substantial information
   */
  hasRichData(plant: Plant): boolean {
    const libraryData = plant.plant_library?.plant_data as PlantLibraryData;
    if (!libraryData) return false;

    
    // Check for presence of detailed information across multiple categories
    const hasDescription = !!libraryData.description;
    const hasPhysicalInfo = !!(libraryData.plant_anatomy?.length || libraryData.dimensions?.min_value || libraryData.dimensions?.max_value);
    const hasCareInfo = !!(libraryData.watering_general_benchmark?.value || libraryData.pruning_month?.length || libraryData.watering);
    const hasEcologyInfo = !!(libraryData.soil?.length || libraryData.hardiness?.min || libraryData.hardiness?.max || libraryData.sunlight?.length);
    const hasSafetyInfo = libraryData.poisonous_to_humans !== undefined || libraryData.poisonous_to_pets !== undefined || libraryData.indoor !== undefined;
    const hasAdvancedInfo = !!(libraryData.propagation?.length || libraryData.attracts?.length || libraryData.flowering_season?.length);

    
    // Consider data "rich" if it has any substantial information
    const categoryCount = [hasPhysicalInfo, hasCareInfo, hasEcologyInfo, hasSafetyInfo, hasAdvancedInfo].filter(Boolean).length;
    const isRich = hasDescription || categoryCount >= 1;
    
        return isRich;
  }

  /**
   * Get formatted plant images
   */
  getPlantImages(plant: Plant): { primary: string; gallery: string[] } {
    const libraryData = plant.plant_library?.plant_data as PlantLibraryData;
    
    const primary = libraryData?.default_image?.original_url || 
                   plant.plant_library?.image_url || 
                   plant.custom_image_url || 
                   '';

    const gallery = (libraryData?.other_images || [])
      .map(img => img.original_url || '')
      .filter(Boolean);

    return { primary, gallery };
  }

  /**
   * Format display values with proper capitalization
   */
  private capitalizeFirst(value?: string): string {
    if (!value) return '';
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  }

  /**
   * Normalize array values (handle string | string[] cases)
   */
  private normalizeArray(value?: string | string[]): string[] {
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
  }

  /**
   * Format dimensions for display
   */
  formatDimensions(dimensions?: { min_value?: number; max_value?: number; unit?: string }): string | null {
    if (!dimensions || (!dimensions.min_value && !dimensions.max_value)) return null;
    
    const { min_value, max_value, unit = 'cm' } = dimensions;
    
    if (min_value && max_value && min_value !== max_value) {
      return `${min_value} - ${max_value} ${unit}`;
    } else if (min_value) {
      return `${min_value} ${unit}`;
    } else if (max_value) {
      return `${max_value} ${unit}`;
    }
    
    return null;
  }

  /**
   * Format watering frequency for display
   */
  formatWateringFrequency(benchmark?: { value: string; unit: string }): string | null {
    if (!benchmark?.value || !benchmark?.unit) return null;
    return `Every ${benchmark.value} ${benchmark.unit}`;
  }
}

export const plantLibraryDataService = new PlantLibraryDataService();