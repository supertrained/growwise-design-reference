import { useEffect, useCallback, useMemo } from 'react';
import { WeatherData } from '@/types/weather';
import { weatherService } from '@/services/weatherService';
import { useGardenLocationStore } from '@/store/useGardenLocationStore';
import { useWeatherStore } from '@/store/useWeatherStore';

export const useWeatherData = () => {
  const { gardenLocation } = useGardenLocationStore();

  // Use Zustand selectors to avoid re-renders
  const getLocationKey = useWeatherStore(state => state.getLocationKey);
  const getCachedWeather = useWeatherStore(state => state.getCachedWeather);
  const setCachedWeather = useWeatherStore(state => state.setCachedWeather);
  const setLoading = useWeatherStore(state => state.setLoading);
  const setError = useWeatherStore(state => state.setError);
  const isLoading = useWeatherStore(state => state.isLoading);
  const error = useWeatherStore(state => state.error);
  const dataSource = useWeatherStore(state => state.dataSource);

  // Synchronously compute weather data like seasonal data - no state, immediate return
  const weatherData = useMemo(() => {
    const locationKey = getLocationKey(
      gardenLocation?.address,
      gardenLocation?.latitude,
      gardenLocation?.longitude
    );
    
    // Check cache first - return immediately if available
    const cachedData = getCachedWeather(locationKey);
    if (cachedData) {
      console.log('📦 Using cached weather data immediately');
      return cachedData;
    }
    
    // Fallback to mock data if no cache and no location data
    const hasLocationData = gardenLocation?.address || (gardenLocation?.latitude && gardenLocation?.longitude);
    if (!hasLocationData) {
      console.log('📍 No garden location data available, using default enhanced mock data');
      const mockData = weatherService.getMockWeatherData();
      // Cache it immediately for consistency
      setCachedWeather(locationKey, mockData, 'mock');
      return mockData;
    }
    
    // Return null only if we need to fetch for the first time
    return null;
  }, [gardenLocation?.address, gardenLocation?.latitude, gardenLocation?.longitude, getLocationKey, getCachedWeather, setCachedWeather]);

  // Background fetch function that updates cache but doesn't affect UI state
  const backgroundFetchWeather = useCallback(async (showLoadingToast = false, forceRefresh = false) => {
    const locationKey = getLocationKey(
      gardenLocation?.address,
      gardenLocation?.latitude,
      gardenLocation?.longitude
    );

    // Check cache first unless force refresh
    if (!forceRefresh) {
      const cachedData = getCachedWeather(locationKey);
      if (cachedData) {
        console.log('📦 Background fetch: cache hit, no need to fetch');
        return;
      }
    }

    // Check if we have any location data (address OR coordinates)
    const hasLocationData = gardenLocation?.address || (gardenLocation?.latitude && gardenLocation?.longitude);
    
    if (!hasLocationData) {
      console.log('📍 Background fetch: no location data available, using mock data');
      const mockData = weatherService.getMockWeatherData();
      setCachedWeather(locationKey, mockData, 'mock');
      return;
    }

    // Only show loading for force refresh when we actually need it
    if (forceRefresh && showLoadingToast) {
      setLoading(true);
    }
    setError(null);

    try {
      console.log("🌤️ Background fetch: Getting weather for location:", {
        address: gardenLocation.address,
        coordinates: { lat: gardenLocation.latitude, lng: gardenLocation.longitude }
      });
      
      const savedCoordinates = gardenLocation.latitude && gardenLocation.longitude 
        ? { lat: gardenLocation.latitude, lng: gardenLocation.longitude }
        : undefined;

      console.log("🔧 Calling weatherService.getWeatherByAddress with:", {
        address: gardenLocation.address,
        savedCoordinates
      });

      const data = await weatherService.getWeatherByAddress(
        gardenLocation.address, 
        savedCoordinates
      );
      
      if (data) {
        // Determine data source and cache it
        const isRealData = !data.current.weather[0]?.description.includes('Sample weather data');
        const dataSourceType = isRealData ? 'real' : 'mock';
        setCachedWeather(locationKey, data, dataSourceType);
        
        console.log(`✅ Background fetch: Weather data cached successfully (${isRealData ? 'real' : 'mock'} data)`);
      } else {
        // Fallback to mock data if API fails
        const mockData = weatherService.getMockWeatherData(
          gardenLocation.latitude || undefined,
          gardenLocation.longitude || undefined,
          gardenLocation.address
        );
        setCachedWeather(locationKey, mockData, 'mock');
        
        console.log('⚠️ Using sample weather data - Google Weather API error');
      }
    } catch (err) {
      console.error('Background fetch error:', err);
      setError('Failed to fetch weather data');
      
      // Use enhanced mock data as fallback
      const mockData = weatherService.getMockWeatherData(
        gardenLocation.latitude || undefined,
        gardenLocation.longitude || undefined,
        gardenLocation.address
      );
      setCachedWeather(locationKey, mockData, 'mock');
      
      console.log('⚠️ Using sample weather data - Google Weather API error');
    } finally {
      if (forceRefresh && showLoadingToast) {
        setLoading(false);
      }
    }
  }, [gardenLocation?.address, gardenLocation?.latitude, gardenLocation?.longitude, getLocationKey, getCachedWeather, setCachedWeather, setLoading, setError]);

  // Background fetch on mount only if no cached data - set loading state briefly
  useEffect(() => {
    if (!weatherData) {
      console.log('🚀 Initial background fetch triggered');
      setLoading(true);
      backgroundFetchWeather().finally(() => {
        // Small delay to prevent flash of loading state
        setTimeout(() => setLoading(false), 100);
      });
    }
  }, [weatherData, backgroundFetchWeather, setLoading]);

  // Listen for garden location updates
  useEffect(() => {
    const handleLocationUpdate = (event: CustomEvent) => {
      console.log("🔄 Garden location updated, triggering background fetch:", event.detail);
      setTimeout(() => {
        backgroundFetchWeather(true, true);
      }, 500);
    };

    window.addEventListener('gardenLocationUpdated', handleLocationUpdate as EventListener);
    
    return () => {
      window.removeEventListener('gardenLocationUpdated', handleLocationUpdate as EventListener);
    };
  }, [backgroundFetchWeather]);

  // Manual refresh function
  const refreshWeather = useCallback(() => {
    console.log("🔄 Manual weather refresh requested");
    backgroundFetchWeather(true, true);
  }, [backgroundFetchWeather]);

  return useMemo(() => ({
    weatherData,
    isLoading,
    error,
    dataSource,
    refreshWeather
  }), [weatherData, isLoading, error, dataSource, refreshWeather]);
};