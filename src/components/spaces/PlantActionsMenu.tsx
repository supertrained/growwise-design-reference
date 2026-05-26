import React, { useState } from "react";
import { createPortal } from "react-dom";
import { Plant, PlantingSpace } from "@/types";
import PlantDeleteDialog from "./PlantDeleteDialog";
import PinToggleAction from "./actions/PinToggleAction";
import LearnMoreAction from "./actions/LearnMoreAction";
import EditAction from "./actions/EditAction";
import { Leaf } from "lucide-react";

interface PlantActionsMenuProps {
  plant: Plant;
  availableSpaces: PlantingSpace[];
  currentSpaceId: string;
  onLearnMore: () => void;
  onEdit?: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const PlantActionsMenu = ({ 
  plant, 
  availableSpaces, 
  currentSpaceId, 
  onLearnMore, 
  onEdit,
  open = false,
  onOpenChange
}: PlantActionsMenuProps) => {
  const [showActionsMenu, setShowActionsMenu] = useState(open);

  const handleCloseActionsMenu = () => {
    console.log('🔒 PlantActionsMenu: Closing modal without navigation');
    setShowActionsMenu(false);
    onOpenChange?.(false);
  };

  const handlePopoverOpenChange = (open: boolean) => {
    setShowActionsMenu(open);
    onOpenChange?.(open);
  };

  React.useEffect(() => {
    setShowActionsMenu(open);
  }, [open]);

  if (!plant) {
    return null;
  }

  // Don't render if not open
  if (!showActionsMenu) {
    return null;
  }

  return createPortal(
    <div 
      className="fixed inset-0 z-[9998] bg-black/20 backdrop-blur-sm" 
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.target === e.currentTarget) {
          handleCloseActionsMenu();
        }
      }}
    >
      {/* Close button for mobile */}
      <button 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleCloseActionsMenu();
        }}
        className="absolute top-4 right-4 z-[9999] w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors" 
        aria-label="Close menu"
      >
        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      
      {/* Menu positioned in center */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[9999]">
        <div className="bg-white rounded-lg shadow-xl border max-w-sm w-full pointer-events-auto">
          {/* Header with close button */}
          <div className="flex justify-between items-center p-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-emerald-600" />
              <h3 className="text-base font-semibold text-gray-900">{plant.plant_name}</h3>
            </div>
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleCloseActionsMenu();
              }}
              className="w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors" 
              aria-label="Close menu"
            >
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-1">
            <div className="space-y-1">
              <PinToggleAction plant={plant} onClose={handleCloseActionsMenu} />
              <LearnMoreAction 
                onLearnMore={onLearnMore} 
                onClose={handleCloseActionsMenu}
                plantName={plant.plant_name}
                scientificName={plant.scientific_name}
              />
              {onEdit && <EditAction onEdit={onEdit} onClose={handleCloseActionsMenu} />}
              <div className="border-t mt-1 pt-1">
                <PlantDeleteDialog 
                  plant={plant} 
                  onActionsMenuClose={handleCloseActionsMenu}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default PlantActionsMenu;