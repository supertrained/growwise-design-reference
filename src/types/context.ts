export interface ConversationMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface PlantDetail {
  scientific_name: string;
  other_names?: string[];
  cycle?: string;
  watering?: string;
  sunlight?: string[];
  plant_data?: {
    default_image?: string;
    care_instructions?: {
      light?: {
        preferred?: string;
        tolerable?: string;
      };
      watering?: string;
      fertilizer?: {
        vegetative?: {
          type?: string;
          frequency?: string;
        };
        flowering?: {
          type?: string;
          frequency?: string;
        };
      };
    };
    environmental_requirements?: {
      temperature?: {
        min?: string;
        max?: string;
      };
      humidity?: string;
      soil?: {
        type?: string;
        drainage?: string;
        ph?: string;
      };
    };
    growth_info?: {
      mature_size?: {
        height?: string;
        width?: string;
      };
      hardiness_zones?: {
        min?: number;
        max?: number;
      };
      propagation_methods?: string[];
      companion_plants?: string[];
    };
    safety?: {
      toxicity?: {
        pets?: string;
        humans?: string;
      };
    };
    special_care?: {
      notes?: string;
      container_suitable?: string;
      pest_resistance?: string;
      disease_resistance?: string;
    };
    fun_facts?: string[];
  };
}

export interface MessageContext {
  weather: {
    current: {
      temperature: number;
      humidity: number;
      description: string;
      windSpeed: number;
    };
    forecast: Array<{
      date: string;
      high: number;
      low: number;
      description: string;
      precipitation: number;
    }>;
    location: string;
    timestamp: string;
  };
  user: {
    location: {
      address: string;
      latitude: number;
      longitude: number;
      hardiness_zone?: string;
    };
    preferences: {
      measurement_preferences?: any;
      timezone?: string;
      accessibility_mode?: boolean;
    };
    profile: {
      first_name?: string;
      timezone?: string;
    };
  };
  garden: {
    spaces: Array<{
      id: string;
      name: string;
      is_indoor: boolean;
      light_type?: string;
      soil_type?: string;
      size?: string;
      room_type?: string;
      window_directions?: string[];
      overall_light_level?: number;
      draft_level?: string | number;
      is_humid_room?: boolean;
      soil_ph?: number;
      water_retention?: number;
      has_drainage?: boolean;
      // Container-specific fields for outdoor pot/containers
      ground_type?: string;
      container_diameter?: string;
      container_depth?: string;
      container_has_drainage?: boolean;
      container_material?: string;
      size_dimensions?: {
        width?: number;
        depth?: number;
        diameter?: number;
        units?: string;
      };
      // Outdoor-specific fields
      rain_exposure?: number | string;
      wind_level?: number | string;
      irrigation?: string;
      slope_grade?: number;
      soil_depth?: number;
      light_distribution?: {
        summer?: { full_sun_hours?: number; filtered_light_hours?: number };
        winter?: { full_sun_hours?: number; filtered_light_hours?: number };
      };
    }>;
    plants: Array<{
      id: string;
      plant_name: string;
      scientific_name: string;
      plant_library_id: string;
      space_name: string;
      space_id: string;
      planting_date: string;
      plant_detail?: PlantDetail;
    }>;
  };
}

export interface EnhancedWebhookPayload {
  body: string;
  conversation_id?: string;
  conversation_history?: ConversationMessage[];
  user: {
    id: string;
    first_name: string;
    timezone: string;
    tag: string;
    language?: string;
  };
  user_preferences?: {
    answer_mode: 'concise' | 'complete';
  };
  context: MessageContext;
}

export interface PlantSpecificWebhookPayload extends EnhancedWebhookPayload {
  user: {
    id: string;
    first_name: string;
    timezone: string;
    tag: 'plant';
    language?: string;
  };
}

export interface SpaceSpecificWebhookPayload extends EnhancedWebhookPayload {
  user: {
    id: string;
    first_name: string;
    timezone: string;
    tag: 'space';
    language?: string;
  };
}