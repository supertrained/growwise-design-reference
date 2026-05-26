
import { Button } from "@/components/ui/button";
import { Pin, PinOff, Loader2 } from "lucide-react";
import { Plant } from "@/types";
import { useAuth } from "@/context/AuthContext";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useState } from "react";

interface PinToggleActionProps {
  plant: Plant;
  onClose: () => void;
}

const PinToggleAction = ({ plant, onClose }: PinToggleActionProps) => {
  const { user } = useAuth();
  const { pinPlant, unpinPlant } = useEnhancedGardenStore();
  const [isLoading, setIsLoading] = useState(false);

  const handlePinToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user?.id) {
      console.error("Authentication required");
      return;
    }

    setIsLoading(true);
    
    try {
      if (plant.is_pinned) {
        await unpinPlant(user.id, plant.id);
        console.log(`Plant unpinned: ${plant.plant_name}`);
      } else {
        await pinPlant(user.id, plant.id);
        console.log(`Plant pinned: ${plant.plant_name}`);
      }
      onClose();
    } catch (error) {
      console.error('Error toggling pin:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      className="w-full justify-start text-left h-auto p-3 hover:bg-gray-50 transition-colors"
      onClick={handlePinToggle}
      disabled={isLoading}
    >
      {isLoading ? (
        <>
          <Loader2 className="h-4 w-4 mr-3 animate-spin" />
          <span className="text-sm leading-5">Updating...</span>
        </>
      ) : plant.is_pinned ? (
        <>
          <PinOff className="h-4 w-4 mr-3" />
          <span className="text-sm leading-5">Unpin from Dashboard</span>
        </>
      ) : (
        <>
          <Pin className="h-4 w-4 mr-3" />
          <span className="text-sm leading-5">Pin to Dashboard</span>
        </>
      )}
    </Button>
  );
};

export default PinToggleAction;
