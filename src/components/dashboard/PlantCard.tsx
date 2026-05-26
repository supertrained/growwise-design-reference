import React, { memo, useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plant } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Pin, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useNavigationStore } from "@/store/useNavigationStore";
import PlantActionsMenu from "@/components/spaces/PlantActionsMenu";
import PlantImageWithSkeleton from "@/components/plants/PlantImageWithSkeleton";
interface PlantCardProps {
  plant: Plant;
  hideLocation?: boolean;
  onPinToggle?: (e: React.MouseEvent, plant: Plant) => void;
}
const PlantCard = memo(({
  plant,
  hideLocation = false,
  onPinToggle
}: PlantCardProps) => {
  const navigate = useNavigate();
  const {
    spaces,
    plants
  } = useEnhancedGardenStore();
  const {
    setSourcePage,
    setPlantNavigationContext
  } = useNavigationStore();
  const [showActionsMenu, setShowActionsMenu] = useState(false);

  // Memoize space lookup for performance
  const space = React.useMemo(() => spaces.find(s => s.id === plant.space_id), [spaces, plant.space_id]);
  const handlePlantClick = useCallback(() => {
    console.log('Plant card clicked for:', plant.plant_name, 'ID:', plant.id);

    // Ensure navigation context is set with current plants
    setPlantNavigationContext('plants', plants);
    setSourcePage('/plants');

    // Navigate to plant detail
    navigate(`/plants/${plant.id}`);
  }, [plant.plant_name, plant.id, setPlantNavigationContext, plants, setSourcePage, navigate]);
  const handleLearnMore = useCallback(() => {
    console.log("Learn more clicked for plant:", plant.plant_name);
    // Don't navigate - let the LearnMoreAction component handle the AI modal
    // The LearnMoreAction has its own GardenCompanionModal that works properly
  }, [plant.plant_name]);
  const handleEdit = useCallback(() => {
    console.log("Edit plant clicked for:", plant.plant_name);
    setSourcePage('/plants');
    navigate(`/plants/edit/${plant.id}`);
  }, [plant.plant_name, plant.id, setSourcePage, navigate]);
  const handleImageClick = useCallback((e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const isButton = target.closest('button');
    const isPopover = target.closest('[data-radix-popover-content]');
    const isModalOpen = showActionsMenu;
    
    // Don't navigate if modal is open or if clicking on a button/popover
    if (!isButton && !isPopover && !isModalOpen) {
      handlePlantClick();
    }
  }, [handlePlantClick, showActionsMenu]);
  const handlePinClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onPinToggle) {
      onPinToggle(e, plant);
    }
  }, [onPinToggle, plant]);
  const handleSettingsClick = useCallback((e: React.MouseEvent) => {
    console.log('🔧 Settings clicked for plant:', plant.plant_name);
    e.preventDefault();
    e.stopPropagation();
    setShowActionsMenu(true);
    console.log('🔧 showActionsMenu set to true');
  }, [plant.plant_name]);
  return <>
      <Card className="group overflow-hidden border border-emerald-200 hover:shadow-xl active:scale-[0.98] active:shadow-md transition-all duration-200 cursor-pointer shadow-md">
        <div className="relative w-full aspect-square overflow-hidden bg-gray-100 rounded-t-lg shadow-sm">
          <PlantImageWithSkeleton plant={plant} onClick={handleImageClick} onSettingsClick={handleSettingsClick}>
            {/* Prominent pin button - top-right corner */}
            {onPinToggle && <button onClick={handlePinClick} className={`
                  absolute top-2 right-2 z-50 min-w-[22px] min-h-[22px] w-3 h-3 
                  rounded-full flex items-center justify-center
                  transition-all duration-200 hover:scale-105 hover:shadow-md focus:outline-none 
                  focus:ring-2 focus:ring-offset-1 focus:ring-emerald-400/50
                  ${plant.is_pinned ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md' : 'bg-white/80 hover:bg-white text-muted-foreground hover:text-emerald-600 shadow-sm backdrop-blur-sm'}
                `} title={plant.is_pinned ? "Unpin this plant" : "Pin this plant"} type="button" aria-label={plant.is_pinned ? "Unpin this plant" : "Pin this plant"} aria-pressed={plant.is_pinned} tabIndex={0}>
                <Pin className={`h-3.5 w-3.5 transition-all duration-200 ${plant.is_pinned ? 'fill-current' : ''}`} />
              </button>}
          </PlantImageWithSkeleton>
        </div>
        
        <CardContent className="p-4 bg-background" onClick={handlePlantClick}>
            <div className="space-y-2">
              <div>
                <h3 className="font-semibold text-base leading-tight text-foreground">{plant.plant_name}</h3>
                
              </div>
              
            </div>
        </CardContent>
      </Card>

      {/* Settings menu - now self-contained */}
      <PlantActionsMenu 
        plant={plant} 
        availableSpaces={spaces} 
        currentSpaceId={plant.space_id} 
        onLearnMore={handleLearnMore} 
        onEdit={handleEdit} 
        open={showActionsMenu} 
        onOpenChange={setShowActionsMenu} 
      />
    </>;
});
PlantCard.displayName = 'PlantCard';
export default PlantCard;