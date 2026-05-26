
// Google Maps API key is now stored securely in Supabase secrets
// and accessed via the places-proxy edge function

export const AUTOCOMPLETE_CONFIG = {
  minInputLength: 3,
  debounceDelay: 300,
  radiusKm: 50000.0,
  defaultCenter: {
    latitude: 37.7749,  // Default to San Francisco
    longitude: -122.4194
  }
};
