
import { Sun, TreePine } from "lucide-react";
import { LightDistributionField } from "./types";

export interface LightTypeConfig {
  key: LightDistributionField;
  label: string;
  description: string;
  icon: typeof Sun;
  color: string;
  bgColor: string;
}

export const lightTypes: LightTypeConfig[] = [
  {
    key: 'full_sun_hours',
    label: 'Full Sun Hours',
    description: 'Hours of direct, unobstructed sunlight per day',
    icon: Sun,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50'
  },
  {
    key: 'filtered_light_hours',
    label: 'Filtered Light Hours',
    description: 'Hours of dappled light through leaves or partial shade per day',
    icon: TreePine,
    color: 'text-green-600',
    bgColor: 'bg-green-50'
  }
];
