
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Pin, PinOff } from "lucide-react";
import { PlantingSpace } from "@/types";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useAuth } from "@/context/AuthContext";

interface SpacePinToggleActionProps {
  space: PlantingSpace;
  onClose: () => void;
}

const SpacePinToggleAction = ({ space, onClose }: SpacePinToggleActionProps) => {
  const { pinSpace, unpinSpace } = useEnhancedGardenStore();
  const { user } = useAuth();

  const handlePinToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user?.id) {
      console.error("Error - You must be logged in to pin spaces");
      return;
    }
    
    console.log("Space pin toggle clicked for:", space.name, "Current pinned state:", space.is_pinned);
    
    try {
      if (space.is_pinned) {
        await unpinSpace(user.id, space.id);
        console.log(`Space unpinned: ${space.name} has been unpinned from the dashboard`);
      } else {
        await pinSpace(user.id, space.id);
        console.log(`Space pinned: ${space.name} has been pinned to the dashboard`);
      }
      onClose();
    } catch (error) {
      console.error("Error toggling space pin:", error);
    }
  };

  return (
    <DropdownMenuItem
      onClick={handlePinToggle}
      className="cursor-pointer"
    >
      {space.is_pinned ? (
        <>
          <PinOff className="h-4 w-4 mr-2" />
          <span>Unpin from Dashboard</span>
        </>
      ) : (
        <>
          <Pin className="h-4 w-4 mr-2" />
          <span>Pin to Dashboard</span>
        </>
      )}
    </DropdownMenuItem>
  );
};

export default SpacePinToggleAction;
