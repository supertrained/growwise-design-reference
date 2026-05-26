
import { PlantPreferences, PlantingSpace } from "@/types";
import { getEnhancedPlantPreferences } from "./enhancedPlantPreferences";

export interface EnhancedCompatibilityResult {
  score: number;
  factors: Array<{
    name: string;
    score: number;
    weight: number;
    status: 'excellent' | 'good' | 'fair' | 'poor';
    explanation: string;
  }>;
  overallExplanation: string;
}

export const calculateEnhancedCompatibility = (
  plantName: string, 
  plantPreferences: any, 
  space: PlantingSpace
): EnhancedCompatibilityResult => {
  const preferences = getEnhancedPlantPreferences(plantName, plantPreferences);
  const factors = [];
  
  // Indoor/Outdoor suitability - HIGH WEIGHT (30%)
  const indoorOutdoorScore = calculateIndoorOutdoorScore(preferences, space);
  factors.push({
    name: 'Space Type',
    score: indoorOutdoorScore.score,
    weight: 0.3,
    status: indoorOutdoorScore.status,
    explanation: indoorOutdoorScore.explanation
  });
  
  // Light compatibility - HIGH WEIGHT (25%)
  const lightScore = calculateLightScore(preferences, space);
  factors.push({
    name: 'Light Conditions',
    score: lightScore.score,
    weight: 0.25,
    status: lightScore.status,
    explanation: lightScore.explanation
  });
  
  // Drainage - MEDIUM WEIGHT (20%)
  const drainageScore = calculateDrainageScore(preferences, space);
  factors.push({
    name: 'Drainage',
    score: drainageScore.score,
    weight: 0.2,
    status: drainageScore.status,
    explanation: drainageScore.explanation
  });
  
  // Soil type - MEDIUM WEIGHT (15%)
  const soilScore = calculateSoilScore(preferences, space);
  factors.push({
    name: 'Soil Type',
    score: soilScore.score,
    weight: 0.15,
    status: soilScore.status,
    explanation: soilScore.explanation
  });
  
  // Humidity - LOW WEIGHT (10%) - less critical for most plants
  const humidityScore = calculateHumidityScore(preferences, space);
  factors.push({
    name: 'Humidity',
    score: humidityScore.score,
    weight: 0.1,
    status: humidityScore.status,
    explanation: humidityScore.explanation
  });
  
  // Calculate weighted score
  const totalScore = factors.reduce((sum, factor) => sum + (factor.score * factor.weight), 0);
  const finalScore = Math.round(totalScore);
  
  // Generate overall explanation
  const overallExplanation = generateOverallExplanation(plantName, space, finalScore, factors);
  
  return {
    score: finalScore,
    factors,
    overallExplanation
  };
};

const calculateIndoorOutdoorScore = (preferences: PlantPreferences, space: PlantingSpace) => {
  const isIndoorSpace = space.is_indoor;
  const indoorSuitable = preferences.indoor_suitable;
  const outdoorSuitable = preferences.outdoor_suitable;
  
  if (isIndoorSpace && indoorSuitable && !outdoorSuitable) {
    return {
      score: 95,
      status: 'excellent' as const,
      explanation: 'Perfect match - this plant thrives indoors'
    };
  }
  
  if (!isIndoorSpace && outdoorSuitable && !indoorSuitable) {
    return {
      score: 95,
      status: 'excellent' as const,
      explanation: 'Perfect match - this plant needs outdoor conditions'
    };
  }
  
  if (isIndoorSpace && indoorSuitable && outdoorSuitable) {
    return {
      score: 75,
      status: 'good' as const,
      explanation: 'Good fit - plant can adapt to indoor conditions'
    };
  }
  
  if (!isIndoorSpace && outdoorSuitable && indoorSuitable) {
    return {
      score: 85,
      status: 'excellent' as const,
      explanation: 'Excellent - outdoor conditions are ideal for this versatile plant'
    };
  }
  
  if (isIndoorSpace && !indoorSuitable) {
    return {
      score: 25,
      status: 'poor' as const,
      explanation: 'Poor match - this plant really needs outdoor growing conditions'
    };
  }
  
  if (!isIndoorSpace && !outdoorSuitable) {
    return {
      score: 30,
      status: 'poor' as const,
      explanation: 'Poor match - this plant prefers controlled indoor conditions'
    };
  }
  
  return {
    score: 50,
    status: 'fair' as const,
    explanation: 'May work with extra care and attention'
  };
};

const calculateLightScore = (preferences: PlantPreferences, space: PlantingSpace) => {
  if (!space.light_type) {
    return {
      score: 60,
      status: 'fair' as const,
      explanation: 'Light conditions not specified for this space'
    };
  }
  
  const lightTypes = preferences.light_requirements.types.map(t => t.toLowerCase());
  const spaceLight = space.light_type.toLowerCase();
  
  if (lightTypes.some(type => type.includes('full sun')) && spaceLight.includes('full_sun')) {
    return {
      score: 90,
      status: 'excellent' as const,
      explanation: 'Perfect match - full sun conditions as preferred'
    };
  }
  
  if (lightTypes.some(type => type.includes('partial')) && spaceLight.includes('partial')) {
    return {
      score: 85,
      status: 'excellent' as const,
      explanation: 'Excellent - partial shade conditions match preferences'
    };
  }
  
  if (lightTypes.some(type => type.includes('shade')) && spaceLight.includes('shade')) {
    return {
      score: 90,
      status: 'excellent' as const,
      explanation: 'Perfect - shade conditions as preferred'
    };
  }
  
  // Mismatched light conditions
  if (lightTypes.some(type => type.includes('full sun')) && spaceLight.includes('shade')) {
    return {
      score: 20,
      status: 'poor' as const,
      explanation: 'Poor match - needs much more light than available'
    };
  }
  
  if (lightTypes.some(type => type.includes('shade')) && spaceLight.includes('full_sun')) {
    return {
      score: 35,
      status: 'poor' as const,
      explanation: 'Too much direct sun - may cause leaf burn'
    };
  }
  
  return {
    score: 65,
    status: 'fair' as const,
    explanation: 'Light conditions are acceptable but not optimal'
  };
};

const calculateDrainageScore = (preferences: PlantPreferences, space: PlantingSpace) => {
  const needsFastDrainage = preferences.drainage_needs === 'fast';
  const hasGoodDrainage = space.is_indoor ? space.has_drainage : true;
  
  if (needsFastDrainage && hasGoodDrainage && !space.is_indoor) {
    return {
      score: 90,
      status: 'excellent' as const,
      explanation: 'Excellent drainage for plants that need it'
    };
  }
  
  if (needsFastDrainage && !hasGoodDrainage) {
    return {
      score: 30,
      status: 'poor' as const,
      explanation: 'Poor drainage - may cause root rot'
    };
  }
  
  if (!needsFastDrainage && hasGoodDrainage) {
    return {
      score: 80,
      status: 'good' as const,
      explanation: 'Good drainage supports healthy root growth'
    };
  }
  
  return {
    score: 70,
    status: 'good' as const,
    explanation: 'Adequate drainage for most plants'
  };
};

const calculateSoilScore = (preferences: PlantPreferences, space: PlantingSpace) => {
  if (!space.soil_type) {
    return {
      score: 60,
      status: 'fair' as const,
      explanation: 'Soil type not specified'
    };
  }
  
  const hasMatchingSoil = preferences.soil_types.some(type => 
    type.toLowerCase().includes(space.soil_type!.toLowerCase()) ||
    space.soil_type!.toLowerCase().includes(type.toLowerCase())
  );
  
  if (hasMatchingSoil) {
    return {
      score: 85,
      status: 'excellent' as const,
      explanation: `Excellent - ${space.soil_type} soil matches plant needs`
    };
  }
  
  return {
    score: 55,
    status: 'fair' as const,
    explanation: `${space.soil_type} soil may need amendments for optimal growth`
  };
};

const calculateHumidityScore = (preferences: PlantPreferences, space: PlantingSpace) => {
  const idealHumidity = preferences.humidity.optimal;
  const isHumidRoom = space.is_humid_room;
  
  if (space.is_indoor) {
    if (idealHumidity > 60 && isHumidRoom) {
      return {
        score: 85,
        status: 'excellent' as const,
        explanation: 'High humidity room perfect for moisture-loving plants'
      };
    }
    
    if (idealHumidity < 50 && !isHumidRoom) {
      return {
        score: 80,
        status: 'good' as const,
        explanation: 'Normal indoor humidity suits this plant'
      };
    }
    
    return {
      score: 70,
      status: 'good' as const,
      explanation: 'Indoor humidity is manageable for this plant'
    };
  }
  
  // Outdoor humidity is generally variable
  return {
    score: 75,
    status: 'good' as const,
    explanation: 'Natural outdoor humidity levels'
  };
};

const generateOverallExplanation = (
  plantName: string, 
  space: PlantingSpace, 
  score: number, 
  factors: any[]
): string => {
  const spaceType = space.is_indoor ? 'indoor' : 'outdoor';
  const mainIssues = factors.filter(f => f.status === 'poor').map(f => f.name.toLowerCase());
  const strengths = factors.filter(f => f.status === 'excellent').map(f => f.name.toLowerCase());
  
  if (score >= 80) {
    return `${plantName} is an excellent match for your ${spaceType} ${space.name}. ${strengths.length > 0 ? `Particularly good: ${strengths.join(', ')}.` : ''}`;
  } else if (score >= 65) {
    return `${plantName} is a good match for ${space.name} with some considerations. ${mainIssues.length > 0 ? `Pay attention to: ${mainIssues.join(', ')}.` : ''}`;
  } else if (score >= 50) {
    return `${plantName} might work in ${space.name} but will need extra care. Main challenges: ${mainIssues.join(', ')}.`;
  } else {
    return `${plantName} is not well-suited for ${space.name}. Major issues with: ${mainIssues.join(', ')}. Consider a different space or plant.`;
  }
};
