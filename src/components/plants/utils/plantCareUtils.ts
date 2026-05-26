
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { useMemo } from "react";

// Memoized dimension formatting for better performance
export const formatDimensions = (dimensions: any) => {
  if (!dimensions || typeof dimensions !== 'object') return null;
  if (dimensions.min_value && dimensions.max_value) {
    return `${dimensions.min_value} - ${dimensions.max_value} ${dimensions.unit}`;
  }
  return null;
};

// Optimized watering benchmark formatting
export const formatWateringBenchmark = (benchmark: any) => {
  if (!benchmark) return null;
  return `Water every ${benchmark.value} ${benchmark.unit}`;
};

// Cached hunger level calculation to avoid repeated computations
const hungerLevelCache = new Map<string, { level: string; description: string }>();

export const getHungerLevel = (growthRate: string, maintenance: string) => {
  const cacheKey = `${growthRate || ''}-${maintenance || ''}`;
  
  if (hungerLevelCache.has(cacheKey)) {
    return hungerLevelCache.get(cacheKey)!;
  }

  let result;
  if (growthRate?.toLowerCase().includes('high')) {
    result = { level: 'High', description: 'Requires regular fertilization for optimal growth' };
  } else if (growthRate?.toLowerCase().includes('low') && maintenance?.toLowerCase().includes('low')) {
    result = { level: 'Low', description: 'Minimal fertilization needs' };
  } else {
    result = { level: 'Moderate', description: 'Benefits from occasional fertilization' };
  }

  hungerLevelCache.set(cacheKey, result);
  return result;
};

// Optimized care level styling with cached results
const careLevelStyleCache = new Map<string, string>();

export const getCareLevel = (careLevel?: string) => {
  const level = careLevel?.toLowerCase() || '';
  
  if (careLevelStyleCache.has(level)) {
    return careLevelStyleCache.get(level)!;
  }

  const colorMap = {
    easy: "bg-green-100 text-green-700 border-green-300",
    medium: "bg-amber-100 text-amber-700 border-amber-300",
    hard: "bg-red-100 text-red-700 border-red-300"
  };

  const result = colorMap[level as keyof typeof colorMap] || "bg-gray-100 text-gray-700 border-gray-300";
  careLevelStyleCache.set(level, result);
  return result;
};

// Optimized maturity badge colors with memoization
export const getMaturityBadgeColor = (stage: string) => {
  switch (stage) {
    case 'seed':
      return "bg-gray-100 text-gray-600 border-gray-300";
    case 'seedling':
      return "bg-emerald-100 text-emerald-600 border-emerald-300";
    case 'young':
      return "bg-sky-100 text-sky-600 border-sky-300";
    case 'mature':
      return "bg-amber-100 text-amber-600 border-amber-300";
    default:
      return "bg-gray-100 text-gray-600 border-gray-300";
  }
};

// Cached color badge mapping for better performance
const colorBadgeCache = new Map<string, string>();

export const getColorBadge = (color: string) => {
  const lowerColor = color.toLowerCase();
  
  if (colorBadgeCache.has(lowerColor)) {
    return colorBadgeCache.get(lowerColor)!;
  }

  const colorMap: Record<string, string> = {
    'dark-green': 'bg-green-800 text-white',
    'light-green': 'bg-green-200 text-green-800',
    'green': 'bg-green-500 text-white',
    'dark-brown': 'bg-amber-800 text-white',
    'brown': 'bg-amber-600 text-white',
    'red': 'bg-red-500 text-white',
    'yellow': 'bg-yellow-400 text-yellow-800',
    'purple': 'bg-purple-500 text-white',
    'white': 'bg-gray-100 text-gray-800 border',
    'pink': 'bg-pink-400 text-white',
  };

  const result = colorMap[lowerColor] || 'bg-gray-400 text-white';
  colorBadgeCache.set(lowerColor, result);
  return result;
};

// Optimized date formatting with memoization
const dateFormatCache = new Map<string, string>();

export const formatDate = (dateString: string) => {
  if (dateFormatCache.has(dateString)) {
    return dateFormatCache.get(dateString)!;
  }

  const date = new Date(dateString);
  const result = date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  dateFormatCache.set(dateString, result);
  return result;
};

// Optimized days calculation with caching
const dayCalculationCache = new Map<string, number>();

export const calculateDaysFromPlanting = (plantingDate: string) => {
  const today = new Date().toDateString();
  const cacheKey = `${plantingDate}-${today}`;
  
  if (dayCalculationCache.has(cacheKey)) {
    return dayCalculationCache.get(cacheKey)!;
  }

  const plantingDateObj = new Date(plantingDate);
  const todayObj = new Date();
  const diffTime = Math.abs(todayObj.getTime() - plantingDateObj.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  dayCalculationCache.set(cacheKey, diffDays);
  return diffDays;
};

// Hook for optimized plant care calculations
export const usePlantCareCalculations = (plantDetails: PlantSpeciesDetails | null) => {
  return useMemo(() => {
    if (!plantDetails) return null;

    return {
      dimensions: formatDimensions(plantDetails.dimensions),
      wateringBenchmark: formatWateringBenchmark(plantDetails.watering_general_benchmark),
      hungerLevel: getHungerLevel(plantDetails.growth_rate, plantDetails.maintenance),
      careLevel: getCareLevel(plantDetails.care_level)
    };
  }, [plantDetails]);
};
