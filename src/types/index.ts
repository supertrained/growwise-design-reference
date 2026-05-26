export interface Profile {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  avatar_url?: string;
  timezone?: string;
  onboarding_completed?: boolean;
  measurement_preferences?: MeasurementPreferences;
  created_at: string;
}

export interface MeasurementPreferences {
  volume: 'metric' | 'imperial';
  weight: 'metric' | 'imperial';
  distance: 'metric' | 'imperial';
  temperature: 'celsius' | 'fahrenheit';
}

export interface GardenLocation {
  id: string;
  user_id: string;
  latitude: number;
  longitude: number;
  hardiness_zone?: string;
  address: string;
  created_at: string;
}

export interface PlantingSpace {
  id: string;
  user_id: string;
  name: string;
  is_indoor: boolean;
  size?: string;
  size_dimensions?: {
    length?: number;
    width?: number;
    height?: number;
    depth?: number;
    diameter?: number;
    units?: 'inches' | 'feet' | 'cm' | 'meters';
  };
  room_type?: string;
  window_directions?: string[];
  is_humid_room?: boolean;
  overall_light_level?: number;
  light_type?: 'full_sun' | 'partial_shade' | 'full_shade';
  draft_level?: 'none' | 'low' | 'medium' | 'high';
  pot_type?: string;
  container_material?: string;
  container_height?: number;
  container_width?: number;
  container_diameter?: string;
  container_depth?: string;
  container_has_drainage?: boolean;
  ground_type?: string;
  has_drainage?: boolean;
  slope_grade?: number;
  irrigation?: string;
  soil_type?: string;
  soil_ph?: number;
  soil_depth?: number;
  water_retention?: number;
  sun_exposure?: {
    morning_sun?: boolean;
    afternoon_sun?: boolean;
    evening_sun?: boolean;
    hours_of_direct_sun?: number;
    summer?: number;
    winter?: number;
  };
  light_distribution?: {
    summer?: {
      full_sun_hours?: number;
      filtered_light_hours?: number;
    };
    winter?: {
      full_sun_hours?: number;
      filtered_light_hours?: number;
    };
  };
  rain_exposure?: number | 'protected' | 'exposed';
  wind_level?: number | 'low' | 'medium' | 'high';
  display_order: number;
  is_pinned: boolean;
  created_at: string;
  plants?: Plant[];
}

export interface Plant {
  id: string;
  user_id: string;
  space_id: string;
  plant_name: string;
  scientific_name: string;
  api_plant_id?: string;
  plant_library_id?: string;
  planting_date: string;
  planting_stage?: string;
  maturity_stage?: 'seed' | 'seedling' | 'young' | 'mature';
  custom_image_url?: string;
  // User-customizable fields that override species defaults
  custom_plant_name?: string;
  custom_scientific_name?: string;
  plant_data?: any;
  plant_library?: PlantLibraryItem;
  is_pinned: boolean;
  notes?: string;
  created_at: string;
}

export interface PlantLibraryItem {
  id: string;
  api_plant_id?: string;
  common_name: string;
  scientific_name: string;
  other_names?: string[];
  cycle?: string;
  watering?: string;
  sunlight?: string[];
  difficulty?: string;
  image_url?: string;
  plant_data?: any;
  preferences?: PlantPreferences;
  created_at: string;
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
    min_celsius?: number;
    max_celsius?: number;
  };
  humidity: {
    optimal: number;
    min: number;
    max: number;
    min_percent?: number;
    max_percent?: number;
  };
  drainage_needs: string;
  soil_types: string[];
  ph_range: {
    min: number;
    max: number;
    optimal: number;
  };
  wind_tolerance: string;
  indoor_suitable?: boolean;
  outdoor_suitable?: boolean;
  space_size?: string;
  
  // Real database fields for nutrition
  fertilizer_vegetative_growth?: string | null;
  fertilizer_frequency_vegetative_growth?: string | null;
  fertilizer_flowering_fruiting?: string | null;
  fertilizer_frequency_flowering_fruiting?: string | null;
  fertilizer_avoid?: string | null;
  
  // Real database fields for watering
  when_to_water?: string | null;
  water_avoid?: string | null;
  
  // Real database fields for pruning
  pruning_vegetative_growth?: string | null;
  pruning_flowering_fruiting?: string | null;
  pruning_dormancy?: string | null;
  pruning_avoid?: string | null;
  pruning_tips?: string | null;
}

export interface ChatMessage {
  id?: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  user_id?: string;
  title?: string;
  messages: ChatMessage[];
  created_at: string;
  updated_at: string;
}

export interface PerenualPlantData {
  id: number;
  common_name: string;
  scientific_name: string[];
  other_name: string[];
  cycle: string;
  watering: string;
  sunlight: string[];
  default_image?: {
    license: number;
    license_name: string;
    license_url: string;
    original_url: string;
    regular_url: string;
    medium_url: string;
    small_url: string;
    thumbnail: string;
  };
}
