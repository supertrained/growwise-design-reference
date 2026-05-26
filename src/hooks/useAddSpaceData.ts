
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useAuth } from "@/context/AuthContext";
import { useGardenToggle } from "@/context/GardenToggleContext";
import { useNavigation } from "@/context/NavigationContext";
import * as z from "zod";
import { basicInfoSchema } from "@/pages/spaces/schemas/addSpaceSchemas";

export const useAddSpaceData = () => {
  const [step, setStep] = useState(1);
  const [isIndoor, setIsIndoor] = useState(true);
  const [formData, setFormData] = useState<any>({});
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { addSpace, invalidateCache, fetchSpaces } = useEnhancedGardenStore();
  const { setActiveView } = useGardenToggle();
  const { getPendingPlant, clearPendingPlant, setPreSelectedSpace } = useNavigation();

  // Check if we came from the add-plant flow
  const source = searchParams.get('source');
  const isFromAddPlant = source === 'add-plant';

  const onSubmitBasicInfo = (data: z.infer<typeof basicInfoSchema>) => {
    console.log("Step 1 - Basic info submitted:", data);
    setFormData({ ...formData, ...data });
    setIsIndoor(data.is_indoor);
    console.log("Moving to step 2, isIndoor:", data.is_indoor);
    setStep(2);
  };

  const onSubmitEnvironment = (data: any) => {
    console.log("Step 2 - Environment data submitted:", data);
    console.log("Current formData before merge:", formData);
    const updatedFormData = { ...formData, ...data };
    setFormData(updatedFormData);
    console.log("Updated form data after step 2:", updatedFormData);
    console.log("isIndoor:", isIndoor);
    
    // For both indoor and outdoor, go directly to review step (step 3)
    setStep(3);
  };

  const handleCreateSpace = async () => {
    if (!user?.id) {
      console.error("Authentication required - Please log in to create a space");
      return;
    }

    try {
      console.log("Creating space with final form data:", formData);
      
      // Invalidate cache before creating to ensure fresh state
      invalidateCache();
      
      // Create the space using the enhanced store
      const newSpace = await addSpace(user.id, formData);
      console.log("✅ Space created successfully:", newSpace);
      
      // Force refresh spaces data to ensure immediate visibility
      await fetchSpaces(user.id, true);
      
      console.log(`Space created successfully: ${formData.name}`);
      
      // Check if we came from add-plant flow and have a pending plant
      const pendingPlant = getPendingPlant();
      
      if (isFromAddPlant && pendingPlant) {
        // Set the newly created space as pre-selected
        setPreSelectedSpace(newSpace.id, newSpace.name);
        
        // Navigate back to add plant with the pending plant data
        console.log('🔄 Returning to add-plant flow with pending plant:', pendingPlant.plant.common_name);
        clearPendingPlant();
        navigate('/plants/add', { 
          state: { preselectedPlant: pendingPlant.plant },
          replace: true 
        });
      } else if (isFromAddPlant) {
        // Came from add-plant but no pending plant (e.g., empty state scenario)
        // Set the newly created space as pre-selected and go to add plant
        setPreSelectedSpace(newSpace.id, newSpace.name);
        navigate('/plants/add', { replace: true });
      } else {
        // Standard flow - navigate to the newly created space
        navigate(`/spaces/${newSpace.id}`);
      }
    } catch (error) {
      console.error("❌ Error creating space:", error);
    }
  };

  const goBack = () => {
    if (step === 1) {
      // If going back from step 1 and we have a pending plant, return to add-plant
      const pendingPlant = getPendingPlant();
      if (isFromAddPlant && pendingPlant) {
        navigate('/plants/add', { 
          state: { preselectedPlant: pendingPlant.plant },
          replace: true 
        });
        return;
      }
      navigate(-1);
    } else {
      setStep(step - 1);
    }
  };

  return {
    step,
    isIndoor,
    formData,
    onSubmitBasicInfo,
    onSubmitEnvironment,
    handleCreateSpace,
    goBack,
    setStep,
    isFromAddPlant
  };
};
