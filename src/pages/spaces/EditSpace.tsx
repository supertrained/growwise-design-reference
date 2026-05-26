import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import * as z from "zod";
import { useMeasurements } from "@/hooks/useMeasurements";
import { 
  basicInfoSchema, 
  indoorEnvironmentSchema, 
  outdoorEnvironmentSchema
} from "./schemas/addSpaceSchemas";
import BasicInfoStep from "./components/BasicInfoStep";
import IndoorEnvironmentStep from "./components/IndoorEnvironmentStep";
import OutdoorEnvironmentStep from "./components/OutdoorEnvironmentStep";
import ReviewStep from "./components/ReviewStep";
import ProgressBar from "./components/ProgressBar";
import EditSpaceHeader from "@/components/spaces/edit/EditSpaceHeader";
import { useEditSpace } from "@/hooks/useEditSpace";
import { useSpaceFormData } from "@/hooks/useSpaceFormData";

const EditSpace = () => {
  const navigate = useNavigate();
  const { convertInputToStandardUnit } = useMeasurements();
  const {
    currentSpace,
    isLoading,
    isDeleting,
    handleUpdateSpace,
    handleDeleteSpace
  } = useEditSpace();

  const {
    step,
    setStep,
    isIndoor,
    setIsIndoor,
    formData,
    originalSpaceData,
    initializeFormData,
    updateFormData,
    getChanges
  } = useSpaceFormData(currentSpace);

  useEffect(() => {
    if (currentSpace) {
      initializeFormData(currentSpace);
    }
  }, [currentSpace]);

  const onSubmitBasicInfo = (data: z.infer<typeof basicInfoSchema>) => {
    console.log("EditSpace - Step 1 basic info submitted:", data);
    const updatedFormData = updateFormData(data);
    setIsIndoor(data.is_indoor);
    console.log("EditSpace - Updated form data after step 1:", updatedFormData);
    setStep(2);
  };

  const onSubmitEnvironment = (data: any) => {
    console.log("EditSpace - Step 2 environment data submitted:", data);
    const updatedFormData = updateFormData(data);
    console.log("EditSpace - Updated form data after step 2:", updatedFormData);
    
    // For both indoor and outdoor spaces, go directly to review step (step 3)
    setStep(3);
  };

  const handleSpaceUpdate = () => {
    handleUpdateSpace(formData);
  };

  const renderStep = () => {
    console.log("EditSpace - Rendering step:", step, "isIndoor:", isIndoor);
    
    switch (step) {
      case 1:
        return (
          <BasicInfoStep 
            onSubmit={onSubmitBasicInfo}
            onBack={() => navigate(`/spaces/${currentSpace?.id}`)}
            defaultValues={{
              name: formData.name || "",
              is_indoor: formData.is_indoor ?? true
            }}
            isEditMode={true}
          />
        );

      case 2:
        return isIndoor ? (
          <IndoorEnvironmentStep 
            onSubmit={onSubmitEnvironment}
            onBack={() => setStep(1)}
            defaultValues={{
              is_humid_room: formData.is_humid_room || false,
              window_directions: formData.window_directions || [],
              overall_light_level: formData.overall_light_level ?? 2,
              draft_level: formData.draft_level ?? 0
            }}
          />
        ) : (
          <OutdoorEnvironmentStep 
            onSubmit={onSubmitEnvironment}
            onBack={() => setStep(1)}
            defaultValues={formData}
          />
        );

      case 3:
        // Review step for both indoor and outdoor spaces with changes tracking
        return (
          <ReviewStep 
            formData={formData}
            originalSpaceData={originalSpaceData}
            changes={getChanges()}
            onCreateSpace={handleSpaceUpdate}
            onBack={() => setStep(2)}
            isEditMode={true}
          />
        );

      default:
        console.log("EditSpace - Unknown step:", step);
        return null;
    }
  };

  if (isLoading) {
    return (
      <AppLayout title="Edit Space" backgroundColor="bg-sky-50">
        <div className="max-w-lg mx-auto px-4 space-y-6 animate-pulse">
          {/* Header skeleton */}
          <div className="text-center p-4 bg-white rounded-lg border border-gray-200">
            <div className="h-7 bg-muted rounded w-2/3 mx-auto mb-2" />
            <div className="h-4 bg-muted rounded w-1/3 mx-auto" />
          </div>
          {/* Progress bar skeleton */}
          <div className="h-2 bg-muted rounded" />
          {/* Form skeleton */}
          <div className="space-y-4">
            <div className="h-12 bg-muted rounded" />
            <div className="h-12 bg-muted rounded" />
            <div className="h-32 bg-muted rounded" />
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Edit Space" backgroundColor="bg-sky-50">
      <div className="max-w-lg mx-auto">
        {/* Prominent Space Name Header */}
        {currentSpace && (
          <div className="text-center mb-6 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              Editing: {currentSpace.name}
            </h1>
            <p className="text-gray-600 text-sm">
              {currentSpace.is_indoor ? 'Indoor' : 'Outdoor'} planting space
            </p>
          </div>
        )}
        
        <ProgressBar step={step} isIndoor={isIndoor} />
        {renderStep()}
        
        {/* Delete Space Button - Moved to bottom */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <EditSpaceHeader 
            currentSpace={currentSpace}
          />
        </div>
      </div>
    </AppLayout>
  );
};

export default EditSpace;
