
export type LightDistributionField = 'full_sun_hours' | 'filtered_light_hours';

export type Season = 'summer' | 'winter';

export interface LightDistributionValue {
  full_sun_hours: number;
  filtered_light_hours: number;
}

export interface LightDistributionData {
  summer: LightDistributionValue;
  winter: LightDistributionValue;
}
