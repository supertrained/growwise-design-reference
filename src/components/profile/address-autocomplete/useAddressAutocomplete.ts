
import { useState, useEffect, useCallback } from 'react';
import { PlacePrediction } from './types';
import { fetchPredictions, fetchPlaceDetails, fetchTimezone } from './api';
import { debounce, generateSessionToken } from './utils';
import { AUTOCOMPLETE_CONFIG } from './constants';

export const useAddressAutocomplete = (
  onChange: (address: string, coordinates?: { lat: number; lng: number }, timezone?: string, autoSave?: boolean) => void
) => {
  const [predictions, setPredictions] = useState<PlacePrediction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [sessionToken, setSessionToken] = useState<string>('');

  // Generate session token on mount
  useEffect(() => {
    setSessionToken(generateSessionToken());
  }, []);

  // Fetch autocomplete predictions
  const getPredictions = async (input: string) => {
    if (!input || input.length < AUTOCOMPLETE_CONFIG.minInputLength) {
      setPredictions([]);
      setShowDropdown(false);
      return;
    }

    setIsLoading(true);
    
    try {
      const results = await fetchPredictions(input, sessionToken);
      setPredictions(results);
      setShowDropdown(true);
      setSelectedIndex(-1);
    } catch (error) {
      console.error('Failed to fetch address suggestions:', error);
      setPredictions([]);
      setShowDropdown(false);
    } finally {
      setIsLoading(false);
    }
  };

  // Debounced prediction fetching
  const debouncedFetchPredictions = useCallback(
    debounce(getPredictions, AUTOCOMPLETE_CONFIG.debounceDelay),
    [sessionToken]
  );

  // Handle prediction selection
  const selectPrediction = async (prediction: PlacePrediction) => {
    if (!prediction.placePrediction) return;

    try {
      const place = await fetchPlaceDetails(prediction.placePrediction.place);
      
      // Immediately update the input with the formatted address and coordinates
      // Pass autoSave: true to trigger automatic save
      onChange(place.formattedAddress, {
        lat: place.location.latitude,
        lng: place.location.longitude
      }, undefined, true);

      // Clear predictions and close dropdown immediately for better UX
      setPredictions([]);
      setShowDropdown(false);
      
      // Fetch timezone in the background (non-blocking)
      const timezoneResult = await fetchTimezone(place.location.latitude, place.location.longitude);
      
      // Ensure timezone is a plain string or undefined
      let cleanTimezone: string | undefined = undefined;
      if (timezoneResult && typeof timezoneResult === 'string') {
        cleanTimezone = timezoneResult;
      } else if (timezoneResult && typeof timezoneResult === 'object' && timezoneResult !== null) {
        // Handle corrupted timezone object
        const timezoneObj = timezoneResult as any;
        if (timezoneObj.value && typeof timezoneObj.value === 'string') {
          cleanTimezone = timezoneObj.value;
        }
      }
      
      // Update with timezone if available
      if (cleanTimezone) {
        onChange(place.formattedAddress, {
          lat: place.location.latitude,
          lng: place.location.longitude
        }, cleanTimezone, true);
      }

      // Generate new session token after selection (for billing optimization)
      setSessionToken(generateSessionToken());
    } catch (error) {
      console.error('Failed to fetch address details:', error);
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown || predictions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < predictions.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : predictions.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && predictions[selectedIndex]) {
          selectPrediction(predictions[selectedIndex]);
        }
        break;
      case 'Escape':
        setShowDropdown(false);
        setSelectedIndex(-1);
        break;
    }
  };

  return {
    predictions,
    isLoading,
    showDropdown,
    selectedIndex,
    setShowDropdown,
    setSelectedIndex,
    debouncedFetchPredictions,
    selectPrediction,
    handleKeyDown
  };
};
