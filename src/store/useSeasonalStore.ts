import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getCurrentSeasonInfo, getSeasonTimelinePosition, CurrentSeasonInfo } from '@/utils/enhancedSeasonUtils';
import { getSeasonalMonths } from '@/utils/seasonUtils';

interface SeasonalCacheEntry {
  seasonInfo: CurrentSeasonInfo;
  timelinePosition: number;
  seasons: any[];
  timestamp: number;
  dateKey: string;
  locationKey: string;
  expiry: number;
}

interface SeasonalStoreState {
  cache: Record<string, SeasonalCacheEntry>;
  isLoading: boolean;
  error: string | null;
}

interface SeasonalStoreActions {
  getCachedSeasonal: (cacheKey: string) => SeasonalCacheEntry | null;
  setCachedSeasonal: (cacheKey: string, seasonInfo: CurrentSeasonInfo, locationKey: string) => void;
  isCacheValid: (cacheKey: string) => boolean;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearExpiredCache: () => void;
  getCacheKey: (latitude: number, timezone: string, date?: Date) => string;
  calculateSeasonalData: (latitude: number, timezone: string, date?: Date) => SeasonalCacheEntry | null;
}

type SeasonalStore = SeasonalStoreState & SeasonalStoreActions;

const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export const useSeasonalStore = create<SeasonalStore>()(
  persist(
    (set, get) => ({
      // State
      cache: {},
      isLoading: false,
      error: null,

      // Actions
      getCacheKey: (latitude, timezone, date = new Date()) => {
        const dateStr = date.toDateString();
        const latRounded = latitude.toFixed(2);
        return `${dateStr}-${latRounded}-${timezone}`;
      },

      getCachedSeasonal: (cacheKey) => {
        const { cache } = get();
        const entry = cache[cacheKey];
        
        if (!entry) return null;
        
        const now = Date.now();
        if (now > entry.expiry) {
          // Cache expired, remove it
          set(state => {
            const newCache = { ...state.cache };
            delete newCache[cacheKey];
            return { cache: newCache };
          });
          return null;
        }
        
        return entry;
      },

      setCachedSeasonal: (cacheKey, seasonInfo, locationKey) => {
        const now = Date.now();
        const timelinePosition = getSeasonTimelinePosition(seasonInfo);
        const seasons = getSeasonalMonths(seasonInfo.hemisphere);
        
        const entry: SeasonalCacheEntry = {
          seasonInfo,
          timelinePosition,
          seasons,
          timestamp: now,
          dateKey: cacheKey,
          locationKey,
          expiry: now + CACHE_DURATION
        };

        set(state => ({
          cache: {
            ...state.cache,
            [cacheKey]: entry
          },
          error: null
        }));
      },

      calculateSeasonalData: (latitude, timezone, date = new Date()) => {
        try {
          const seasonInfo = getCurrentSeasonInfo(timezone, latitude, date);
          const timelinePosition = getSeasonTimelinePosition(seasonInfo);
          const seasons = getSeasonalMonths(seasonInfo.hemisphere);
          
          const now = Date.now();
          const cacheKey = get().getCacheKey(latitude, timezone, date);
          
          return {
            seasonInfo,
            timelinePosition,
            seasons,
            timestamp: now,
            dateKey: cacheKey,
            locationKey: `${latitude.toFixed(2)}-${timezone}`,
            expiry: now + CACHE_DURATION
          };
        } catch (error) {
          console.error('Error calculating seasonal data:', error);
          set({ error: 'Failed to calculate seasonal information' });
          return null;
        }
      },

      isCacheValid: (cacheKey) => {
        const { cache } = get();
        const entry = cache[cacheKey];
        
        if (!entry) return false;
        
        const now = Date.now();
        return now < entry.expiry;
      },

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      clearExpiredCache: () => {
        const { cache } = get();
        const now = Date.now();
        const validCache: Record<string, SeasonalCacheEntry> = {};

        Object.entries(cache).forEach(([key, entry]) => {
          if (now < entry.expiry) {
            validCache[key] = entry;
          }
        });

        set({ cache: validCache });
      }
    }),
    {
      name: 'seasonal-cache-store',
      partialize: (state) => ({
        cache: state.cache
      })
    }
  )
);