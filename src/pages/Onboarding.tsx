
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Check, ChevronRight } from "lucide-react";
import { LocationStep } from "@/components/auth/signup/LocationStep";
import { PreferencesStep } from "@/components/auth/signup/PreferencesStep";
import { 
  locationSchema, 
  preferencesSchema,
  LocationData,
  PreferencesData
} from "@/components/auth/schemas/signupSchemas";
import { timezones } from "@/components/auth/constants/timezones";
import { supabase } from "@/integrations/supabase/client";
import { locationService } from "@/services/locationService";

const Onboarding = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Detect if user is coming from SSO (has first/last name but no location)
  const isSSO = user && user.first_name && user.last_name;

  // Form for location
  const locationForm = useForm<LocationData>({
    resolver: zodResolver(locationSchema),
    defaultValues: {
      address: "",
      timezone: "",
      hardiness_zone: "",
      coordinates: undefined,
    },
  });

  // Form for preferences
  const preferencesForm = useForm<PreferencesData>({
    resolver: zodResolver(preferencesSchema),
    defaultValues: {
      weight: user?.measurement_preferences?.weight || "imperial",
      volume: user?.measurement_preferences?.volume || "imperial",
      temperature: user?.measurement_preferences?.temperature || "fahrenheit",
      distance: user?.measurement_preferences?.distance || "imperial",
    },
  });

  // Initialize timezone default value
  useEffect(() => {
    if (timezones.length > 0 && !locationForm.getValues().timezone) {
      locationForm.setValue("timezone", timezones[0].value);
    }
  }, [locationForm]);

  // Redirect if already completed onboarding
  useEffect(() => {
    if (user?.onboarding_completed) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const onSubmitLocation = async (data: LocationData) => {
    console.log("Location submitted:", data);
    setIsLoading(true);
    setError(null);
    
    try {
      const locationData = data;
      
      // Get coordinates
      let latitude = 0;
      let longitude = 0;
      
      if (locationData.coordinates) {
        latitude = locationData.coordinates.lat;
        longitude = locationData.coordinates.lng;
      } else if (locationData.address) {
        const coordinates = await locationService.getCoordinatesFromAddress(locationData.address);
        if (coordinates) {
          latitude = coordinates.lat;
          longitude = coordinates.lng;
        }
      }

      // Create garden location
      if (user && locationData.address) {
        const { error: locationError } = await supabase
          .from('garden_locations')
          .upsert({
            user_id: user.id,
            address: locationData.address,
            hardiness_zone: locationData.hardiness_zone || null,
            latitude: latitude,
            longitude: longitude
          }, {
            onConflict: 'user_id'
          });

        if (locationError) {
          console.error('Error creating garden location:', locationError);
          setError('Failed to save garden location');
          setIsLoading(false);
          return;
        }
      }

      // Update profile with preferences, timezone, and mark onboarding as complete
      await updateProfile({
        timezone: locationData.timezone,
        measurement_preferences: {
          weight: 'metric',
          volume: 'metric',
          temperature: 'celsius',
          distance: 'metric'
        },
        onboarding_completed: true
      });

      setStep(2);
    } catch (error) {
      console.error("Onboarding error:", error);
      setError("Failed to complete onboarding");
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        // Location step
        return (
          <>
            {error && (
              <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
                {error}
              </div>
            )}
            <LocationStep 
              form={locationForm} 
              onSubmit={onSubmitLocation}
              onBack={() => navigate('/auth')}
              isLoading={isLoading}
            />
          </>
        );
      
      case 2:
        // Completion step
        return (
          <Card className="max-w-lg w-full border-none shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl md:text-3xl font-bold tracking-tight leading-tight">You're all set!</CardTitle>
              <CardDescription className="text-lg md:text-xl text-muted-foreground leading-7">
                Let's start building your garden profile
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 text-center">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                <Check className="h-10 w-10 text-emerald-600" />
              </div>
              <div>
                <p className="text-base leading-6 text-foreground mb-4">
                  Your garden location has been set up. Now you can:
                </p>
                <ul className="text-left space-y-3 max-w-xs mx-auto">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                    <span className="text-base leading-6">Create your first planting space</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                    <span className="text-base leading-6">Add plants to your garden</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                    <span className="text-base leading-6">Get personalized guidance from Garden AI</span>
                  </li>
                </ul>
              </div>
            </CardContent>
            <CardFooter className="flex justify-center">
              <Button 
                onClick={() => navigate('/')}
                className="w-full md:w-auto"
              >
                Go to Dashboard
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        );
        
      default:
        return null;
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-emerald-50 to-emerald-100 p-4"
      style={{ paddingBottom: 'calc(24px + var(--safe-area-inset-bottom, 0px))' }}
    >
      <div className="w-full max-w-lg">
        {renderStep()}
      </div>
    </div>
  );
};

export default Onboarding;
