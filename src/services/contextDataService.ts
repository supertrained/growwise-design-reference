import { supabase } from '@/integrations/supabase/client';
import { weatherService } from './weatherService';
import { MessageContext } from '@/types/context';
import { WeatherData } from '@/types/weather';

class ContextDataService {
  private contextCache: { [userId: string]: { data: MessageContext; timestamp: number } } = {};
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  async gatherContextData(userId: string): Promise<MessageContext> {
    // Check cache first
    const cached = this.contextCache[userId];
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }

    try {
      const [user, gardenLocation, spaces, plants, weatherData] = await Promise.all([
        this.getUserProfile(userId),
        this.getGardenLocation(userId),
        this.getUserSpaces(userId),
        this.getUserPlantsBasic(userId),
        this.getWeatherContext(userId)
      ]);

      const context: MessageContext = {
        weather: weatherData,
        user: {
          location: gardenLocation,
          preferences: {
            measurement_preferences: user?.measurement_preferences,
            timezone: user?.timezone,
            accessibility_mode: user?.accessibility_mode
          },
          profile: {
            first_name: user?.first_name,
            timezone: user?.timezone
          }
        },
        garden: {
          spaces: spaces.map(space => ({
            id: space.id,
            name: space.name,
            is_indoor: space.is_indoor,
            light_type: space.light_type,
            soil_type: space.soil_type
          })),
          plants: plants.map(plant => ({
            id: plant.id,
            plant_name: plant.plant_name,
            scientific_name: plant.scientific_name,
            plant_library_id: plant.plant_library_id,
            space_name: plant.space_name,
            space_id: plant.space_id,
            planting_date: plant.planting_date
          }))
        }
      };

      // Cache the context
      this.contextCache[userId] = {
        data: context,
        timestamp: Date.now()
      };

      return context;
    } catch (error) {
      console.error('Error gathering context data:', error);
      return this.getDefaultContext();
    }
  }

  async gatherPlantSpecificContext(userId: string, plantId: string): Promise<MessageContext> {
    try {
      const [user, gardenLocation, plant, space, weatherData] = await Promise.all([
        this.getUserProfile(userId),
        this.getGardenLocation(userId),
        this.getSpecificPlant(userId, plantId),
        this.getPlantSpace(userId, plantId),
        this.getWeatherContext(userId)
      ]);

      if (!plant) {
        console.warn(`Plant ${plantId} not found for user ${userId}`);
        return this.getDefaultContext();
      }

      const context: MessageContext = {
        weather: weatherData,
        user: {
          location: gardenLocation,
          preferences: {
            measurement_preferences: user?.measurement_preferences,
            timezone: user?.timezone,
            accessibility_mode: user?.accessibility_mode
          },
          profile: {
            first_name: user?.first_name,
            timezone: user?.timezone
          }
        },
        garden: {
          spaces: space ? [{
            id: space.id,
            name: space.name,
            is_indoor: space.is_indoor,
            light_type: space.light_type,
            soil_type: space.soil_type
          }] : [],
          plants: [{
            id: plant.id,
            plant_name: plant.plant_name,
            scientific_name: plant.scientific_name,
            plant_library_id: plant.plant_library_id,
            space_name: space?.name || 'Unknown Space',
            space_id: plant.space_id,
            planting_date: plant.planting_date,
            plant_detail: (plant as any).plant_detail
          }]
        }
      };

      return context;
    } catch (error) {
      console.error('Error gathering plant-specific context:', error);
      return this.getDefaultContext();
    }
  }

  async gatherSpaceSpecificContext(userId: string, spaceId: string): Promise<MessageContext> {
    try {
      console.log('Gathering space-specific context for user:', userId, 'space:', spaceId);
      
      const [profile, location, spaceData, spacePlants] = await Promise.all([
        this.getUserProfile(userId),
        this.getGardenLocation(userId),
        this.getSpecificSpace(userId, spaceId),
        this.getSpacePlantsEnriched(userId, spaceId)
      ]);

      if (!spaceData) {
        console.warn('Space not found:', spaceId);
        return this.getDefaultContext();
      }

      const weatherContext = await this.getWeatherContext(userId);

      return {
        weather: weatherContext,
        user: {
          location: {
            address: location.address,
            latitude: location.latitude,
            longitude: location.longitude,
            hardiness_zone: (location as any).hardiness_zone
          },
          preferences: {
            measurement_preferences: profile?.measurement_preferences,
            timezone: profile?.timezone,
            accessibility_mode: profile?.accessibility_mode
          },
          profile: {
            first_name: profile?.first_name,
            timezone: profile?.timezone
          }
        },
        garden: {
          spaces: [{
            id: spaceData.id,
            name: spaceData.name,
            is_indoor: spaceData.is_indoor,
            light_type: spaceData.light_type,
            soil_type: spaceData.soil_type,
            size: spaceData.size,
            room_type: spaceData.room_type,
            window_directions: spaceData.window_directions,
            overall_light_level: spaceData.overall_light_level,
            draft_level: spaceData.draft_level,
            is_humid_room: spaceData.is_humid_room,
            soil_ph: spaceData.soil_ph,
            water_retention: spaceData.water_retention,
            has_drainage: spaceData.has_drainage,
            // Container-specific fields
            ground_type: spaceData.ground_type,
            container_diameter: spaceData.container_diameter,
            container_depth: spaceData.container_depth,
            container_has_drainage: spaceData.container_has_drainage,
            container_material: spaceData.container_material,
            size_dimensions: spaceData.size_dimensions as any,
            // Outdoor-specific fields
            rain_exposure: spaceData.rain_exposure,
            wind_level: spaceData.wind_level,
            irrigation: spaceData.irrigation,
            slope_grade: spaceData.slope_grade,
            soil_depth: spaceData.soil_depth,
            light_distribution: spaceData.light_distribution as any
          }],
          plants: spacePlants.map(plant => ({
            id: plant.id,
            plant_name: plant.plant_name,
            scientific_name: plant.scientific_name,
            plant_library_id: plant.plant_library_id,
            space_name: spaceData.name,
            space_id: plant.space_id || spaceId,
            planting_date: plant.planting_date,
            plant_detail: plant.plant_detail
          }))
        }
      };
    } catch (error) {
      console.error('Error gathering space-specific context:', error);
      return this.getDefaultContext();
    }
  }

  private async getUserProfile(userId: string) {
    const { data } = await supabase
      .from('profiles')
      .select('first_name, timezone, measurement_preferences, accessibility_mode')
      .eq('id', userId)
      .maybeSingle();
    
    return data;
  }

  private async getGardenLocation(userId: string) {
    const { data } = await supabase
      .from('garden_locations')
      .select('address, latitude, longitude, hardiness_zone')
      .eq('user_id', userId)
      .maybeSingle();
    
    return data || {
      address: 'No location set',
      latitude: 0,
      longitude: 0
    };
  }

  private async getUserSpaces(userId: string) {
    const { data } = await supabase
      .from('planting_spaces')
      .select('id, name, is_indoor, light_type, soil_type')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    return data || [];
  }

  // Enhanced plant data with tb_plants JOIN for rich context
  private async getUserPlantsBasic(userId: string) {
    const { data } = await supabase
      .from('user_plants')
      .select(`
        id,
        plant_id,
        created_at,
        space_id,
        planting_spaces!inner(name)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (!data || data.length === 0) return [];

    // Fetch rich plant data from tb_plants
    const plantIds = Array.from(new Set(data.map(up => up.plant_id)));
    const { data: plantsData } = await supabase
      .from('tb_plants')
      .select(`
        plant_id, common_name, scientific_name, other_names, plant_category,
        light_preferred, light_tolerable, when_to_water, 
        fertilizer_suitable_types_vegetative_growth, fertilizer_frequency_vegetative_growth,
        fertilizer_suitable_types_flowering_fruiting, fertilizer_frequency_flowering_fruiting,
        temperature_min_celsius, temperature_max_celsius, humidity_ideal_range,
        soil_type, soil_drainage, soil_ph, mature_height_cm, mature_width_cm,
        hardiness_zone_min, hardiness_zone_max, toxicity_pets, toxicity_humans,
        default_image, container_suitable, special_care_notes, fun_facts,
        lifecycle_category, propagation_methods, companion_plants,
        pest_resistance, disease_resistance
      `)
      .in('plant_id', plantIds);

    const plantsMap = new Map((plantsData || []).map(p => [p.plant_id, p]));
    
    return data.map(up => {
      const plantData = plantsMap.get(up.plant_id);
      return {
        id: up.id,
        plant_name: plantData?.common_name || 'Unknown Plant',
        scientific_name: plantData?.scientific_name || '',
        plant_library_id: plantData ? String(plantData.plant_id) : '',
        space_name: (up as any).planting_spaces?.name || 'Unknown Space',
        space_id: up.space_id,
        planting_date: up.created_at,
        plant_detail: plantData ? {
          scientific_name: plantData.scientific_name,
          other_names: plantData.other_names || [],
          cycle: plantData.lifecycle_category,
          watering: plantData.when_to_water,
          sunlight: plantData.light_preferred ? [plantData.light_preferred] : [],
          plant_data: {
            care_instructions: {
              light: {
                preferred: plantData.light_preferred,
                tolerable: plantData.light_tolerable
              },
              watering: plantData.when_to_water,
              fertilizer: {
                vegetative: {
                  type: plantData.fertilizer_suitable_types_vegetative_growth,
                  frequency: plantData.fertilizer_frequency_vegetative_growth
                },
                flowering: {
                  type: plantData.fertilizer_suitable_types_flowering_fruiting,
                  frequency: plantData.fertilizer_frequency_flowering_fruiting
                }
              }
            },
            environmental_requirements: {
              temperature: {
                min: plantData.temperature_min_celsius,
                max: plantData.temperature_max_celsius
              },
              humidity: plantData.humidity_ideal_range,
              soil: {
                type: plantData.soil_type,
                drainage: plantData.soil_drainage,
                ph: plantData.soil_ph
              }
            },
            growth_info: {
              mature_size: {
                height: plantData.mature_height_cm,
                width: plantData.mature_width_cm
              },
              hardiness_zones: {
                min: plantData.hardiness_zone_min,
                max: plantData.hardiness_zone_max
              },
              propagation_methods: plantData.propagation_methods || [],
              companion_plants: plantData.companion_plants || []
            },
            safety: {
              toxicity: {
                pets: plantData.toxicity_pets,
                humans: plantData.toxicity_humans
              }
            },
            special_care: {
              notes: plantData.special_care_notes,
              container_suitable: plantData.container_suitable,
              pest_resistance: plantData.pest_resistance,
              disease_resistance: plantData.disease_resistance
            },
            fun_facts: plantData.fun_facts || []
          }
        } : undefined
      };
    });
  }

  private async getUserPlantsEnriched(userId: string) {
    const { data } = await supabase
      .from('user_plants')
      .select(`
        id,
        plant_id,
        created_at,
        space_id,
        planting_spaces!inner(name)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    return (data || []).map(up => ({
      id: up.id,
      plant_name: 'Unknown Plant',
      scientific_name: '',
      plant_library_id: '',
      space_id: up.space_id,
      planting_date: up.created_at,
      space_name: (up as any).planting_spaces?.name || 'Unknown Space',
      plant_detail: undefined
    }));
  }

  private async getSpecificPlant(userId: string, plantId: string) {
    const { data } = await supabase
      .from('user_plants')
      .select(`
        id,
        plant_id,
        created_at,
        space_id
      `)
      .eq('user_id', userId)
      .eq('id', plantId)
      .maybeSingle();
    
    if (data) {
      // Fetch rich plant data from tb_plants
      const { data: plantData } = await supabase
        .from('tb_plants')
        .select(`
          plant_id, common_name, scientific_name, other_names, plant_category,
          light_preferred, light_tolerable, when_to_water, 
          fertilizer_suitable_types_vegetative_growth, fertilizer_frequency_vegetative_growth,
          fertilizer_suitable_types_flowering_fruiting, fertilizer_frequency_flowering_fruiting,
          temperature_min_celsius, temperature_max_celsius, humidity_ideal_range,
          soil_type, soil_drainage, soil_ph, mature_height_cm, mature_width_cm,
          hardiness_zone_min, hardiness_zone_max, toxicity_pets, toxicity_humans,
          default_image, container_suitable, special_care_notes, fun_facts,
          lifecycle_category, propagation_methods, companion_plants,
          pest_resistance, disease_resistance
        `)
        .eq('plant_id', data.plant_id)
        .maybeSingle();

      return {
        id: data.id,
        plant_name: plantData?.common_name || 'Unknown Plant',
        scientific_name: plantData?.scientific_name || '',
        plant_library_id: plantData ? String(plantData.plant_id) : '',
        planting_date: data.created_at,
        space_id: data.space_id,
        plant_detail: plantData ? {
          scientific_name: plantData.scientific_name,
          other_names: plantData.other_names || [],
          cycle: plantData.lifecycle_category,
          watering: plantData.when_to_water,
          sunlight: plantData.light_preferred ? [plantData.light_preferred] : [],
          plant_data: {
            care_instructions: {
              light: {
                preferred: plantData.light_preferred,
                tolerable: plantData.light_tolerable
              },
              watering: plantData.when_to_water,
              fertilizer: {
                vegetative: {
                  type: plantData.fertilizer_suitable_types_vegetative_growth,
                  frequency: plantData.fertilizer_frequency_vegetative_growth
                },
                flowering: {
                  type: plantData.fertilizer_suitable_types_flowering_fruiting,
                  frequency: plantData.fertilizer_frequency_flowering_fruiting
                }
              }
            },
            environmental_requirements: {
              temperature: {
                min: plantData.temperature_min_celsius,
                max: plantData.temperature_max_celsius
              },
              humidity: plantData.humidity_ideal_range,
              soil: {
                type: plantData.soil_type,
                drainage: plantData.soil_drainage,
                ph: plantData.soil_ph
              }
            },
            growth_info: {
              mature_size: {
                height: plantData.mature_height_cm,
                width: plantData.mature_width_cm
              },
              hardiness_zones: {
                min: plantData.hardiness_zone_min,
                max: plantData.hardiness_zone_max
              },
              propagation_methods: plantData.propagation_methods || [],
              companion_plants: plantData.companion_plants || []
            },
            safety: {
              toxicity: {
                pets: plantData.toxicity_pets,
                humans: plantData.toxicity_humans
              }
            },
            special_care: {
              notes: plantData.special_care_notes,
              container_suitable: plantData.container_suitable,
              pest_resistance: plantData.pest_resistance,
              disease_resistance: plantData.disease_resistance
            },
            fun_facts: plantData.fun_facts || []
          }
        } : undefined
      } as any;
    }
    
    return data;
  }

  private async getSpecificSpace(userId: string, spaceId: string) {
    const { data } = await supabase
      .from('planting_spaces')
      .select(`
        id, name, is_indoor, light_type, soil_type, size, room_type, 
        window_directions, overall_light_level, draft_level, is_humid_room,
        soil_ph, water_retention, has_drainage,
        ground_type, container_diameter, container_depth, container_has_drainage,
        container_material, size_dimensions, rain_exposure, wind_level,
        irrigation, slope_grade, soil_depth, light_distribution
      `)
      .eq('user_id', userId)
      .eq('id', spaceId)
      .maybeSingle();
    
    return data;
  }

  private async getSpacePlantsEnriched(userId: string, spaceId: string) {
    const { data } = await supabase
      .from('user_plants')
      .select(`
        id,
        plant_id,
        created_at,
        space_id
      `)
      .eq('user_id', userId)
      .eq('space_id', spaceId)
      .order('created_at', { ascending: false });
    
    if (!data || data.length === 0) return [];

    // Fetch rich plant data from tb_plants
    const plantIds = Array.from(new Set(data.map(up => up.plant_id)));
    const { data: plantsData } = await supabase
      .from('tb_plants')
      .select(`
        plant_id, common_name, scientific_name, other_names, plant_category,
        light_preferred, light_tolerable, when_to_water, 
        fertilizer_suitable_types_vegetative_growth, fertilizer_frequency_vegetative_growth,
        fertilizer_suitable_types_flowering_fruiting, fertilizer_frequency_flowering_fruiting,
        temperature_min_celsius, temperature_max_celsius, humidity_ideal_range,
        soil_type, soil_drainage, soil_ph, mature_height_cm, mature_width_cm,
        hardiness_zone_min, hardiness_zone_max, toxicity_pets, toxicity_humans,
        default_image, container_suitable, special_care_notes, fun_facts,
        lifecycle_category, propagation_methods, companion_plants,
        pest_resistance, disease_resistance
      `)
      .in('plant_id', plantIds);

    const plantsMap = new Map((plantsData || []).map(p => [p.plant_id, p]));
    
    return data.map(up => {
      const plantData = plantsMap.get(up.plant_id);
      return {
        id: up.id,
        plant_name: plantData?.common_name || 'Unknown Plant',
        scientific_name: plantData?.scientific_name || '',
        plant_library_id: plantData ? String(plantData.plant_id) : '',
        space_id: up.space_id,
        planting_date: up.created_at,
        plant_detail: plantData ? {
          scientific_name: plantData.scientific_name,
          other_names: plantData.other_names || [],
          cycle: plantData.lifecycle_category,
          watering: plantData.when_to_water,
          sunlight: plantData.light_preferred ? [plantData.light_preferred] : [],
          plant_data: {
            care_instructions: {
              light: {
                preferred: plantData.light_preferred,
                tolerable: plantData.light_tolerable
              },
              watering: plantData.when_to_water,
              fertilizer: {
                vegetative: {
                  type: plantData.fertilizer_suitable_types_vegetative_growth,
                  frequency: plantData.fertilizer_frequency_vegetative_growth
                },
                flowering: {
                  type: plantData.fertilizer_suitable_types_flowering_fruiting,
                  frequency: plantData.fertilizer_frequency_flowering_fruiting
                }
              }
            },
            environmental_requirements: {
              temperature: {
                min: plantData.temperature_min_celsius,
                max: plantData.temperature_max_celsius
              },
              humidity: plantData.humidity_ideal_range,
              soil: {
                type: plantData.soil_type,
                drainage: plantData.soil_drainage,
                ph: plantData.soil_ph
              }
            },
            growth_info: {
              mature_size: {
                height: plantData.mature_height_cm,
                width: plantData.mature_width_cm
              },
              hardiness_zones: {
                min: plantData.hardiness_zone_min,
                max: plantData.hardiness_zone_max
              },
              propagation_methods: plantData.propagation_methods || [],
              companion_plants: plantData.companion_plants || []
            },
            safety: {
              toxicity: {
                pets: plantData.toxicity_pets,
                humans: plantData.toxicity_humans
              }
            },
            special_care: {
              notes: plantData.special_care_notes,
              container_suitable: plantData.container_suitable,
              pest_resistance: plantData.pest_resistance,
              disease_resistance: plantData.disease_resistance
            },
            fun_facts: plantData.fun_facts || []
          }
        } : undefined
      };
    });
  }

  private async getPlantSpace(userId: string, plantId: string) {
    const { data } = await supabase
      .from('user_plants')
      .select(`
        planting_spaces!inner(
          id,
          name,
          is_indoor,
          light_type,
          soil_type
        )
      `)
      .eq('user_id', userId)
      .eq('id', plantId)
      .maybeSingle();
    
    return data?.planting_spaces;
  }

  private async getWeatherContext(userId: string) {
    try {
      const gardenLocation = await this.getGardenLocation(userId);
      
      if (!gardenLocation.address || gardenLocation.address === 'No location set') {
        return this.getDefaultWeatherContext();
      }

      const weatherData = await weatherService.getWeatherByAddress(
        gardenLocation.address,
        { lat: gardenLocation.latitude, lng: gardenLocation.longitude }
      );

      if (!weatherData) {
        return this.getDefaultWeatherContext();
      }

      return this.formatWeatherData(weatherData, gardenLocation.address);
    } catch (error) {
      console.error('Error getting weather context:', error);
      return this.getDefaultWeatherContext();
    }
  }

  private formatWeatherData(weatherData: WeatherData, locationName: string) {
    return {
      current: {
        temperature: weatherData.current.temp,
        humidity: weatherData.current.humidity,
        description: weatherData.current.weather[0]?.description || 'Unknown',
        windSpeed: weatherData.current.wind_speed || 0
      },
      forecast: weatherData.daily.slice(0, 7).map(day => ({
        date: new Date(day.dt * 1000).toISOString().split('T')[0],
        high: day.temp.max,
        low: day.temp.min,
        description: day.weather[0]?.description || 'Unknown',
        precipitation: day.pop || 0
      })),
      location: locationName,
      timestamp: new Date().toISOString()
    };
  }

  private getDefaultWeatherContext() {
    return {
      current: {
        temperature: 20,
        humidity: 50,
        description: 'No weather data available',
        windSpeed: 0
      },
      forecast: [],
      location: 'Location not set',
      timestamp: new Date().toISOString()
    };
  }

  private getDefaultContext(): MessageContext {
    return {
      weather: this.getDefaultWeatherContext(),
      user: {
        location: {
          address: 'No location set',
          latitude: 0,
          longitude: 0
        },
        preferences: {},
        profile: {}
      },
      garden: {
        spaces: [],
        plants: []
      }
    };
  }

  clearCache(userId?: string) {
    if (userId) {
      delete this.contextCache[userId];
    } else {
      this.contextCache = {};
    }
  }
}

export const contextDataService = new ContextDataService();