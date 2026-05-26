import { AUTOCOMPLETE_CONFIG } from './constants';
import { PlacePrediction, PlaceDetails } from './types';
import { supabase } from '@/integrations/supabase/client';

// Helper function to call the places-proxy edge function
const callPlacesProxy = async (endpoint: string, params: any) => {
  const { data, error } = await supabase.functions.invoke('places-proxy', {
    body: { endpoint, ...params }
  });

  if (error) {
    throw new Error(`Places proxy error: ${error.message}`);
  }

  return data;
};

export const fetchPredictions = async (input: string, sessionToken: string): Promise<PlacePrediction[]> => {
  if (!input || input.length < AUTOCOMPLETE_CONFIG.minInputLength) {
    return [];
  }

  try {
    const data = await callPlacesProxy('autocomplete', {
      input: input,
      sessionToken: sessionToken,
      languageCode: 'en',
      locationBias: {
        circle: {
          center: AUTOCOMPLETE_CONFIG.defaultCenter,
          radius: AUTOCOMPLETE_CONFIG.radiusKm
        }
      }
    });

    return data.suggestions || [];
  } catch (error) {
    throw new Error('Failed to fetch predictions');
  }
};

export const fetchPlaceDetails = async (place: string): Promise<PlaceDetails> => {
  try {
    // Extract place ID from the place string (format: "places/PLACE_ID")
    const placeId = place.replace('places/', '');
    
    const data = await callPlacesProxy('details', {
      place_id: placeId,
      fields: ['id', 'formattedAddress', 'location', 'addressComponents']
    });

    // Handle transformed response from edge function (Google Places API v1 format converted to old format)
    if (data?.result) {
      const result = data.result;
      const lat = result?.geometry?.location?.lat ?? result?.geometry?.location?.latitude ?? 0;
      const lng = result?.geometry?.location?.lng ?? result?.geometry?.location?.longitude ?? 0;
      
      return {
        formattedAddress: result.formatted_address || '',
        location: {
          latitude: lat,
          longitude: lng
        },
        addressComponents: []
      };
    }

    // Handle raw Google Places API v1 response
    if (data?.formattedAddress && data?.location) {
      return {
        formattedAddress: data.formattedAddress,
        location: {
          latitude: data.location.latitude,
          longitude: data.location.longitude
        },
        addressComponents: data.addressComponents || []
      };
    }

    throw new Error('Unexpected place details response format');
  } catch (error) {
    throw new Error('Failed to fetch place details');
  }
};

export const fetchTimezone = async (lat: number, lng: number): Promise<string | null> => {
  try {
    const data = await callPlacesProxy('timezone', {
      lat: lat,
      lng: lng,
      timestamp: Math.floor(Date.now() / 1000)
    });
    
    if (data.status === 'OK' && data.timeZoneId) {
      return data.timeZoneId;
    }
    
    return null;
  } catch (error) {
    return null;
  }
};