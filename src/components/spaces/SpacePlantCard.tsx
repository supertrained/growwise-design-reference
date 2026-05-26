
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Plant, PlantingSpace } from "@/types";
import { useNavigate } from "react-router-dom";
import { useNavigation } from "@/context/NavigationContext";
import { useNavigationStore } from "@/store/useNavigationStore";
import GardenCompanionModal from "@/components/GardenCompanionModal";
import PlantCardImage from './PlantCardImage';
import PlantCardContent from './PlantCardContent';
import PlantActionsMenu from './PlantActionsMenu';

interface SpacePlantCardProps {
  plant: Plant;
  availableSpaces: PlantingSpace[];
  currentSpaceId: string;
  spacePlants: Plant[];
}

const SpacePlantCard = ({ plant, availableSpaces, currentSpaceId, spacePlants }: SpacePlantCardProps) => {
  const navigate = useNavigate();
  const { setSourcePage } = useNavigation();
  const { setPlantNavigationContext } = useNavigationStore();
  const [showAIModal, setShowAIModal] = useState(false);
  const [showActionsMenu, setShowActionsMenu] = useState(false);

  const handleLearnMore = () => {
    setShowAIModal(true);
  };

  const handleNavigateToPlant = () => {
    console.log('SpacePlantCard: Navigating to plant detail for:', plant.plant_name, 'ID:', plant.id);
    
    const space = availableSpaces.find(s => s.id === currentSpaceId);
    console.log('SpacePlantCard: Setting navigation context with space:', space?.name, 'spacePlants count:', spacePlants.length);
    
    // Set up navigation context for space-based navigation
    setPlantNavigationContext('space', spacePlants, currentSpaceId, space?.name);
    setSourcePage(`/spaces/${currentSpaceId}`);
    
    // Navigate to plant detail
    navigate(`/plants/${plant.id}`);
  };

  const handleEdit = () => {
    console.log('SpacePlantCard: Navigating to edit plant:', plant.plant_name);
    setSourcePage(`/spaces/${currentSpaceId}`);
    navigate(`/plants/edit/${plant.id}`);
  };

  const handleCardClick = (e: React.MouseEvent) => {
    // Prevent navigation if clicking on action buttons
    const target = e.target as HTMLElement;
    const isButton = target.closest('button');
    const isPopover = target.closest('[data-radix-popover-content]');
    
    if (!isButton && !isPopover) {
      console.log('SpacePlantCard: Card clicked, navigating to plant detail');
      handleNavigateToPlant();
    }
  };

  const handleSettingsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowActionsMenu(true);
  };

  return (
    <>
      <Card 
        className="group relative border border-emerald-200 hover:shadow-xl active:scale-[0.98] active:shadow-md transition-all duration-200 overflow-hidden w-full cursor-pointer shadow-md"
        onClick={handleCardClick}
      >
        <div className="flex h-32">
          {/* Image section - increased width to match main plant cards */}
          <div className="w-32 h-full flex-shrink-0">
            <PlantCardImage 
              plant={plant} 
              onClick={handleNavigateToPlant}
              onSettingsClick={handleSettingsClick}
            />
          </div>
          
          {/* Content section - takes remaining space */}
          <div className="flex-1 min-w-0">
            <PlantCardContent plant={plant} onClick={handleNavigateToPlant} />
          </div>
        </div>
      </Card>

      <GardenCompanionModal 
        trigger={null}
        open={showAIModal}
        onOpenChange={setShowAIModal}
      />

      {showActionsMenu && (
        <PlantActionsMenu
          plant={plant}
          availableSpaces={availableSpaces}
          currentSpaceId={currentSpaceId}
          onLearnMore={handleLearnMore}
          onEdit={handleEdit}
          open={showActionsMenu}
          onOpenChange={setShowActionsMenu}
        />
      )}
    </>
  );
};

export default SpacePlantCard;
