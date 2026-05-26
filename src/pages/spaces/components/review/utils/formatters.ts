
export const getExposureLabel = (hours: number) => {
  if (hours === 0) return "Complete shade";
  if (hours <= 2) return "Deep shade";
  if (hours <= 4) return "Partial shade";
  if (hours <= 5) return "Moderate sun";
  return "Full sun";
};

export const getLightLevelLabel = (level: number) => {
  const labels = {
    0: "Very Dark",
    1: "Dim", 
    2: "Moderate",
    3: "Bright",
    4: "Very Bright"
  };
  return labels[level as keyof typeof labels] || "Unknown";
};

export const getDraftLevelLabel = (level: number) => {
  const labels: Record<number, string> = {
    0: "None",
    1: "Low",
    2: "Medium",
    3: "High"
  };
  return labels[level] ?? "None";
};

export const getWindowDirectionsLabel = (directions: string[]) => {
  if (!directions || directions.length === 0) return "None";
  return directions.map(dir => dir.charAt(0).toUpperCase() + dir.slice(1)).join(", ");
};

export const getLightDistributionSummary = (distribution: any) => {
  if (!distribution) return "Not specified";
  
  const parts = [];
  if (distribution.full_sun_hours > 0) {
    parts.push(`${distribution.full_sun_hours} hours Full Sun`);
  }
  if (distribution.filtered_light_hours > 0) {
    parts.push(`${distribution.filtered_light_hours} hours Filtered Light`);
  }
  
  return parts.length > 0 ? parts.join(", ") : "No direct light";
};

export const getSliderLabel = (field: string, value: number) => {
  const labels: Record<string, Record<number, string>> = {
    slope_grade: { 0: "Flat", 1: "Gentle Slope", 2: "Steep" },
    rain_exposure: { 0: "Protected", 1: "Partial", 2: "Full Exposure" },
    water_retention: { 0: "Drains Fast", 1: "Moderate", 2: "Stays Wet" },
    wind_level: { 0: "Low", 1: "Medium", 2: "High" }
  };
  return labels[field]?.[value] || "Unknown";
};

export const getSoilDepthLabel = (value: number, isMetric: boolean) => {
  if (isMetric) {
    const metricLabels: Record<number, string> = {
      0: "Shallow (<15 cm)",
      1: "Medium (15-30 cm)",
      2: "Deep (>30 cm)"
    };
    return metricLabels[value] || "Unknown";
  }
  const imperialLabels: Record<number, string> = {
    0: "Shallow (<6\")",
    1: "Medium (6-12\")",
    2: "Deep (>12\")"
  };
  return imperialLabels[value] || "Unknown";
};

export const getGroundTypeLabel = (type: string) => {
  const types: Record<string, string> = {
    'pot_container': 'Pot/Container',
    'raised_bed': 'Raised Bed',
    'in_ground': 'In-Ground'
  };
  return types[type] || type;
};

export const getSizeLabel = (size: string) => {
  const sizes: Record<string, string> = {
    'windowsill': 'Windowsill',
    'small': 'Small',
    'medium': 'Medium', 
    'large': 'Large',
    'huge': 'Huge',
    'custom': 'Custom',
    'small_pot': 'Small Pot',
    'medium_pot': 'Medium Pot',
    'large_pot': 'Large Pot',
    'extra_large_pot': 'Extra Large Pot'
  };
  return sizes[size] || size;
};

export const getContainerDimensionLabel = (dimension: string) => {
  const dimensions: Record<string, string> = {
    'small': 'Small',
    'medium': 'Medium',
    'large': 'Large',
    'extra_large': 'Extra Large',
    'shallow': 'Shallow',
    'deep': 'Deep',
    'extra_deep': 'Extra Deep',
    'custom': 'Custom'
  };
  return dimensions[dimension] || dimension;
};

export const getSoilTypeLabel = (type: string) => {
  const types: Record<string, string> = {
    'clay': 'Clay',
    'silt': 'Silt',
    'loam': 'Loam',
    'sandy': 'Sandy',
    'rocky': 'Rocky',
    'raised_bed_mix': 'Raised Bed Mix',
    'potting_mix': 'Potting Mix'
  };
  return types[type] || type;
};

export const getIrrigationLabel = (type: string) => {
  const types: Record<string, string> = {
    'none': 'None - Rain only',
    'sprinkler': 'Sprinkler',
    'drip': 'Drip irrigation'
  };
  return types[type] || type;
};

export const formatDimensions = (
  dimensions: any, 
  options?: { 
    isMetric?: boolean;
    formatDistance?: (inches: number) => string;
  }
) => {
  if (!dimensions) return "Not specified";
  
  const { isMetric = true, formatDistance } = options || {};
  
  const parts = [];
  
  // For width/depth (used for raised beds, in-ground)
  if (dimensions.width) {
    if (formatDistance) {
      parts.push(formatDistance(dimensions.width));
    } else {
      // Fallback: convert from inches to preferred unit
      const value = isMetric 
        ? Math.round(dimensions.width * 2.54) 
        : Math.round(dimensions.width);
      const unit = isMetric ? 'cm' : 'in';
      parts.push(`${value}${unit}`);
    }
  }
  if (dimensions.depth && !dimensions.diameter) { // depth as length, not pot depth
    if (formatDistance) {
      parts.push(formatDistance(dimensions.depth));
    } else {
      const value = isMetric 
        ? Math.round(dimensions.depth * 2.54) 
        : Math.round(dimensions.depth);
      const unit = isMetric ? 'cm' : 'in';
      parts.push(`${value}${unit}`);
    }
  }
  
  return parts.length > 0 ? parts.join(" × ") : "Not specified";
};

export const formatChangeValue = (field: string, value: any) => {
  switch (field) {
    case 'is_humid_room':
    case 'container_has_drainage':
      return value ? "Yes" : "No";
    case 'window_directions':
      return getWindowDirectionsLabel(value);
    case 'overall_light_level':
      return getLightLevelLabel(value);
    case 'draft_level':
      return getDraftLevelLabel(value);
    case 'ground_type':
      return getGroundTypeLabel(value);
    case 'size':
      return getSizeLabel(value);
    case 'soil_type':
      return getSoilTypeLabel(value);
    case 'irrigation':
      return getIrrigationLabel(value);
    case 'slope_grade':
    case 'soil_depth':
    case 'rain_exposure':
    case 'water_retention':
    case 'wind_level':
      return getSliderLabel(field, value);
    case 'size_dimensions':
      return formatDimensions(value);
    case 'light_distribution':
      return value ? `Summer: ${getLightDistributionSummary(value.summer)}, Winter: ${getLightDistributionSummary(value.winter)}` : "Not specified";
    default:
      return value?.toString() || "Not specified";
  }
};
