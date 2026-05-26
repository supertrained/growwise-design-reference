
import AppLayout from "@/components/layout/AppLayout";
import DisplaySettings from "@/components/settings/DisplaySettings";
import PersonalInfoSection from "@/components/profile/PersonalInfoSection";
import MeasurementPreferencesSection from "@/components/profile/MeasurementPreferencesSection";
import GardenLocationSection from "@/components/profile/GardenLocationSection";
import AccessibilitySettings from "@/components/settings/AccessibilitySettings";
import ResetDatabase from "@/components/ResetDatabase";
import { useProfileData } from "@/hooks/useProfileData";
import { useAccessibilityMode } from "@/hooks/useAccessibilityMode";
import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";

const ProfileContent = () => {
  const { user, isLoading: authLoading } = useAuth();
  const {
    profileData,
    setProfileData,
    locationData,
    setLocationData,
    isUpdating,
    handleProfileUpdate,
    handleLocationUpdate,
    gardenLocation
  } = useProfileData();

  // Redirect if not authenticated
  if (!user && !authLoading) {
    return <Navigate to="/auth" replace />;
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // const { accessibilityMode, toggleAccessibilityMode } = useAccessibilityMode();

  return (
    <div className="max-w-4xl mx-auto space-y-6 px-4 md:px-6 pt-6 safe-bottom-content">
      {/* Display Settings */}
      <DisplaySettings />

      {/* Personal Information */}
      <PersonalInfoSection
        profileData={profileData}
        onProfileDataChange={setProfileData}
        onUpdate={handleProfileUpdate}
        isUpdating={isUpdating}
      />

      {/* Accessibility Settings - Hidden */}
      {/* <AccessibilitySettings 
        accessibilityMode={accessibilityMode}
        onAccessibilityModeChange={toggleAccessibilityMode}
      /> */}

      {/* Garden Location */}
      <GardenLocationSection 
        gardenLocation={gardenLocation}
        locationData={locationData}
        profileData={profileData}
        onLocationDataChange={setLocationData}
        onProfileDataChange={setProfileData}
        onUpdate={(address, coordinates, hardinessZone) => 
          handleLocationUpdate(address, coordinates, hardinessZone)
        }
        isUpdating={isUpdating}
      />
      
      {/* Reset Database Section */}
      <ResetDatabase />
    </div>
  );
};

const Profile = () => {
  return (
    <AppLayout title="My Profile">
      <ProfileContent />
    </AppLayout>
  );
};

export default Profile;
