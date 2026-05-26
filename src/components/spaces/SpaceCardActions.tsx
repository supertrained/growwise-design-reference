
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import { CustomDropdown, CustomDropdownItem } from "@/components/ui/custom-dropdown";
import SpacePinToggleAction from "@/components/spaces/actions/SpacePinToggleAction";
import { PlantingSpace } from "@/types";

interface SpaceCardActionsProps {
  space: PlantingSpace;
}

const SpaceCardActions = ({ space }: SpaceCardActionsProps) => {
  const navigate = useNavigate();
  const [showActionsMenu, setShowActionsMenu] = useState(false);

  const handleActionClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div onClick={handleActionClick}>
      <CustomDropdown
        open={showActionsMenu}
        onOpenChange={setShowActionsMenu}
        align="end"
        className="w-48"
        trigger={
          <Button 
            variant="ghost" 
            size="sm"
            className="h-7 w-7 p-0 opacity-60 hover:opacity-100 transition-opacity bg-white/80 hover:bg-white shadow-sm"
          >
            <Settings className="h-3.5 w-3.5" />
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
    </div>
  );
};

export default SpaceCardActions;
