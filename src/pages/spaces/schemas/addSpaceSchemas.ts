
import * as z from "zod";

// Step 1 Schema: Basic Info
export const basicInfoSchema = z.object({
  name: z.string().min(2, {
    message: "Space name must be at least 2 characters.",
  }),
  is_indoor: z.boolean(),
});

// Step 2 Schema: Environmental Conditions
export const indoorEnvironmentSchema = z.object({
  is_humid_room: z.boolean(),
  window_directions: z.array(z.string()).min(1, { message: "Please select at least one window direction." }),
  overall_light_level: z.number().min(0).max(4), // 0: Very Dark, 1: Dim, 2: Moderate, 3: Bright, 4: Very Bright
  draft_level: z.number().min(0).max(3), // 0: None, 1: Low, 2: Medium, 3: High
});

// Helper schema for light distribution validation - using hours format
const lightDistributionSeasonSchema = z.object({
  full_sun_hours: z.number().min(0).max(12),
  filtered_light_hours: z.number().min(0).max(12),
});

export const outdoorEnvironmentSchema = z.object({
  // Physical Space
  size: z.string().optional(),
  size_dimensions: z.object({
    width: z.number().optional(),
    depth: z.number().optional(),
    diameter: z.number().optional(),
    units: z.string().optional(),
  }).optional(),
  ground_type: z.string().min(1, { message: "Please select ground type." }),
  slope_grade: z.number().min(0).max(2).optional(), // 0: Flat, 1: Gentle Slope, 2: Steep
  
  // Container-specific fields (only when ground_type is "pot_container")
  container_diameter: z.string().optional(),
  container_depth: z.string().optional(),
  custom_diameter_value: z.number().min(1).optional(), // Actual diameter when "custom" is selected
  custom_depth_value: z.number().min(1).optional(), // Actual depth when "custom" is selected
  container_height: z.number().optional(),
  container_width: z.number().optional(),
  container_material: z.string().optional(),
  container_has_drainage: z.boolean().optional(),
  
  // Soil & Growing Medium
  soil_type: z.string().optional(),
  soil_ph: z.number().min(4).max(9).optional(), // pH scale 4.0-9.0 in 0.5 increments
  soil_depth: z.number().min(0).max(2).optional(), // 0: Shallow <6", 1: Medium 6-12", 2: Deep >12"
  
  // Water Management
  rain_exposure: z.number().min(0).max(2).optional(), // 0: Protected, 1: Partial, 2: Full
  irrigation: z.string().optional(),
  water_retention: z.number().min(0).max(2).optional(), // 0: Drains Fast, 1: Moderate, 2: Stays Wet
  
  // Environmental Conditions - Light Distribution with Hours
  light_distribution: z.object({
    summer: lightDistributionSeasonSchema.optional(),
    winter: lightDistributionSeasonSchema.optional(),
  }).optional(),
  wind_level: z.number().min(0).max(2).optional(), // 0: Low, 1: Medium, 2: High
});

// Step 3 Schema: Container Details (Indoor only)
export const containerSchema = z.object({
  pot_type: z.string().min(1, { message: "Please select a pot type." }),
  size_dimensions: z.object({
    width: z.number().min(1, { message: "Width is required." }),
    depth: z.number().min(1, { message: "Depth is required." }),
  }),
  has_drainage: z.boolean(), // Moved from indoor environment to container step
});
