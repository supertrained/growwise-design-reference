
import { useState } from 'react';
import { locationService, LocationData } from '@/services/locationService';

export const useLocationDetection = () => {
  const [isDetecting, setIsDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const detectLocation = async (): Promise<LocationData | null> => {
    console.log('🔍 Starting location detection process...');
    setIsDetecting(true);
    setError(null);

    try {
      const location = await locationService.getCurrentLocation();
      
      if (!location) {
        console.warn('⚠️ Location service returned null');
        setError('Unable to detect your location. Please check your location permissions and try again.');
        return null;
      }
      
      console.log('✅ Location detection successful:', location);
      return location;
    } catch (err) {
      console.error('❌ Location detection error:', err);
      
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      
      if (errorMessage.includes('User denied') || errorMessage.includes('permission')) {
        setError('Location access denied. Please enable location permissions and try again.');
      } else if (errorMessage.includes('timeout') || errorMessage.includes('TIMEOUT')) {
        setError('Location detection timed out. Please try again.');
      } else if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
        setError('Network error. Please check your internet connection and try again.');
      } else {
        setError('Failed to detect location. Please try again or enter your address manually.');
      }
      
      return null;
    } finally {
      setIsDetecting(false);
    }
  };

  return {
    detectLocation,
    isDetecting,
    error
  };
};
