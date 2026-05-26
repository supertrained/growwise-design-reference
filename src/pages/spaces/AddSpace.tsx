
import AppLayout from "@/components/layout/AppLayout";
import { useAddSpaceData } from "@/hooks/useAddSpaceData";
import BasicInfoStep from "./components/BasicInfoStep";
import IndoorEnvironmentStep from "./components/IndoorEnvironmentStep";
import OutdoorEnvironmentStep from "./components/OutdoorEnvironmentStep";
import ReviewStep from "./components/ReviewStep";
import ProgressBar from "./components/ProgressBar";
import { useEffect } from "react";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useAuth } from "@/context/AuthContext";
import { useKeyboardMode } from "@/hooks/useKeyboardMode";

const AddSpace = () => {
  const { user } = useAuth();
  const { invalidateCache } = useEnhancedGardenStore();
  
  // Enable keyboard overlap mode for this page only (Android)
  useKeyboardMode('overlap');
  
  const {
    step,
    isIndoor,
    formData,
    onSubmitBasicInfo,
    onSubmitEnvironment,
    handleCreateSpace,
    goBack,
    setStep
  } = useAddSpaceData();

  // Invalidate cache when component mounts to ensure fresh data
  useEffect(() => {
    if (user?.id) {
      console.log('🔄 AddSpace: Invalidating cache on mount for fresh start');
      invalidateCache();
    }
  }, [user?.id, invalidateCache]);

  const renderStep = () => {
    console.log("Rendering step:", step, "isIndoor:", isIndoor);
    
    switch (step) {
      case 1:
        return (
          <BasicInfoStep 
            onSubmit={onSubmitBasicInfo}
            onBack={goBack}
          />
        );

      case 2:
        return isIndoor ? (
          <IndoorEnvironmentStep 
            onSubmit={onSubmitEnvironment}
            onBack={() => setStep(1)}
          />
        ) : (
          <OutdoorEnvironmentStep 
            onSubmit={onSubmitEnvironment}
            onBack={() => setStep(1)}
          />
        );

      case 3:
        // Review step for both indoor and outdoor spaces
        return (
          <ReviewStep 
            formData={formData}
            onCreateSpace={handleCreateSpace}
            onBack={() => setStep(2)}
          />
        );

      default:
        console.log("Unknown step:", step);
        return null;
    }
  };

  return (
    <AppLayout title="Add Space" backgroundColor="bg-sky-50">
      <div className="px-4 pt-6 pb-32 md:pb-8">
        <div className="max-w-lg mx-auto space-y-6">
          <ProgressBar step={step} isIndoor={isIndoor} />
          {renderStep()}
        </div>
      </div>
    </AppLayout>
  );
};

export default AddSpace;
