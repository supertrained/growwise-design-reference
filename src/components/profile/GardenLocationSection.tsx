
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from "@/components/ui/enhanced-select";
import { useMeasurements } from "@/hooks/useMeasurements";
import AddressAutocomplete from "./AddressAutocomplete";
import { timezones } from "../auth/constants/timezones";
import { useEffect } from "react";

interface GardenLocationSectionProps {
  gardenLocation: any;
  locationData: {
    address: string;
    hardiness_zone: string;
    latitude?: number | null;
    longitude?: number | null;
  };
  profileData: {
    timezone: string;
    first_name: string;
    last_name: string;
    accessibility_mode: boolean;
    measurement_preferences: any;
  };
  onLocationDataChange: (data: any) => void;
  onProfileDataChange: (data: any) => void;
  onUpdate: (address?: string, coordinates?: { lat: number; lng: number }, hardinessZone?: string) => void;
  isUpdating: boolean;
}

const GardenLocationSection = ({
  gardenLocation,
  locationData,
  profileData,
  onLocationDataChange,
  onProfileDataChange,
  onUpdate,
  isUpdating
}: GardenLocationSectionProps) => {
  const { getHardinessZoneOptions } = useMeasurements();

  const handleAddressChange = (address: string, coordinates?: { lat: number; lng: number }, timezone?: string, autoSave?: boolean) => {
    console.log("🏠 Address changed in GardenLocationSection:", { address, coordinates, timezone, timezoneType: typeof timezone, autoSave });
    
    onLocationDataChange((prev: any) => ({ 
      ...prev, 
      address,
      latitude: coordinates?.lat || prev.latitude,
      longitude: coordinates?.lng || prev.longitude
    }));

    // If timezone is detected, update the profile data with defensive handling
    if (timezone) {
      // Defensive timezone extraction
      let cleanTimezone = timezone;
      
      // Handle case where timezone might be wrapped in an object
      if (typeof timezone === 'object' && timezone !== null) {
        console.warn("⚠️ Timezone is an object, attempting to extract:", timezone);
        const timezoneObj = timezone as any;
        if ('value' in timezoneObj && typeof timezoneObj.value === 'string') {
          cleanTimezone = timezoneObj.value;
        } else if ('_type' in timezoneObj && timezoneObj._type === 'undefined') {
          console.error("❌ Timezone is corrupted undefined object:", timezone);
          return; // Don't update with corrupted data
        }
      }
      
      // Only update if we have a valid string timezone
      if (typeof cleanTimezone === 'string' && cleanTimezone.length > 0) {
        console.log("✅ Setting clean timezone:", cleanTimezone);
        onProfileDataChange((prev: any) => ({
          ...prev,
          timezone: cleanTimezone
        }));
      } else {
        console.warn("⚠️ Invalid timezone format, not updating:", timezone);
      }
    }

    // Auto-save if triggered from autocomplete selection or location detection
    if (autoSave && coordinates) {
      console.log("🔄 Auto-saving location with fresh values:", { address, coordinates, hardiness_zone: locationData.hardiness_zone });
      // Pass fresh values directly to avoid stale state
      setTimeout(() => {
        onUpdate(address, coordinates, locationData.hardiness_zone);
      }, 100);
    }
  };

  // Watch for timezone changes to ensure proper re-rendering
  const currentTimezone = profileData.timezone;

  useEffect(() => {
    // Ensure components re-render when timezone changes
    if (currentTimezone) {
      console.log("Timezone updated in profile:", currentTimezone);
    }
  }, [currentTimezone]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Garden Location</CardTitle>
        <CardDescription>
          Update your garden location, timezone, and hardiness zone for accurate weather forecasts
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="address">Address</Label>
          <AddressAutocomplete
            value={locationData.address}
            onChange={handleAddressChange}
            placeholder="Enter your garden address"
            disabled={isUpdating}
          />
        </div>

        <div>
          <Label htmlFor="timezone">Timezone</Label>
          <EnhancedSelect 
            value={profileData.timezone || ""} 
            onValueChange={(value) => {
              onProfileDataChange((prev: any) => ({ ...prev, timezone: value }));
              console.log("Timezone manually selected:", value);
            }}
            disabled={isUpdating}
          >
            <EnhancedSelectTrigger>
              <EnhancedSelectValue placeholder="Select your timezone" />
            </EnhancedSelectTrigger>
            <EnhancedSelectContent>
              {timezones.map((timezone) => (
                <EnhancedSelectItem key={timezone.value} value={timezone.value}>
                  {timezone.label}
                </EnhancedSelectItem>
              ))}
            </EnhancedSelectContent>
          </EnhancedSelect>
          <p className="text-sm text-muted-foreground mt-1">
            {currentTimezone 
              ? "Timezone automatically detected from your address" 
              : "Timezone will be automatically detected when you select an address"
            }
          </p>
        </div>

        <div>
          <Label htmlFor="hardiness_zone">Hardiness Zone</Label>
          <EnhancedSelect 
            value={locationData.hardiness_zone}
            onValueChange={(value) => onLocationDataChange((prev: any) => ({ ...prev, hardiness_zone: value }))}
            disabled={isUpdating}
          >
            <EnhancedSelectTrigger>
              <EnhancedSelectValue placeholder="Select your hardiness zone" />
            </EnhancedSelectTrigger>
            <EnhancedSelectContent>
              {getHardinessZoneOptions().map((option) => (
                <EnhancedSelectItem key={option.value} value={option.value}>
                  {option.label}
                </EnhancedSelectItem>
              ))}
            </EnhancedSelectContent>
          </EnhancedSelect>
          <p className="text-sm text-muted-foreground mt-1">
            Your hardiness zone determines which plants will thrive in your climate. Find yours by searching "USDA hardiness zone [your location]" online. This helps the Lilly garden companion provide accurate plant recommendations.
          </p>
        </div>

        <Button onClick={() => onUpdate()} disabled={isUpdating}>
          {isUpdating ? "Updating..." : "Update Location & Profile"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default GardenLocationSection;
