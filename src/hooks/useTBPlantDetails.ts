import { useMemo } from "react";
import type { TBPlant } from "@/services/hybridPlantService";
import type { PlantSpeciesDetails } from "@/services/plantDetailsService";
import type { PlantPreferences } from "@/types";

interface UseTBPlantDetailsReturn {
  plantDetails: PlantSpeciesDetails;
  preferences: PlantPreferences;
  isLoading: boolean;
  error: string | null;
  hasRealData: boolean;
}

export const useTBPlantDetails = (tbPlant: TBPlant): UseTBPlantDetailsReturn => {
  const plantDetails = useMemo((): PlantSpeciesDetails => {
    return {
      // Basic Information
      id: tbPlant.plant_id || 0,
      common_name: tbPlant.common_name || "Unknown Plant",
      scientific_name: tbPlant.scientific_name || "",
      other_name: tbPlant.other_names || [],
      family: "",
      
      // Origins and Distribution
      origin: tbPlant.native_to ? [tbPlant.native_to] : [],
      type: tbPlant.plant_category || "",
      description: "",
      
      // Dimensions
      dimensions: {
        min_value: parseInt(tbPlant.mature_height_cm || "0"),
        max_value: parseInt(tbPlant.mature_height_cm || "0"),
        unit: "cm"
      },
      
      // Growth Characteristics
      cycle: tbPlant.lifecycle_category || "",
      growth_rate: "",
      maintenance: "",
      care_level: "Unknown",
      
      // Light Requirements
      sunlight: tbPlant.light_preferred ? [tbPlant.light_preferred] : [],
      
      // Water Requirements
      watering: tbPlant.when_to_water || "",
      watering_general_benchmark: {
        value: "weekly",
        unit: "times"
      },
      xWateringQuality: [],
      xWateringPeriod: [],
      xWateringPhLevel: {
        min: 6.0,
        max: 7.0
      },
      xWateringBasedTemperature: {
        min: parseInt(tbPlant.temperature_min_celsius || "18"),
        max: parseInt(tbPlant.temperature_max_celsius || "24"),
        unit: "celsius"
      },
      xSunlightDuration: {
        min: 6,
        max: 8,
        unit: "hours"
      },
      
      // Soil Requirements
      soil: tbPlant.soil_type ? [tbPlant.soil_type] : [],
      
      // Pruning
      pruning_month: [],
      pruning_count: {
        amount: 1,
        interval: "season"
      },
      
      // Hardiness
      hardiness: {
        min: tbPlant.hardiness_zone_min || 5,
        max: tbPlant.hardiness_zone_max || 9
      },
      
      // Plant Anatomy
      plant_anatomy: [],
      
      // Physical Characteristics
      leaf: true,
      flowers: true,
      fruits: false,
      cones: false,
      edible_fruit: false,
      edible_leaf: false,
      poisonous_to_humans: tbPlant.toxicity_humans ? tbPlant.toxicity_humans !== "none" : false,
      poisonous_to_pets: tbPlant.toxicity_pets ? tbPlant.toxicity_pets !== "none" : false,
      thorny: false,
      indoor: tbPlant.indoor_outdoor_suitability?.includes('indoor') ?? true,
      medicinal: false,
      cuisine: false,
      drought_tolerant: tbPlant.drought_tolerance === "high",
      salt_tolerant: false,
      rare: false,
      invasive: false,
      tropical: false,
      
      // Ecology
      attracts: [],
      propagation: tbPlant.propagation_methods || [],
      flowering_season: [],
      fruiting_season: [],
      harvest_season: [],
      harvest_method: "",
      seeds: 0,
      pest_susceptibility: [],
      
      // Images
      image_url: tbPlant.default_image || "",
      other_images: [],
      default_image: tbPlant.default_image ? {
        original_url: tbPlant.default_image
      } : undefined
    };
  }, [tbPlant]);

  const preferences = useMemo((): PlantPreferences => {
    return {
      light_requirements: {
        min_hours: 6,
        max_hours: 12,
        types: tbPlant.light_preferred ? [tbPlant.light_preferred] : ["bright indirect"]
      },
      temperature: {
        optimal_min: parseInt(tbPlant.temperature_min_celsius || "18"),
        optimal_max: parseInt(tbPlant.temperature_max_celsius || "24"),
        tolerance_min: parseInt(tbPlant.temperature_min_celsius || "15") - 3,
        tolerance_max: parseInt(tbPlant.temperature_max_celsius || "27") + 3
      },
      humidity: {
        optimal: 50,
        min: 40,
        max: 60
      },
      space_size: 'medium' as const,
      indoor_suitable: tbPlant.indoor_outdoor_suitability?.includes('indoor') ?? true,
      outdoor_suitable: tbPlant.indoor_outdoor_suitability?.includes('outdoor') ?? true,
      wind_tolerance: 'medium' as const,
      drainage_needs: 'moderate' as const,
      soil_types: tbPlant.soil_type ? [tbPlant.soil_type] : ["well-draining"],
      ph_range: {
        min: 6.0,
        max: 7.0,
        optimal: 6.5
      },
      // Real database fields for nutrition (validated types)
      fertilizer_vegetative_growth: tbPlant.fertilizer_suitable_types_vegetative_growth || null,
      fertilizer_frequency_vegetative_growth: tbPlant.fertilizer_frequency_vegetative_growth || null,
      fertilizer_flowering_fruiting: tbPlant.fertilizer_suitable_types_flowering_fruiting || null,
      fertilizer_frequency_flowering_fruiting: tbPlant.fertilizer_frequency_flowering_fruiting || null,
      fertilizer_avoid: tbPlant.fertilizer_avoid || null,
      
      // Use actual database fields for watering
      when_to_water: tbPlant.when_to_water || null,
      water_avoid: tbPlant.water_avoid || null,
      
      // Use actual database fields for pruning
      pruning_vegetative_growth: tbPlant.pruning_vegetative_growth || null,
      pruning_flowering_fruiting: tbPlant.pruning_flowering_fruiting || null,
      pruning_dormancy: tbPlant.pruning_dormancy || null,
      pruning_avoid: tbPlant.pruning_avoid || null,
      pruning_tips: tbPlant.pruning_tips || null
    };
  }, [tbPlant]);

  return {
    plantDetails,
    preferences,
    isLoading: false,
    error: null,
    hasRealData: true
  };
};