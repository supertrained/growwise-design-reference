import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WeatherData } from '@/types/weather';

interface WeatherCacheEntry {
  data: WeatherData;
  timestamp: number;
  locationKey: string;
  expiry: number;
}

interface WeatherStoreState {
  cache: Record<string, WeatherCacheEntry>;
  isLoading: boolean;
  error: string | null;
  dataSource: 'real' | 'mock' | null;
  lastUpdateAttempt: number;
}

interface WeatherStoreActions {
  getCachedWeather: (locationKey: string) => WeatherData | null;
  setCachedWeather: (locationKey: string, data: WeatherData, dataSource: 'real' | 'mock') => void;
  isCacheValid: (locationKey: string) => boolean;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearExpiredCache: () => void;
  getLocationKey: (address?: string, lat?: number, lng?: number) => string;
}

type WeatherStore = WeatherStoreState & WeatherStoreActions;

const CACHE_DURATION = 4 * 60 * 60 * 1000; // 4 hours in milliseconds

export const useWeatherStore = create<WeatherStore>()(
  persist(
    (set, get) => ({
      // State
      cache: {},
      isLoading: false,
      error: null,
      dataSource: null,
      lastUpdateAttempt: 0,

      // Actions
      getLocationKey: (address, lat, lng) => {
        if (address && lat && lng) {
          return `${address}-${lat.toFixed(4)}-${lng.toFixed(4)}`;
        }
        return 'default-location';
      },

      getCachedWeather: (locationKey) => {
        const { cache } = get();
        const entry = cache[locationKey];
        
        if (!entry) return null;
        
        const now = Date.now();
        if (now > entry.expiry) {
          // Cache expired, remove it
          set(state => {
            const newCache = { ...state.cache };
            delete newCache[locationKey];
            return { cache: newCache };
          });
          return null;
        }
        
        return entry.data;
      },

      setCachedWeather: (locationKey, data, dataSource) => {
        const now = Date.now();
        const entry: WeatherCacheEntry = {
          data,
          timestamp: now,
          locationKey,
          expiry: now + CACHE_DURATION
        };

        set(state => ({
          cache: {
            ...state.cache,
            [locationKey]: entry
          },
          dataSource,
          lastUpdateAttempt: now,
          error: null
        }));
      },

      isCacheValid: (locationKey) => {
        const { cache } = get();
        const entry = cache[locationKey];
        
        if (!entry) return false;
        
        const now = Date.now();
        return now < entry.expiry;
      },

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      clearExpiredCache: () => {
        const { cache } = get();
        const now = Date.now();
        const validCache: Record<string, WeatherCacheEntry> = {};

        Object.entries(cache).forEach(([key, entry]) => {
          if (now < entry.expiry) {
            validCache[key] = entry;
          }
        });

        set({ cache: validCache });
      }
    }),
    {
      name: 'weather-cache-store',
      partialize: (state) => ({
        cache: state.cache,
        dataSource: state.dataSource,
        lastUpdateAttempt: state.lastUpdateAttempt
      })
    }
  )
);