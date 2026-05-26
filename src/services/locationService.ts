
export interface LocationData {
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  place_id?: string;
  timezone?: string;
}

export interface LocationCoordinates {
  lat: number;
  lng: number;
}

import { supabase } from '@/integrations/supabase/client';
import { logger } from '../utils/logger';
import { Geolocation } from '@capacitor/geolocation';
import { Capacitor } from '@capacitor/core';

const callPlacesProxy = async (endpoint: string, params: any) => {
  try {
    
    const { data, error } = await supabase.functions.invoke('places-proxy', {
      body: { endpoint, ...params }
    });

    if (error) {
      logger.error(`Places proxy error for ${endpoint}`, { error });
      throw error;
    }

    return data;
  } catch (error) {
    logger.error(`Failed to call places proxy for ${endpoint}`, { error });
    throw error;
  }
};

const fetchTimezone = async (lat: number, lng: number): Promise<string | null> => {
  try {
    
    const data = await callPlacesProxy('timezone', { lat, lng });
    
    if (data.status === 'OK' && data.timeZoneId) {
      return data.timeZoneId;
    }
    
    console.warn('⚠️ No timezone found in response:', data);
    return null;
  } catch (error) {
    logger.error('Error fetching timezone', { error });
    return null;
  }
};

export const locationService = {
  async getCurrentLocation(): Promise<LocationData | null> {
    
    try {
      // Get user's current position using Capacitor plugin when available
      let latitude: number, longitude: number;

      if (Capacitor.isNativePlatform()) {
        // Use Capacitor's native geolocation plugin for mobile
        const permissions = await Geolocation.checkPermissions();
        
        if (permissions.location !== 'granted') {
          const requestResult = await Geolocation.requestPermissions();
          if (requestResult.location !== 'granted') {
            throw new Error('Location permission denied');
          }
        }

        const position = await Geolocation.getCurrentPosition({
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 60000
        });

        latitude = position.coords.latitude;
        longitude = position.coords.longitude;
      } else {
        // Fallback to web geolocation API for browsers
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          if (!navigator.geolocation) {
            reject(new Error('Geolocation is not supported by this browser'));
            return;
          }

          navigator.geolocation.getCurrentPosition(
            resolve,
            reject,
            {
              enableHighAccuracy: true,
              timeout: 15000,
              maximumAge: 60000
            }
          );
        });

        latitude = position.coords.latitude;
        longitude = position.coords.longitude;
      }

      
      // Use reverse geocoding through places-proxy
      const data = await callPlacesProxy('reverse_geocode', { 
        lat: latitude, 
        lng: longitude 
      });
      
      if (data.status === 'OK' && data.results.length > 0) {
        
        // Fetch timezone for the coordinates
        const timezone = await fetchTimezone(latitude, longitude);
        
        const locationData = {
          address: data.results[0].formatted_address,
          coordinates: { lat: latitude, lng: longitude },
          place_id: data.results[0].place_id,
          timezone: timezone || undefined
        };
        
        return locationData;
      } else {
        console.warn('⚠️ No geocoding results found:', data);
        return null;
      }
    } catch (error) {
      logger.error('Location detection error', { error });
      
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      
      // Re-throw with more specific error messages for mobile
      if (errorMessage.includes('User denied') || errorMessage.includes('permission')) {
        throw new Error('Location access denied. Please enable location permissions and try again.');
      } else if (errorMessage.includes('timeout') || errorMessage.includes('TIMEOUT')) {
        throw new Error('Location detection timed out. Please try again.');
      } else if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
        throw new Error('Network error. Please check your internet connection and try again.');
      } else {
        throw new Error('Failed to detect location. Please try again or enter your address manually.');
      }
    }
  },

  async getCoordinatesFromAddress(address: string): Promise<LocationCoordinates | null> {
    try {
      
      const data = await callPlacesProxy('geocode', { address });
      
      if (data.status === 'OK' && data.results.length > 0) {
        const location = data.results[0].geometry.location;
        return {
          lat: location.lat,
          lng: location.lng
        };
      }
      console.warn('⚠️ No geocoding results for address:', address);
      return null;
    } catch (error) {
      logger.error('Error geocoding address', { error });
      return null;
    }
  }
};
