
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/context/AuthContext";
import { ProgressIndicator } from "./signup/ProgressIndicator";
import { PersonalInfoStep } from "./signup/PersonalInfoStep";
import { LocationStep } from "./signup/LocationStep";
import { PreferencesStep } from "./signup/PreferencesStep";
import { 
  personalInfoSchema, 
  locationSchema, 
  preferencesSchema,
  PersonalInfoData,
  LocationData,
  PreferencesData
} from "./schemas/signupSchemas";
import { timezones } from "./constants/timezones";
import { useNavigate } from "react-router-dom";

interface SignupFormProps {
  onBack: () => void;
}

const SignupForm = ({ onBack }: SignupFormProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  // Form for step 1
  const personalInfoForm = useForm<PersonalInfoData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Form for step 2 - Updated to include coordinates
  const locationForm = useForm<LocationData>({
    resolver: zodResolver(locationSchema),
    defaultValues: {
      address: "",
      timezone: "",
      hardiness_zone: "",
      coordinates: undefined,
    },
  });

  // Form for step 3
  const preferencesForm = useForm<PreferencesData>({
    resolver: zodResolver(preferencesSchema),
    defaultValues: {
      weight: "imperial",
      volume: "imperial",
      temperature: "fahrenheit",
      distance: "imperial",
    },
  });

  // Force initialization of timezone default value
  useEffect(() => {
    if (step === 2 && timezones.length > 0 && !locationForm.getValues().timezone) {
      locationForm.setValue("timezone", timezones[0].value);
    }
  }, [step, locationForm]);

  const onSubmitPersonalInfo = (data: PersonalInfoData) => {
    console.log("Personal info submitted:", data);
    setFormData({ ...formData, ...data });
    setStep(2);
  };

  const onSubmitLocation = async (data: LocationData) => {
    console.log("Location submitted:", data);
    console.log("Coordinates received:", data.coordinates);
    
    setIsLoading(true);
    try {
      const fullData = {
        ...formData,
        ...data,
        measurement_preferences: {
          weight: 'metric',
          volume: 'metric',
          temperature: 'celsius',
          distance: 'metric'
        },
      };
      
      console.log("Final signup data:", fullData);
      const result = await signup(fullData);
      
      // Check if email confirmation is required
      if (result && 'requiresEmailConfirmation' in result && result.requiresEmailConfirmation) {
        console.log("Email confirmation required - redirecting to login");
        
        // Switch back to login tab after a brief delay
        setTimeout(() => {
          onBack(); // This will switch back to the login tab
          window.history.replaceState({}, '', '/auth?confirm=email');
        }, 3000);
        
        setIsLoading(false);
        return;
      }
      
      // If no confirmation needed, redirect will happen automatically via Auth component
      
    } catch (error: any) {
      console.error("Signup error:", error);
      
      // Handle existing user error specifically
      if (error.message === 'USER_EXISTS') {
        console.error("User already exists - redirecting to login");
        
        // Switch to login tab after 3 seconds
        setTimeout(() => {
          onBack();
        }, 3000);
      } else {
        console.error("Signup failed:", error.message);
      }
      
      setIsLoading(false);
    }
  };

  const renderCurrentStep = () => {
    switch (step) {
      case 1:
        return (
          <PersonalInfoStep 
            form={personalInfoForm}
            onSubmit={onSubmitPersonalInfo}
            onBack={onBack}
          />
        );
      
      case 2:
        return (
          <LocationStep 
            form={locationForm} 
            onSubmit={onSubmitLocation}
            onBack={() => setStep(1)}
            isLoading={isLoading}
          />
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <ProgressIndicator currentStep={step} totalSteps={2} />
      {renderCurrentStep()}
    </div>
  );
};

export default SignupForm;
