
import { useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MapPin, Loader2, Navigation } from 'lucide-react';
import { useLocationDetection } from '@/hooks/useLocationDetection';
import { AddressAutocompleteProps } from './address-autocomplete/types';
import { useAddressAutocomplete } from './address-autocomplete/useAddressAutocomplete';
import AddressDropdown from './address-autocomplete/AddressDropdown';

const AddressAutocomplete = ({ 
  value, 
  onChange, 
  placeholder = "Enter your address",
  disabled 
}: AddressAutocompleteProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { detectLocation, isDetecting, error: locationError } = useLocationDetection();

  const {
    predictions,
    isLoading,
    showDropdown,
    selectedIndex,
    setShowDropdown,
    setSelectedIndex,
    debouncedFetchPredictions,
    selectPrediction,
    handleKeyDown
  } = useAddressAutocomplete(onChange);

  useEffect(() => {
    if (locationError) {
      console.error('Location detection error:', locationError);
    }
  }, [locationError]);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    debouncedFetchPredictions(newValue);
  };

  // Handle use my location
  const handleUseMyLocation = async () => {
    try {
      const location = await detectLocation();
      
      if (location) {
        // Ensure timezone is properly extracted from location data
        let cleanTimezone: string | undefined = undefined;
        if (location.timezone) {
          if (typeof location.timezone === 'string') {
            cleanTimezone = location.timezone;
          } else if (typeof location.timezone === 'object' && location.timezone !== null) {
            const timezoneObj = location.timezone as any;
            if (timezoneObj.value && typeof timezoneObj.value === 'string') {
              cleanTimezone = timezoneObj.value;
            }
          }
        }
        
        // The detectLocation already includes timezone detection
        // Pass autoSave: true to trigger automatic save
        onChange(location.address, location.coordinates, cleanTimezone, true);
      } else {
        // No location data received
        console.error('Unable to detect location');
      }
    } catch (error) {
      // Location detection failed
      console.error('Location detection failed:', error);
    }
  };

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setShowDropdown]);

  return (
    <div className="space-y-3">
      {/* Use My Location Button - Now at the top for prominence */}
      <Button
        type="button"
        variant="outline"
        size="lg"
        onClick={handleUseMyLocation}
        disabled={disabled || isDetecting}
        className="w-full bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300 font-medium transition-all duration-200 shadow-sm"
      >
        {isDetecting ? (
          <Loader2 className="h-5 w-5 animate-spin mr-2" />
        ) : (
          <Navigation className="h-5 w-5 mr-2" />
        )}
        Use My Current Location
      </Button>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-gray-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or enter manually
          </span>
        </div>
      </div>

      {/* Address Input Field */}
      <div className="relative">
        <Input
          ref={inputRef}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => predictions.length > 0 && setShowDropdown(true)}
          placeholder={placeholder}
          disabled={disabled}
          className="pr-10"
          autoComplete="off"
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
          ) : (
            <MapPin className="h-4 w-4 text-gray-400" />
          )}
        </div>

        {/* Autocomplete Dropdown */}
        {showDropdown && (
          <AddressDropdown
            ref={dropdownRef}
            predictions={predictions}
            selectedIndex={selectedIndex}
            onSelectPrediction={selectPrediction}
            onMouseEnter={setSelectedIndex}
          />
        )}
      </div>
    </div>
  );
};

export default AddressAutocomplete;
