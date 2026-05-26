import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useGarden } from "@/context/GardenContext";
import { gardenLocationService, LocationUpdateData } from "@/services/gardenLocationService";
import { locationService } from "@/services/locationService";

export const useProfileData = () => {
  const { user, updateProfile } = useAuth();
  const { gardenLocation, setGardenLocation } = useGarden();
  const [isUpdating, setIsUpdating] = useState(false);

  const [profileData, setProfileData] = useState({
    first_name: "",
    last_name: "",
    timezone: "UTC",
    accessibility_mode: false,
    measurement_preferences: {
      weight: 'imperial' as 'imperial' | 'metric',
      volume: 'imperial' as 'imperial' | 'metric',
      temperature: 'fahrenheit' as 'fahrenheit' | 'celsius',
      distance: 'imperial' as 'imperial' | 'metric'
    }
  });

  // Sincronizar profileData com user quando user mudar
  useEffect(() => {
    if (user) {
      console.log('[useProfileData] Updating profile data with user:', user);
      setProfileData({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        timezone: user.timezone || "UTC",
        accessibility_mode: user.accessibility_mode || false,
        measurement_preferences: {
          weight: (user.measurement_preferences?.weight as 'imperial' | 'metric') || 'imperial',
          volume: (user.measurement_preferences?.volume as 'imperial' | 'metric') || 'imperial',
          temperature: (user.measurement_preferences?.temperature as 'fahrenheit' | 'celsius') || 'fahrenheit',
          distance: (user.measurement_preferences?.distance as 'imperial' | 'metric') || 'imperial'
        }
      });
    } else {
      console.log('[useProfileData] No user found, resetting profile data');
      // Reset to default values when no user
      setProfileData({
        first_name: "",
        last_name: "",
        timezone: "UTC",
        accessibility_mode: false,
        measurement_preferences: {
          weight: 'imperial' as 'imperial' | 'metric',
          volume: 'imperial' as 'imperial' | 'metric',
          temperature: 'fahrenheit' as 'fahrenheit' | 'celsius',
          distance: 'imperial' as 'imperial' | 'metric'
        }
      });
    }
  }, [user]); // Dependência no user

  const [locationData, setLocationData] = useState({
    address: "",
    hardiness_zone: "",
    latitude: null,
    longitude: null
  });

  // Sincronizar locationData com gardenLocation quando mudar
  useEffect(() => {
    if (gardenLocation) {
      setLocationData({
        address: gardenLocation.address || "",
        hardiness_zone: gardenLocation.hardiness_zone || "",
        latitude: gardenLocation.latitude || null,
        longitude: gardenLocation.longitude || null
      });
    } else {
      // Provide empty defaults when no garden location exists
      setLocationData({
        address: "",
        hardiness_zone: "",
        latitude: null,
        longitude: null
      });
    }
  }, [gardenLocation]);

  const handleProfileUpdate = async () => {
    setIsUpdating(true);
    
    // Validation checks
    if (!profileData.first_name || profileData.first_name.trim() === '') {
      setIsUpdating(false);
      throw new Error("First name is required");
    }

    if (!profileData.last_name || profileData.last_name.trim() === '') {
      setIsUpdating(false);
      throw new Error("Last name is required");
    }

    if (!profileData.timezone) {
      setIsUpdating(false);
      throw new Error("Please select a timezone");
    }

    try {
      await updateProfile(profileData);
    } catch (error) {
      setIsUpdating(false);
      throw error;
    } finally {
      setIsUpdating(false);
    }
  };

  const handleLocationUpdate = async (
    overrideAddress?: string,
    overrideCoordinates?: { lat: number; lng: number },
    overrideHardinessZone?: string
  ) => {
    if (!user) {
      throw new Error("User not authenticated");
    }

    // Use override values if provided (for auto-save), otherwise use state
    const addressToSave = overrideAddress ?? locationData.address;
    const hardinessZoneToSave = overrideHardinessZone ?? locationData.hardiness_zone;
    const coordinatesToSave = overrideCoordinates ?? (locationData.latitude && locationData.longitude 
      ? { lat: locationData.latitude, lng: locationData.longitude } 
      : null);

    // Validation checks
    if (!addressToSave || addressToSave.trim() === '') {
      throw new Error("Please enter a garden address");
    }

    if (!hardinessZoneToSave) {
      throw new Error("Please select a hardiness zone");
    }

    console.log("🔄 Starting location update with data:", { 
      address: addressToSave, 
      hardiness_zone: hardinessZoneToSave,
      coordinates: coordinatesToSave 
    });

    setIsUpdating(true);
    
    try {
      // Get coordinates if we don't have them but have an address
      let coordinates = coordinatesToSave;
      if (addressToSave && !coordinates) {
        console.log("📍 Getting coordinates for address:", addressToSave);
        coordinates = await locationService.getCoordinatesFromAddress(addressToSave);
        if (coordinates) {
          console.log("✅ Got coordinates:", coordinates);
        } else {
          console.log("❌ Failed to get coordinates");
          setIsUpdating(false);
          throw new Error("Could not find coordinates for this address. Please verify the address and try again.");
        }
      } else if (coordinates) {
        console.log("📍 Using provided coordinates:", coordinates);
      }

      // Prepare location update data
      const updateData: LocationUpdateData = {
        address: addressToSave,
        hardiness_zone: hardinessZoneToSave,
        latitude: coordinates?.lat,
        longitude: coordinates?.lng
      };

      console.log("💾 Saving location data:", updateData);

      // Save to database
      const updatedLocation = await gardenLocationService.upsertGardenLocation(user.id, updateData);
      
      if (updatedLocation) {
        console.log("✅ Location saved successfully:", updatedLocation);
        
        // Update the Garden Context with the new data
        setGardenLocation(updatedLocation);
        
        // Update local state to reflect saved data
        setLocationData({
          address: updatedLocation.address,
          hardiness_zone: updatedLocation.hardiness_zone,
          latitude: updatedLocation.latitude,
          longitude: updatedLocation.longitude
        });
        
        // Trigger a custom event to force weather refresh
        window.dispatchEvent(new CustomEvent('gardenLocationUpdated', { 
          detail: updatedLocation 
        }));
        
      } else {
        throw new Error("Failed to update location - no data returned");
      }
    } catch (error) {
      console.error("❌ Error updating garden location:", error);
      setIsUpdating(false);
      
      if (error instanceof Error) {
        throw error;
      }
      
      throw new Error("Failed to update garden location");
    } finally {
      setIsUpdating(false);
    }
  };

  return {
    profileData,
    setProfileData,
    locationData,
    setLocationData,
    isUpdating,
    handleProfileUpdate,
    handleLocationUpdate,
    gardenLocation
  };
};
