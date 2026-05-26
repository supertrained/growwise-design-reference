import { useWeatherStore } from '@/store/useWeatherStore';
import { useSeasonalStore } from '@/store/useSeasonalStore';
import { weatherService } from '@/services/weatherService';

class BackgroundSyncService {
  private weatherInterval: NodeJS.Timeout | null = null;
  private midnightTimeout: NodeJS.Timeout | null = null;
  private isOnline = true;
  private queuedUpdates: (() => Promise<void>)[] = [];

  constructor() {
    this.setupOnlineListener();
  }

  private setupOnlineListener() {
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.processQueuedUpdates();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
    });
  }

  private async processQueuedUpdates() {
    while (this.queuedUpdates.length > 0) {
      const update = this.queuedUpdates.shift();
      if (update) {
        try {
          await update();
        } catch (error) {
          console.error('Failed to process queued update:', error);
        }
      }
    }
  }

  private async updateWeatherInBackground(gardenLocation: any) {
    if (!this.isOnline || !gardenLocation?.address) return;

    try {
      const weatherStore = useWeatherStore.getState();
      const locationKey = weatherStore.getLocationKey(
        gardenLocation.address,
        gardenLocation.latitude,
        gardenLocation.longitude
      );

      // Check if cache is still valid
      if (weatherStore.isCacheValid(locationKey)) {
        console.log('🕐 Weather cache still valid, skipping background update');
        return;
      }

      console.log('🔄 Background weather update started');

      const savedCoordinates = gardenLocation.latitude && gardenLocation.longitude 
        ? { lat: gardenLocation.latitude, lng: gardenLocation.longitude }
        : undefined;

      const data = await weatherService.getWeatherByAddress(
        gardenLocation.address, 
        savedCoordinates
      );

      if (data) {
        const isRealData = !data.current.weather[0]?.description.includes('Sample weather data');
        const dataSource = isRealData ? 'real' : 'mock';
        weatherStore.setCachedWeather(locationKey, data, dataSource);
        console.log('✅ Background weather update completed');
      }
    } catch (error) {
      console.error('Background weather update failed:', error);
    }
  }

  private async updateSeasonalInBackground(gardenLocation: any) {
    if (!gardenLocation?.latitude) return;

    try {
      const seasonalStore = useSeasonalStore.getState();
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const now = new Date();
      const cacheKey = seasonalStore.getCacheKey(gardenLocation.latitude, timezone, now);

      // Check if cache is still valid
      if (seasonalStore.isCacheValid(cacheKey)) {
        console.log('🕐 Seasonal cache still valid, skipping background update');
        return;
      }

      console.log('🔄 Background seasonal update started');

      const calculatedEntry = seasonalStore.calculateSeasonalData(
        gardenLocation.latitude, 
        timezone, 
        now
      );

      if (calculatedEntry) {
        seasonalStore.setCachedSeasonal(cacheKey, calculatedEntry.seasonInfo, calculatedEntry.locationKey);
        console.log('✅ Background seasonal update completed');
      }
    } catch (error) {
      console.error('Background seasonal update failed:', error);
    }
  }

  private queueUpdate(updateFn: () => Promise<void>) {
    if (this.isOnline) {
      updateFn();
    } else {
      this.queuedUpdates.push(updateFn);
    }
  }

  public startWeatherUpdates(gardenLocation: any) {
    // Clear existing interval
    if (this.weatherInterval) {
      clearInterval(this.weatherInterval);
    }

    // Update every hour
    this.weatherInterval = setInterval(() => {
      this.queueUpdate(() => this.updateWeatherInBackground(gardenLocation));
    }, 60 * 60 * 1000); // 1 hour

    console.log('📅 Weather background updates scheduled every hour');
  }

  public startSeasonalUpdates(gardenLocation: any) {
    // Clear existing timeout
    if (this.midnightTimeout) {
      clearTimeout(this.midnightTimeout);
    }

    // Calculate time until next midnight
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const timeUntilMidnight = midnight.getTime() - now.getTime();

    // Schedule first update at midnight
    this.midnightTimeout = setTimeout(() => {
      this.queueUpdate(() => this.updateSeasonalInBackground(gardenLocation));
      
      // Then schedule daily updates
      setInterval(() => {
        this.queueUpdate(() => this.updateSeasonalInBackground(gardenLocation));
      }, 24 * 60 * 60 * 1000); // Every 24 hours
    }, timeUntilMidnight);

    console.log('📅 Seasonal background updates scheduled at midnight');
  }

  public updateLocation(gardenLocation: any) {
    // Restart both services with new location
    this.startWeatherUpdates(gardenLocation);
    this.startSeasonalUpdates(gardenLocation);
  }

  public cleanup() {
    if (this.weatherInterval) {
      clearInterval(this.weatherInterval);
      this.weatherInterval = null;
    }
    if (this.midnightTimeout) {
      clearTimeout(this.midnightTimeout);
      this.midnightTimeout = null;
    }
    this.queuedUpdates = [];
  }

  public clearExpiredCaches() {
    useWeatherStore.getState().clearExpiredCache();
    useSeasonalStore.getState().clearExpiredCache();
  }
}

// Create singleton instance
export const backgroundSyncService = new BackgroundSyncService();

// Hook for using the service in components
export const useBackgroundSync = (gardenLocation: any) => {
  const startSync = () => {
    if (gardenLocation) {
      backgroundSyncService.updateLocation(gardenLocation);
    }
  };

  const stopSync = () => {
    backgroundSyncService.cleanup();
  };

  return { startSync, stopSync };
};