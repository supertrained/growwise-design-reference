
import { UseFormReturn } from "react-hook-form";
import * as z from "zod";
import { outdoorEnvironmentSchema } from "../../../schemas/addSpaceSchemas";
import { LightDistributionField, Season } from "../types";

export const useLightDistributionLogic = (
  form: UseFormReturn<z.infer<typeof outdoorEnvironmentSchema>>,
  season: Season
) => {
  const currentDistribution = form.watch(`light_distribution.${season}`);
  
  const updateHours = (
    field: LightDistributionField,
    newValue: number
  ) => {
    // Round to nearest 0.5 hour
    const roundedValue = Math.round(newValue * 2) / 2;
    
    const current = currentDistribution || { full_sun_hours: 0, filtered_light_hours: 0 };
    const updated = { ...current, [field]: roundedValue };
    
    form.setValue(`light_distribution.${season}`, updated);
  };

  return {
    currentDistribution,
    updateHours
  };
};
