
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import { CustomDropdown, CustomDropdownItem } from "@/components/ui/custom-dropdown";
import SpacePinToggleAction from "@/components/spaces/actions/SpacePinToggleAction";
import { PlantingSpace } from "@/types";

interface SpaceDetailActionsProps {
  space: PlantingSpace;
}

const SpaceDetailActions = ({ space }: SpaceDetailActionsProps) => {
  const navigate = useNavigate();
  const [showActionsMenu, setShowActionsMenu] = useState(false);

  return (
    <CustomDropdown
      open={showActionsMenu}
      onOpenChange={setShowActionsMenu}
      align="end"
      className="w-48"
      trigger={
        <Button 
          variant="ghost" 
          size="sm"
          className="h-8 w-8 p-0 opacity-60 hover:opacity-100 transition-opacity"
        >
          <Settings className="h-3 w-3" />
        </Button>
      }
    >
      <SpacePinToggleAction 
        space={space} 
        onClose={() => setShowActionsMenu(false)} 
      />
      <CustomDropdownItem
        onSelect={() => navigate(`/spaces/edit/${space.id}`)}
      >
        Edit Space
      </CustomDropdownItem>
    </CustomDropdown>
  );
};

export default SpaceDetailActions;
