/**
 * Feature flags configuration
 * 
 * This file controls the visibility of various features throughout the application.
 * Toggle these flags to enable/disable features without removing code.
 */

export interface FeatureFlags {
  // Plant-related features
  SHOW_POPULAR_PLANTS: boolean;
  SHOW_WISHLIST: boolean;
  SHOW_PLANT_RECOMMENDATIONS: boolean;
  
  // Dashboard features
  SHOW_GARDEN_ANALYTICS: boolean;
  SHOW_WEATHER_INTEGRATION: boolean;
  
  // Social features
  SHOW_COMMUNITY_FEATURES: boolean;
  SHOW_PLANT_SHARING: boolean;
}

export const DEFAULT_FEATURE_FLAGS: FeatureFlags = {
  // Plant features - popular plants currently hidden
  SHOW_POPULAR_PLANTS: false, // 🚫 Hidden for now - can be re-enabled easily
  SHOW_WISHLIST: true,
  SHOW_PLANT_RECOMMENDATIONS: true,
  
  // Dashboard features
  SHOW_GARDEN_ANALYTICS: true,
  SHOW_WEATHER_INTEGRATION: true,
  
  // Social features
  SHOW_COMMUNITY_FEATURES: true,
  SHOW_PLANT_SHARING: true,
};

/**
 * Environment-based feature flag overrides
 * You can override flags based on environment variables if needed
 */
export const getFeatureFlags = (): FeatureFlags => {
  const flags = { ...DEFAULT_FEATURE_FLAGS };
  
  // Override from environment variables if needed
  if (typeof window !== 'undefined') {
    // Client-side overrides (localStorage for development)
    const stored = localStorage.getItem('featureFlags');
    if (stored) {
      try {
        const overrides = JSON.parse(stored);
        Object.assign(flags, overrides);
      } catch (e) {
        console.warn('Invalid feature flags in localStorage:', e);
      }
    }
  }
  
  return flags;
};

export type FeatureFlagKey = keyof FeatureFlags;