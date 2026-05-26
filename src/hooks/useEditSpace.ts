
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useGardenToggle } from "@/context/GardenToggleContext";
import { PlantingSpace } from "@/types";

export const useEditSpace = () => {
  const { id } = useParams<{ id: string }>();
  const [currentSpace, setCurrentSpace] = useState<PlantingSpace | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();
  const { spaces, updateSpace, deleteSpace, plants } = useEnhancedGardenStore();
  const { setActiveView } = useGardenToggle();

  useEffect(() => {
    console.log("EditSpace - useEffect triggered, id:", id, "spaces length:", spaces.length);
    if (id && spaces.length > 0) {
      const space = spaces.find(s => s.id === id);
      console.log("EditSpace - Found space:", space);
      if (space) {
        setCurrentSpace(space);
        setIsLoading(false);
      } else {
        console.log("EditSpace - Space not found, navigating to garden");
        setActiveView('spaces');
        navigate("/garden");
      }
    }
  }, [id, spaces, navigate]);

  const handleUpdateSpace = async (formData: any) => {
    try {
      console.log("EditSpace - Updating space with final form data:", formData);
      if (!currentSpace) {
        console.error("EditSpace - No current space to update");
        return;
      }
      
      const updatedSpace = { ...currentSpace, ...formData };
      console.log("EditSpace - Calling updateSpace with:", updatedSpace);
      await updateSpace(updatedSpace);
      console.log(`Space updated successfully: ${formData.name}`);
      navigate(`/spaces/${id}`);
    } catch (error) {
      console.error("EditSpace - Error updating space:", error);
    }
  };

  const handleDeleteSpace = async () => {
    if (!currentSpace) {
      console.log("EditSpace - No current space to delete");
      return;
    }
    
    console.log("EditSpace - Starting delete process for space:", currentSpace.id);
    setIsDeleting(true);
    
    try {
      const plantsInSpace = plants.filter(p => p.space_id === currentSpace.id);
      console.log("EditSpace - Plants in space to be deleted:", plantsInSpace.length);
      
      console.log("EditSpace - Calling deleteSpace from enhanced store...");
      await deleteSpace(currentSpace.id);
      
      console.log("EditSpace - Delete operation completed successfully");
      console.log(`Space deleted: ${currentSpace.name} and ${plantsInSpace.length} plant(s) removed`);
      
      setActiveView('spaces');
      navigate("/garden");
      
    } catch (error) {
      console.error("EditSpace - Error deleting space:", error);
      setIsDeleting(false);
    }
  };

  return {
    currentSpace,
    isLoading,
    isDeleting,
    handleUpdateSpace,
    handleDeleteSpace
  };
};
