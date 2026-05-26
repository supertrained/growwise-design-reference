import { useState, useEffect } from 'react';
import { getFeatureFlags, FeatureFlags, FeatureFlagKey } from '@/config/featureFlags';

/**
 * Hook for accessing feature flags throughout the application
 * 
 * Usage:
 * const { isEnabled, flags } = useFeatureFlags();
 * 
 * // Check specific flag
 * if (isEnabled('SHOW_POPULAR_PLANTS')) {
 *   return <PopularPlantsSection />;
 * }
 * 
 * // Check multiple flags
 * const showPlantFeatures = flags.SHOW_POPULAR_PLANTS && flags.SHOW_WISHLIST;
 */
export const useFeatureFlags = () => {
  const [flags, setFlags] = useState<FeatureFlags>(getFeatureFlags());

  useEffect(() => {
    // Re-read flags on mount to ensure we have the latest values
    setFlags(getFeatureFlags());
  }, []);

  const isEnabled = (flagKey: FeatureFlagKey): boolean => {
    return flags[flagKey] || false;
  };

  const updateFlag = (flagKey: FeatureFlagKey, value: boolean) => {
    const newFlags = { ...flags, [flagKey]: value };
    setFlags(newFlags);
    
    // Persist to localStorage for development
    if (typeof window !== 'undefined') {
      localStorage.setItem('featureFlags', JSON.stringify(newFlags));
    }
  };

  const resetFlags = () => {
    const defaultFlags = getFeatureFlags();
    setFlags(defaultFlags);
    
    if (typeof window !== 'undefined') {
      localStorage.removeItem('featureFlags');
    }
  };

  return {
    flags,
    isEnabled,
    updateFlag,
    resetFlags,
  };
};

/**
 * Simple hook to check if a specific feature is enabled
 * Useful for inline conditions
 */
export const useFeatureFlag = (flagKey: FeatureFlagKey): boolean => {
  const { isEnabled } = useFeatureFlags();
  return isEnabled(flagKey);
};