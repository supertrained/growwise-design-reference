import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Settings } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  EnhancedSelect,
  EnhancedSelectContent,
  EnhancedSelectItem,
  EnhancedSelectTrigger,
} from "@/components/ui/enhanced-select";
import SpacePinToggleAction from "@/components/spaces/actions/SpacePinToggleAction";
import SpaceDeleteAction from "@/components/spaces/actions/SpaceDeleteAction";
import { PlantingSpace } from "@/types";
import { useState } from "react";
import { H1 } from "@/components/ui/typography";
import { useGardenToggle } from "@/context/GardenToggleContext";

interface SpaceDetailHeaderProps {
  space: PlantingSpace;
  spaces?: PlantingSpace[];
}

const SpaceDetailHeader = ({ space, spaces = [] }: SpaceDetailHeaderProps) => {
  const navigate = useNavigate();
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const { setActiveView } = useGardenToggle();

  const handleBack = () => {
    setActiveView('spaces');
    navigate('/garden');
  };

  const handleSpaceChange = (spaceId: string) => {
    navigate(`/spaces/${spaceId}`);
  };

  return (
    <div className="px-4 py-2 space-y-2">
      <div className="flex items-center gap-3">
        <H1 className="font-semibold">{space.name}</H1>

        <DropdownMenu open={showSettingsMenu} onOpenChange={setShowSettingsMenu}>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon"
              className="h-10 w-10 rounded-xl bg-white/80 hover:bg-white border border-gray-200 hover:border-gray-300 opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg ml-auto"
            >
              <Settings className="h-4 w-4 text-gray-600" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 mr-4 sm:mr-0 sm:w-48 border-gray-200 bg-white/95 backdrop-blur-sm">
            <SpacePinToggleAction 
              space={space} 
              onClose={() => setShowSettingsMenu(false)} 
            />
            <DropdownMenuItem onClick={() => navigate(`/spaces/edit/${space.id}`)} className="hover:bg-emerald-50">
              Edit space
            </DropdownMenuItem>
            <SpaceDeleteAction 
              space={space} 
              onClose={() => setShowSettingsMenu(false)} 
            />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default SpaceDetailHeader;
