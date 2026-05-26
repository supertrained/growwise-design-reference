
export const getSliderLabel = (category: string, value: number): string => {
  const labels: Record<string, Record<number, string>> = {
    slope_grade: {
      0: "Flat",
      1: "Gentle Slope",
      2: "Steep"
    },
    soil_depth: {
      0: "Shallow (<6 inches)",
      1: "Medium (6-12 inches)",
      2: "Deep (>12 inches)"
    },
    rain_exposure: {
      0: "Protected - Covered/shielded",
      1: "Partial - Some coverage", 
      2: "Full - Completely exposed"
    },
    water_retention: {
      0: "Drains Fast - Water flows away quickly",
      1: "Moderate - Average drainage",
      2: "Stays Wet - Water pools/sits"
    },
    wind_level: {
      0: "Low - Minimal air movement",
      1: "Medium - Moderate breeze",
      2: "High - Strong/gusty winds"
    },
    overall_light_level: {
      0: "Very Dark - Minimal natural light",
      1: "Dim - Low light levels",
      2: "Moderate - Average room brightness",
      3: "Bright - Good natural light",
      4: "Very Bright - Abundant natural light"
    }
  };

  return labels[category]?.[value] || "Unknown";
};

export const getSoilPHLabel = (ph: number): string => {
  if (ph < 6) return `${ph.toFixed(1)} - Acidic`;
  if (ph <= 7) return `${ph.toFixed(1)} - Neutral`;
  return `${ph.toFixed(1)} - Alkaline`;
};

export const getSoilDepthLabel = (value: number, isMetric: boolean): string => {
  if (isMetric) {
    const metricLabels: Record<number, string> = {
      0: "Shallow (<15 cm)",
      1: "Medium (15-30 cm)",
      2: "Deep (>30 cm)"
    };
    return metricLabels[value] || "Unknown";
  }
  const imperialLabels: Record<number, string> = {
    0: "Shallow (<6 inches)",
    1: "Medium (6-12 inches)",
    2: "Deep (>12 inches)"
  };
  return imperialLabels[value] || "Unknown";
};

export const getGroundTypeOptions = () => [
  { value: "pot_container", label: "Pot/Container" },
  { value: "raised_bed", label: "Raised Bed" },
  { value: "in_ground", label: "In-Ground" }
];

export const getContainerMaterialOptions = () => [
  { value: "plastic", label: "Plastic" },
  { value: "ceramic", label: "Ceramic" },
  { value: "terracotta", label: "Terracotta" },
  { value: "wood", label: "Wood" },
  { value: "metal", label: "Metal" },
  { value: "fiberglass", label: "Fiberglass" },
  { value: "fabric", label: "Fabric/Grow Bag" }
];

export const getSoilTypeOptions = (groundType?: string) => {
  const baseOptions = [
    { value: "clay", label: "Clay - Heavy, holds water" },
    { value: "silt", label: "Silt - Fine particles" },
    { value: "loam", label: "Loam - Rich, balanced" },
    { value: "sandy", label: "Sandy - Light, drains quickly" },
    { value: "rocky", label: "Rocky - Thin layer over rock" },
    { value: "raised_bed_mix", label: "Raised Bed Mix - Enriched blend" }
  ];

  if (groundType === "pot_container") {
    return [
      ...baseOptions,
      { value: "potting_mix", label: "Potting Mix - Container-specific blend" }
    ];
  }

  return baseOptions;
};

export const getIrrigationOptions = () => [
  { value: "none", label: "None" },
  { value: "sprinkler", label: "Sprinkler - Overhead watering" },
  { value: "drip", label: "Drip - Targeted watering" },
  { value: "other", label: "Other system" }
];

export const getSunExposureTypeOptions = () => [
  { value: "deep_shade", label: "Deep Shade - Less than 2 hours indirect light" },
  { value: "partial_shade", label: "Partial Shade - 2-4 hours morning/evening sun" },
  { value: "filtered_light", label: "Filtered Light - Bright but indirect through trees/structures" },
  { value: "partial_sun", label: "Partial Sun - 4-6 hours direct sun" },
  { value: "full_sun", label: "Full Sun - 6+ hours direct sun" }
];

export const getWindowDirectionOptions = () => [
  { value: "north", label: "North - Cool, indirect light" },
  { value: "east", label: "East - Morning sun" },
  { value: "south", label: "South - Bright, direct light" },
  { value: "west", label: "West - Afternoon sun" },
  { value: "no_window", label: "No windows" }
];
