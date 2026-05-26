
import { useAuth } from "@/context/AuthContext";
import { MeasurementPreferences } from "@/types";

export const useMeasurements = () => {
  const { user } = useAuth();
  const preferences: MeasurementPreferences = user?.measurement_preferences || {
    weight: 'metric',
    volume: 'metric', 
    temperature: 'celsius',
    distance: 'metric'
  };

  // Temperature conversions
  const formatTemperature = (celsius: number): string => {
    if (preferences.temperature === 'celsius') {
      return `${Math.round(celsius)}°C`;
    } else {
      const fahrenheit = (celsius * 9/5) + 32;
      return `${Math.round(fahrenheit)}°F`;
    }
  };

  const formatTemperatureRange = (minC: number, maxC: number): string => {
    if (preferences.temperature === 'celsius') {
      return `${Math.round(minC)}°C to ${Math.round(maxC)}°C`;
    } else {
      const minF = (minC * 9/5) + 32;
      const maxF = (maxC * 9/5) + 32;
      return `${Math.round(minF)}°F to ${Math.round(maxF)}°F`;
    }
  };

  // Distance conversions
  const formatDistance = (inches: number): string => {
    if (preferences.distance === 'metric') {
      const cm = inches * 2.54;
      return `${Math.round(cm)} cm`;
    } else {
      return `${inches} inches`;
    }
  };

  const getDistanceUnit = (): string => {
    return preferences.distance === 'metric' ? 'cm' : 'inches';
  };

  const convertInputToStandardUnit = (value: number): number => {
    // Convert input value to inches (our standard storage unit)
    if (preferences.distance === 'metric') {
      return value / 2.54; // cm to inches
    }
    return value; // already in inches
  };

  const convertFromStandardUnit = (inches: number): number => {
    // Convert from inches to display unit
    if (preferences.distance === 'metric') {
      return Math.round(inches * 2.54); // inches to cm
    }
    return inches;
  };

  // Area conversions
  const formatArea = (sqFeet: number): string => {
    if (preferences.distance === 'metric') {
      const sqMeters = sqFeet * 0.092903;
      return `${sqMeters.toFixed(1)} sq m`;
    } else {
      return `${sqFeet} sq ft`;
    }
  };

  const getAreaUnit = (): string => {
    return preferences.distance === 'metric' ? 'sq m' : 'sq ft';
  };

  // Space size options with dynamic units and standardized object references
  const getSpaceSizeOptions = () => {
    if (preferences.distance === 'metric') {
      return [
        { value: "windowsill", label: "Windowsill (0.1-0.5 sq m)" },
        { value: "small", label: "Laptop (0.3-0.5 sq m)" },
        { value: "medium", label: "Office desk (1-2 sq m)" },
        { value: "large", label: "Queen bed (3-4 sq m)" },
        { value: "huge", label: "Parking space (12-15 sq m)" },
        { value: "custom", label: "Custom dimensions" }
      ];
    } else {
      return [
        { value: "windowsill", label: "Windowsill (1-5 sq ft)" },
        { value: "small", label: "Laptop (3-5 sq ft)" },
        { value: "medium", label: "Office desk (10-20 sq ft)" },
        { value: "large", label: "Queen bed (30-45 sq ft)" },
        { value: "huge", label: "Parking space (130-160 sq ft)" },
        { value: "custom", label: "Custom dimensions" }
      ];
    }
  };

  // Container-specific size options
  const getContainerSizeOptions = () => {
    if (preferences.distance === 'metric') {
      return [
        { value: "small_pot", label: "Small Pot (15-20 cm diameter)" },
        { value: "medium_pot", label: "Medium Pot (25-30 cm diameter)" },
        { value: "large_pot", label: "Large Pot (35-40 cm diameter)" },
        { value: "extra_large_pot", label: "Extra Large Pot (45+ cm diameter)" },
        { value: "custom", label: "Custom pot dimensions" }
      ];
    } else {
      return [
        { value: "small_pot", label: "Small Pot (6-8 inch diameter)" },
        { value: "medium_pot", label: "Medium Pot (10-12 inch diameter)" },
        { value: "large_pot", label: "Large Pot (14-16 inch diameter)" },
        { value: "extra_large_pot", label: "Extra Large Pot (18+ inch diameter)" },
        { value: "custom", label: "Custom pot dimensions" }
      ];
    }
  };

  // Container-specific diameter options
  const getContainerDiameterOptions = () => {
    if (preferences.distance === 'metric') {
      return [
        { value: "small", label: "Small (15-20 cm)" },
        { value: "medium", label: "Medium (25-30 cm)" },
        { value: "large", label: "Large (35-40 cm)" },
        { value: "extra_large", label: "Extra Large (45+ cm)" },
        { value: "custom", label: "Custom diameter" }
      ];
    } else {
      return [
        { value: "small", label: "Small (6-8 inches)" },
        { value: "medium", label: "Medium (10-12 inches)" },
        { value: "large", label: "Large (14-16 inches)" },
        { value: "extra_large", label: "Extra Large (18+ inches)" },
        { value: "custom", label: "Custom diameter" }
      ];
    }
  };

  // Container-specific depth options
  const getContainerDepthOptions = () => {
    if (preferences.distance === 'metric') {
      return [
        { value: "shallow", label: "Shallow (10-15 cm)" },
        { value: "medium", label: "Medium (20-25 cm)" },
        { value: "deep", label: "Deep (30-35 cm)" },
        { value: "extra_deep", label: "Extra Deep (40+ cm)" },
        { value: "custom", label: "Custom depth" }
      ];
    } else {
      return [
        { value: "shallow", label: "Shallow (4-6 inches)" },
        { value: "medium", label: "Medium (8-10 inches)" },
        { value: "deep", label: "Deep (12-14 inches)" },
        { value: "extra_deep", label: "Extra Deep (16+ inches)" },
        { value: "custom", label: "Custom depth" }
      ];
    }
  };

  // Hardiness zone temperature conversion
  const getHardinessZoneLabel = (zone: string): string => {
    const zoneData: Record<string, { min: number, max: number }> = {
      "1a": { min: -51.1, max: -48.3 },
      "1b": { min: -48.3, max: -45.6 },
      "2a": { min: -45.6, max: -42.8 },
      "2b": { min: -42.8, max: -40 },
      "3a": { min: -40, max: -37.2 },
      "3b": { min: -37.2, max: -34.4 },
      "4a": { min: -34.4, max: -31.7 },
      "4b": { min: -31.7, max: -28.9 },
      "5a": { min: -28.9, max: -26.1 },
      "5b": { min: -26.1, max: -23.3 },
      "6a": { min: -23.3, max: -20.6 },
      "6b": { min: -20.6, max: -17.8 },
      "7a": { min: -17.8, max: -15 },
      "7b": { min: -15, max: -12.2 },
      "8a": { min: -12.2, max: -9.4 },
      "8b": { min: -9.4, max: -6.7 },
      "9a": { min: -6.7, max: -3.9 },
      "9b": { min: -3.9, max: -1.1 },
      "10a": { min: -1.1, max: 1.7 },
      "10b": { min: 1.7, max: 4.4 },
      "11a": { min: 4.4, max: 7.2 },
      "11b": { min: 7.2, max: 10 }
    };

    const data = zoneData[zone];
    if (!data) return `Zone ${zone}`;
    
    return `Zone ${zone} (${formatTemperatureRange(data.min, data.max)})`;
  };

  const getHardinessZoneOptions = () => {
    const zones = [
      "1a", "1b", "2a", "2b", "3a", "3b", "4a", "4b", 
      "5a", "5b", "6a", "6b", "7a", "7b", "8a", "8b", 
      "9a", "9b", "10a", "10b", "11a", "11b"
    ];

    return zones.map(zone => ({
      value: zone,
      label: `Zone ${zone}`
    }));
  };

  // Weight conversions
  const formatWeight = (grams: number): string => {
    if (preferences.weight === 'metric') {
      if (grams >= 1000) {
        return `${(grams / 1000).toFixed(1)} kg`;
      }
      return `${grams} g`;
    } else {
      const ounces = grams * 0.035274;
      if (ounces >= 16) {
        const pounds = ounces / 16;
        return `${pounds.toFixed(1)} lbs`;
      }
      return `${ounces.toFixed(1)} oz`;
    }
  };

  // Volume conversions
  const formatVolume = (milliliters: number): string => {
    if (preferences.volume === 'metric') {
      if (milliliters >= 1000) {
        return `${(milliliters / 1000).toFixed(1)} L`;
      }
      return `${milliliters} ml`;
    } else {
      const fluidOunces = milliliters * 0.033814;
      if (fluidOunces >= 128) {
        const gallons = fluidOunces / 128;
        return `${gallons.toFixed(1)} gal`;
      }
      return `${fluidOunces.toFixed(1)} fl oz`;
    }
  };

  return {
    preferences,
    formatTemperature,
    formatTemperatureRange,
    formatDistance,
    formatArea,
    formatWeight,
    formatVolume,
    getDistanceUnit,
    getAreaUnit,
    getSpaceSizeOptions,
    getContainerSizeOptions,
    getContainerDiameterOptions,
    getContainerDepthOptions,
    getHardinessZoneLabel,
    getHardinessZoneOptions,
    convertInputToStandardUnit,
    convertFromStandardUnit
  };
};
