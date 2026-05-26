
import { PlantPreferences } from "@/types";

export const getEnhancedPlantPreferences = (plantName: string, existingPreferences?: any): PlantPreferences => {
  // If we have existing preferences, use them
  if (existingPreferences) {
    return existingPreferences;
  }
  
  const lowerPlantName = plantName.toLowerCase();
  
  // Cilantro/Coriander - outdoor herb that prefers cooler weather
  if (lowerPlantName.includes('cilantro') || lowerPlantName.includes('coriander')) {
    return {
      light_requirements: { min_hours: 4, max_hours: 8, types: ['full sun', 'partial shade'] },
      temperature: { optimal_min: 15, optimal_max: 21, tolerance_min: 7, tolerance_max: 27 },
      humidity: { optimal: 45, min: 30, max: 65 },
      drainage_needs: 'fast',
      soil_types: ['loamy', 'sandy'],
      ph_range: { min: 6.0, max: 7.5, optimal: 6.5 },
      wind_tolerance: 'medium',
      indoor_suitable: false,
      outdoor_suitable: true,
      when_to_water: 'moderate watering'
    };
  }
  
  // Basil - warm weather herb, more indoor-friendly
  if (lowerPlantName.includes('basil')) {
    return {
      light_requirements: { min_hours: 6, max_hours: 8, types: ['full sun', 'partial shade'] },
      temperature: { optimal_min: 20, optimal_max: 30, tolerance_min: 15, tolerance_max: 35 },
      humidity: { optimal: 55, min: 40, max: 70 },
      drainage_needs: 'moderate',
      soil_types: ['loamy', 'potting mix'],
      ph_range: { min: 6.0, max: 7.5, optimal: 6.5 },
      wind_tolerance: 'low',
      indoor_suitable: true,
      outdoor_suitable: true,
      when_to_water: 'moderate watering'
    };
  }
  
  // Parsley - versatile herb
  if (lowerPlantName.includes('parsley')) {
    return {
      light_requirements: { min_hours: 4, max_hours: 6, types: ['full sun', 'partial shade'] },
      temperature: { optimal_min: 15, optimal_max: 25, tolerance_min: 5, tolerance_max: 30 },
      humidity: { optimal: 50, min: 35, max: 65 },
      drainage_needs: 'moderate',
      soil_types: ['loamy', 'sandy', 'potting mix'],
      ph_range: { min: 6.0, max: 7.0, optimal: 6.5 },
      wind_tolerance: 'medium',
      indoor_suitable: true,
      outdoor_suitable: true,
      when_to_water: 'moderate watering'
    };
  }
  
  // Mint - loves moisture and partial shade
  if (lowerPlantName.includes('mint')) {
    return {
      light_requirements: { min_hours: 3, max_hours: 6, types: ['partial shade', 'full sun'] },
      temperature: { optimal_min: 18, optimal_max: 24, tolerance_min: 10, tolerance_max: 30 },
      humidity: { optimal: 65, min: 50, max: 80 },
      drainage_needs: 'moderate',
      soil_types: ['loamy', 'clay'],
      ph_range: { min: 6.0, max: 7.5, optimal: 6.8 },
      wind_tolerance: 'low',
      indoor_suitable: true,
      outdoor_suitable: true,
      when_to_water: 'frequent watering'
    };
  }
  
  // Vegetable defaults - outdoor preference
  if (lowerPlantName.includes('tomato') || lowerPlantName.includes('pepper') || 
      lowerPlantName.includes('lettuce') || lowerPlantName.includes('spinach')) {
    return {
      light_requirements: { min_hours: 6, max_hours: 8, types: ['full sun'] },
      temperature: { optimal_min: 18, optimal_max: 26, tolerance_min: 10, tolerance_max: 35 },
      humidity: { optimal: 60, min: 45, max: 75 },
      drainage_needs: 'good',
      soil_types: ['loamy', 'sandy'],
      ph_range: { min: 6.0, max: 7.0, optimal: 6.5 },
      wind_tolerance: 'medium',
      indoor_suitable: false,
      outdoor_suitable: true,
      when_to_water: 'frequent watering'
    };
  }
  
  // Houseplant defaults - indoor preference
  if (lowerPlantName.includes('pothos') || lowerPlantName.includes('snake') || 
      lowerPlantName.includes('spider') || lowerPlantName.includes('philodendron')) {
    return {
      light_requirements: { min_hours: 2, max_hours: 4, types: ['partial shade', 'bright indirect'] },
      temperature: { optimal_min: 18, optimal_max: 24, tolerance_min: 15, tolerance_max: 30 },
      humidity: { optimal: 50, min: 40, max: 60 },
      drainage_needs: 'moderate',
      soil_types: ['potting mix', 'loamy'],
      ph_range: { min: 6.0, max: 7.0, optimal: 6.5 },
      wind_tolerance: 'low',
      indoor_suitable: true,
      outdoor_suitable: false,
      when_to_water: 'infrequent watering'
    };
  }
  
  // Generic defaults
  return {
    light_requirements: { min_hours: 4, max_hours: 6, types: ['full sun', 'partial shade'] },
    temperature: { optimal_min: 18, optimal_max: 24, tolerance_min: 10, tolerance_max: 30 },
    humidity: { optimal: 50, min: 40, max: 60 },
    drainage_needs: 'moderate',
    soil_types: ['loamy'],
    ph_range: { min: 6.0, max: 7.0, optimal: 6.5 },
    wind_tolerance: 'medium',
    indoor_suitable: true,
    outdoor_suitable: true,
    when_to_water: 'moderate watering'
  };
};
