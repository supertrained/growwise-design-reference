import { useMemo } from 'react';
import { useGardenLocationStore } from '@/store/useGardenLocationStore';
import { useDailyRefresh } from '@/hooks/useDailyRefresh';
import { useSeasonalStore } from '@/store/useSeasonalStore';
import { CurrentSeasonInfo } from '@/utils/enhancedSeasonUtils';

export interface SeasonalData {
  seasonInfo: CurrentSeasonInfo | null;
  timelinePosition: number;
  seasons: any[];
  isLoading: boolean;
  error: string | null;
}

export const useSeasonalData = (timezone?: string): SeasonalData => {
  const { gardenLocation } = useGardenLocationStore();
  const currentDate = useDailyRefresh();
  
  // Use Zustand selectors to avoid re-renders
  const getCachedSeasonal = useSeasonalStore(state => state.getCachedSeasonal);
  const setCachedSeasonal = useSeasonalStore(state => state.setCachedSeasonal);
  const calculateSeasonalData = useSeasonalStore(state => state.calculateSeasonalData);
  const getCacheKey = useSeasonalStore(state => state.getCacheKey);
  const error = useSeasonalStore(state => state.error);

  const seasonalData = useMemo(() => {
    // Handle cases where we don't have location data
    if (!gardenLocation?.latitude) {
      return {
        seasonInfo: null,
        timelinePosition: 0,
        seasons: [],
        isLoading: false,
        error: 'No garden location available',
      };
    }

    // Use provided timezone or fallback to browser timezone
    const effectiveTimezone = timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;
    const now = new Date();
    
    // Get cache key
    const cacheKey = getCacheKey(gardenLocation.latitude, effectiveTimezone, now);
    
    // Check cache first
    const cachedEntry = getCachedSeasonal(cacheKey);
    if (cachedEntry) {
      console.log('Using cached seasonal data');
      return {
        seasonInfo: cachedEntry.seasonInfo,
        timelinePosition: cachedEntry.timelinePosition,
        seasons: cachedEntry.seasons,
        isLoading: false,
        error: null,
      };
    }

    // Calculate new seasonal data
    const calculatedEntry = calculateSeasonalData(gardenLocation.latitude, effectiveTimezone, now);
    
    if (calculatedEntry) {
      // Cache the calculated data
      setCachedSeasonal(cacheKey, calculatedEntry.seasonInfo, calculatedEntry.locationKey);
      
      return {
        seasonInfo: calculatedEntry.seasonInfo,
        timelinePosition: calculatedEntry.timelinePosition,
        seasons: calculatedEntry.seasons,
        isLoading: false,
        error: null,
      };
    }

    return {
      seasonInfo: null,
      timelinePosition: 0,
      seasons: [],
      isLoading: false,
      error: error || 'Failed to calculate seasonal information',
    };
  }, [gardenLocation?.latitude, timezone, currentDate, getCachedSeasonal, setCachedSeasonal, calculateSeasonalData, getCacheKey, error]);

  return seasonalData;
};