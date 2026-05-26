import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useGardenToggle } from "@/context/GardenToggleContext";
import { PlantingSpace } from "@/types";

export const useDeleteSpace = () => {
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();
  const { deleteSpace, plants } = useEnhancedGardenStore();
  const { setActiveView } = useGardenToggle();

  const handleDeleteSpace = async (space: PlantingSpace) => {
    console.log("DeleteSpace - Starting delete process for space:", space.id);
    setIsDeleting(true);
    
    try {
      const plantsInSpace = plants.filter(p => p.space_id === space.id);
      console.log("DeleteSpace - Plants in space to be deleted:", plantsInSpace.length);
      
      console.log("DeleteSpace - Calling deleteSpace from enhanced store...");
      await deleteSpace(space.id);
      
      console.log("DeleteSpace - Delete operation completed successfully");
      console.log(`Space deleted successfully: ${space.name} and ${plantsInSpace.length} plant(s) removed`);
      
      setActiveView('spaces');
      navigate("/garden");
      
    } catch (error) {
      console.error("DeleteSpace - Error deleting space:", error);
      setIsDeleting(false);
    }
  };

  return {
    isDeleting,
    handleDeleteSpace
  };
};