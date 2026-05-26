import { supabase } from '@/integrations/supabase/client';

export interface PlantSpeciesDetails {
  id: number;
  common_name: string;
  scientific_name: string;
  other_name: string[];
  family: string;
  origin: string[];
  type: string;
  description: string;
  dimensions: {
    min_value: number;
    max_value: number;
    unit: string;
  };
  cycle: string;
  growth_rate: string;
  maintenance: string;
  care_level: string;
  sunlight: string[];
  watering: string;
  watering_general_benchmark: {
    value: string;
    unit: string;
  };
  xWateringQuality: string[];
  xWateringPeriod: string[];
  xWateringPhLevel: {
    min: number;
    max: number;
  };
  xWateringBasedTemperature: {
    min: number;
    max: number;
    unit: string;
  };
  xSunlightDuration: {
    min: number;
    max: number;
    unit: string;
  };
  soil: string[];
  pruning_month: string[];
  pruning_count: {
    amount: number;
    interval: string;
  };
  hardiness: {
    min: number;
    max: number;
  };
  plant_anatomy: Array<{
    part: string;
    color: string[];
  }>;
  leaf: boolean;
  flowers: boolean;
  fruits: boolean;
  cones: boolean;
  edible_fruit: boolean;
  edible_leaf: boolean;
  poisonous_to_humans: boolean;
  poisonous_to_pets: boolean;
  thorny: boolean;
  indoor: boolean;
  medicinal: boolean;
  cuisine: boolean;
  drought_tolerant: boolean;
  salt_tolerant: boolean;
  rare: boolean;
  invasive: boolean;
  tropical: boolean;
  attracts: string[];
  propagation: string[];
  flowering_season: string[];
  fruiting_season: string[];
  harvest_season: string[];
  harvest_method: string;
  seeds: number;
  pest_susceptibility: string[];
  image_url: string;
  other_images: string[];
  default_image?: {
    original_url: string;
    regular_url?: string;
    medium_url?: string;
    small_url?: string;
    thumbnail?: string;
  };
  preferences?: any;
  raw_data?: any;
}

export interface PlantPreferences {
  light_requirements: {
    min_hours: number;
    max_hours: number;
    types: string[];
  };
  temperature: {
    optimal_min: number;
    optimal_max: number;
    tolerance_min: number;
    tolerance_max: number;
  };
  humidity: {
    optimal: number;
    min: number;
    max: number;
  };
  space_size: 'small' | 'medium' | 'large';
  indoor_suitable: boolean;
  outdoor_suitable: boolean;
  wind_tolerance: 'low' | 'medium' | 'high';
  drainage_needs: 'low' | 'moderate' | 'high';
  soil_types: string[];
  ph_range: {
    min: number;
    max: number;
    optimal: number;
  };
  nutrients: {
    nitrogen: 'low' | 'medium' | 'high';
    phosphorus: 'low' | 'medium' | 'high';
    potassium: 'low' | 'medium' | 'high';
  };
  watering_frequency: 'daily' | 'every_2_days' | 'weekly' | 'bi_weekly' | 'monthly';
  pruning: {
    frequency: 'never' | 'occasional' | 'regular' | 'frequent';
    timing: string[];
    methods: string[];
    tolerance: 'low' | 'medium' | 'high';
  };
}

class PlantDetailsService {
  private parseHumidityRange(humidityRange: string | null): { optimal: number; min: number; max: number } {
    if (!humidityRange) {
      return { optimal: 50, min: 40, max: 60 };
    }

    // Parse ranges like "30-50% (Moderate)" or "40-60%"
    const rangeMatch = humidityRange.match(/(\d+)-(\d+)%?/);
    if (rangeMatch) {
      const min = parseInt(rangeMatch[1], 10);
      const max = parseInt(rangeMatch[2], 10);
      const optimal = Math.round((min + max) / 2);
      return { optimal, min, max };
    }

    // Parse single values like "50%" or "moderate (50%)"
    const singleMatch = humidityRange.match(/(\d+)%?/);
    if (singleMatch) {
      const value = parseInt(singleMatch[1], 10);
      return { optimal: value, min: value - 10, max: value + 10 };
    }

    // Fallback defaults
    return { optimal: 50, min: 40, max: 60 };
  }

  async fetchPlantDetails(plantId: string): Promise<PlantSpeciesDetails> {
    try {
      // Fetch details from local tb_plants using the Perenual plant_id
      const numericId = parseInt(plantId, 10);
      const { data, error } = await supabase
        .from('tb_plants')
        .select('*')
        .eq('plant_id', numericId)
        .maybeSingle();

      if (error) throw error;
      if (!data) throw new Error('Plant details not found in local database');

      // Map tb_plants row to PlantSpeciesDetails (best-effort mapping)
      const sunlight: string[] = [data.light_preferred, data.light_tolerable]
        .filter(Boolean)
        .flatMap((s: string) => s.split(',').map((x: string) => x.trim()))
        .filter(Boolean);

      const otherImages: string[] = Array.isArray(data.fun_facts) ? [] : [];

      const details: PlantSpeciesDetails = {
        id: Number(data.plant_id),
        common_name: data.common_name || '',
        scientific_name: data.scientific_name || '',
        other_name: Array.isArray(data.other_names) ? data.other_names : [],
        family: data.plant_category || '',
        origin: data.native_to ? [data.native_to] : [],
        type: data.plant_category || '',
        description: data.special_care_notes || '',
        dimensions: {
          min_value: Number(parseFloat(data.mature_width_cm || '0')) || 0,
          max_value: Number(parseFloat(data.mature_height_cm || '0')) || 0,
          unit: 'cm',
        },
        cycle: data.lifecycle_category || '',
        growth_rate: data.growth_habit || '',
        maintenance: data.special_care_notes || '',
        care_level: data.special_care_notes || '',
        sunlight: sunlight.length ? sunlight : [],
        watering: data.when_to_water || '',
        watering_general_benchmark: { value: data.when_to_water || '', unit: '' },
        xWateringQuality: [],
        xWateringPeriod: [],
        xWateringPhLevel: {
          min: Number(parseFloat(data.soil_ph || '0')) || 0,
          max: Number(parseFloat(data.soil_ph || '0')) || 0,
        },
        xWateringBasedTemperature: {
          min: Number(parseFloat(data.temperature_min_celsius || '0')) || 0,
          max: Number(parseFloat(data.temperature_max_celsius || '0')) || 0,
          unit: 'celsius',
        },
        xSunlightDuration: {
          min: Number(parseFloat(data.light_hours_minimum || '0')) || 0,
          max: Number(parseFloat(data.light_hours_optimal || '0')) || 0,
          unit: 'hours',
        },
        soil: data.soil_type ? [data.soil_type] : [],
        pruning_month: [],
        pruning_count: { amount: 0, interval: 'seasonal' },
        hardiness: {
          min: Number(data.hardiness_zone_min) || 0,
          max: Number(data.hardiness_zone_max) || 0,
        },
        plant_anatomy: [],
        leaf: true,
        flowers: false,
        fruits: false,
        cones: false,
        edible_fruit: false,
        edible_leaf: false,
        poisonous_to_humans: data.toxicity_humans === 'toxic',
        poisonous_to_pets: data.toxicity_pets === 'toxic',
        thorny: false,
        indoor: (data.container_suitable || '').toLowerCase().includes('indoor'),
        medicinal: false,
        cuisine: false,
        drought_tolerant: (data.drought_tolerance || '').toLowerCase().includes('high'),
        salt_tolerant: false,
        rare: false,
        invasive: false,
        tropical: false,
        attracts: [],
        propagation: Array.isArray(data.propagation_methods) ? data.propagation_methods : [],
        flowering_season: [],
        fruiting_season: [],
        harvest_season: [],
        harvest_method: data.harvest_timing_by_season || '',
        seeds: 0,
        pest_susceptibility: [],
        image_url: data.default_image || '',
        other_images: otherImages,
        preferences: {
          light_requirements: {
            min_hours: Number(parseFloat(data.light_hours_minimum || '0')) || 0,
            max_hours: Number(parseFloat(data.light_hours_optimal || '0')) || 0,
            types: sunlight.length ? sunlight : [],
          },
          temperature: {
            optimal_min: Number(parseFloat(data.temperature_min_celsius || '0')) || 0,
            optimal_max: Number(parseFloat(data.temperature_max_celsius || '0')) || 0,
            tolerance_min: Number(parseFloat(data.temperature_min_celsius || '0')) || 0,
            tolerance_max: Number(parseFloat(data.temperature_max_celsius || '0')) || 0,
          },
          humidity: this.parseHumidityRange(data.humidity_ideal_range),
          space_size: 'medium',
          indoor_suitable: (data.indoor_outdoor_suitability || '').toLowerCase().includes('indoor'),
          outdoor_suitable: (data.indoor_outdoor_suitability || '').toLowerCase().includes('outdoor'),
          wind_tolerance: (data.wind_tolerance || '').includes('high') ? 'high' : (data.wind_tolerance || '').includes('low') ? 'low' : 'medium',
          drainage_needs: (data.soil_drainage || '').includes('high') ? 'high' : (data.soil_drainage || '').includes('low') ? 'low' : 'moderate',
          soil_types: data.soil_type ? [data.soil_type] : [],
          ph_range: {
            min: Number(parseFloat(data.soil_ph || '0')) || 0,
            max: Number(parseFloat(data.soil_ph || '0')) || 0,
            optimal: Number(parseFloat(data.soil_ph || '0')) || 0,
          },
          nutrients: {
            nitrogen: 'medium',
            phosphorus: 'medium',
            potassium: 'medium',
          },
          watering_frequency: 'weekly',
          pruning: {
            frequency: 'occasional',
            timing: [],
            methods: [],
            tolerance: 'medium',
          },
        },
        raw_data: data,
      };

      return details;
    } catch (error) {
      console.error('Error fetching plant details from local database:', error);
      throw error;
    }
  }
}

export const plantDetailsService = new PlantDetailsService();
