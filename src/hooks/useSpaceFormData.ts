
import { useState } from "react";
import { PlantingSpace } from "@/types";
import { useMeasurements } from "@/hooks/useMeasurements";

export const useSpaceFormData = (currentSpace: PlantingSpace | null) => {
  const { convertFromStandardUnit } = useMeasurements();
  const [step, setStep] = useState(1);
  const [isIndoor, setIsIndoor] = useState(true);
  const [formData, setFormData] = useState<any>({});
  const [originalSpaceData, setOriginalSpaceData] = useState<PlantingSpace | null>(null);

  const initializeFormData = (space: PlantingSpace) => {
    setIsIndoor(space.is_indoor);
    setOriginalSpaceData(space); // Store original for comparison
    
    // Comprehensive mapping for all fields with proper type conversion
    const formattedFormData = {
      // Basic info
      name: space.name || "",
      is_indoor: space.is_indoor,
      
      // Indoor specific fields
      is_humid_room: space.is_humid_room || false,
      window_directions: space.window_directions || [],
      overall_light_level: space.overall_light_level || 2,
      
      // Outdoor physical space fields
      size: space.size || "",
      ground_type: space.ground_type || "",
      slope_grade: space.slope_grade || 0,
      
      // Container fields
      container_diameter: space.container_diameter || "",
      container_depth: space.container_depth || "",
      container_height: space.container_height || undefined,
      container_width: space.container_width || undefined,
      container_material: space.container_material || "",
      container_has_drainage: space.container_has_drainage ?? false,
      
      // Custom container dimension values - reverse-map from size_dimensions for edit mode
      // Check if units are explicitly stored (new data), otherwise assume legacy values might not be converted
      custom_diameter_value: space.container_diameter === 'custom' && space.size_dimensions?.diameter 
        ? (space.size_dimensions.units === 'inches' 
            ? space.size_dimensions.diameter // Already in inches, will be displayed via convertFromStandardUnit in the input
            : space.size_dimensions.diameter) // Legacy: keep as-is
        : undefined,
      custom_depth_value: space.container_depth === 'custom' && space.size_dimensions?.depth 
        ? (space.size_dimensions.units === 'inches'
            ? space.size_dimensions.depth // Already in inches, will be displayed via convertFromStandardUnit in the input
            : space.size_dimensions.depth) // Legacy: keep as-is
        : undefined,
      
      // Soil fields
      soil_type: space.soil_type || "",
      soil_ph: space.soil_ph || 6.5,
      soil_depth: space.soil_depth || 1,
      
      // Water management fields
      rain_exposure: typeof space.rain_exposure === 'string' ? 
        (space.rain_exposure === 'protected' ? 0 : space.rain_exposure === 'exposed' ? 2 : 1) : 
        (space.rain_exposure || 2),
      irrigation: space.irrigation || "",
      water_retention: space.water_retention || 1,
      
      // Environmental conditions
      sun_exposure: space.sun_exposure || { summer: 4, winter: 2 },
      wind_level: typeof space.wind_level === 'string' ? 
        (space.wind_level === 'low' ? 0 : space.wind_level === 'medium' ? 1 : 2) : 
        (space.wind_level || 0),
      light_type: space.light_type || "partial_shade",
      
      // Light distribution with proper structure
      light_distribution: space.light_distribution || {
        summer: {
          full_sun_hours: 0,
          filtered_light_hours: 0,
        },
        winter: {
          full_sun_hours: 0,
          filtered_light_hours: 0,
        },
      },
      
      // Size dimensions - convert from stored inches back to display units (cm) with rounding
      size_dimensions: {
        width: space.size_dimensions?.width ? Math.round(convertFromStandardUnit(space.size_dimensions.width)) : undefined,
        depth: space.size_dimensions?.depth ? Math.round(convertFromStandardUnit(space.size_dimensions.depth)) : undefined,
        length: space.size_dimensions?.length ? Math.round(convertFromStandardUnit(space.size_dimensions.length)) : undefined
      }
    };
    
    console.log("EditSpace - Setting formatted form data:", formattedFormData);
    setFormData(formattedFormData);
  };

  const updateFormData = (newData: any) => {
    const updatedFormData = { ...formData, ...newData };
    setFormData(updatedFormData);
    return updatedFormData;
  };

  const getChanges = () => {
    if (!originalSpaceData) return {};
    
    const changes: any = {};
    
    // Compare each field and track changes
    Object.keys(formData).forEach(key => {
      const originalValue = originalSpaceData[key as keyof PlantingSpace];
      const currentValue = formData[key];
      
      // Handle different data types for comparison
      if (key === 'light_distribution') {
        if (JSON.stringify(originalValue) !== JSON.stringify(currentValue)) {
          changes[key] = { from: originalValue, to: currentValue };
        }
      } else if (key === 'size_dimensions') {
        if (JSON.stringify(originalValue) !== JSON.stringify(currentValue)) {
          changes[key] = { from: originalValue, to: currentValue };
        }
      } else if (Array.isArray(currentValue)) {
        if (JSON.stringify(originalValue) !== JSON.stringify(currentValue)) {
          changes[key] = { from: originalValue, to: currentValue };
        }
      } else if (originalValue !== currentValue) {
        changes[key] = { from: originalValue, to: currentValue };
      }
    });
    
    return changes;
  };

  return {
    step,
    setStep,
    isIndoor,
    setIsIndoor,
    formData,
    originalSpaceData,
    initializeFormData,
    updateFormData,
    getChanges
  };
};
