
import { useState } from "react";
import { Plant, PlantingSpace } from "@/types";
import PlantActionsMenu from "@/components/spaces/PlantActionsMenu";
import GardenCompanionModal from "@/components/GardenCompanionModal";
import { H1, Muted } from "@/components/ui/typography";

interface PlantDetailHeaderProps {
  plant: Plant;
  availableSpaces: PlantingSpace[];
  currentSpaceId: string;
  isOverlay?: boolean;
}

const PlantDetailHeader = ({ plant, availableSpaces, currentSpaceId, isOverlay = false }: PlantDetailHeaderProps) => {
  const [showAIModal, setShowAIModal] = useState(false);

  const handleLearnMore = () => {
    setShowAIModal(true);
  };

  const handleEdit = () => {
    // Navigation will be handled by PlantActionsMenu
  };

  if (isOverlay) {
    return (
      <>
        <div className="fixed top-4 right-4 z-20">
          <PlantActionsMenu
            plant={plant}
            availableSpaces={availableSpaces}
            currentSpaceId={currentSpaceId}
            onLearnMore={handleLearnMore}
            onEdit={handleEdit}
          />
        </div>

        {/* AI Modal */}
        <GardenCompanionModal 
          trigger={null}
          open={showAIModal}
          onOpenChange={setShowAIModal}
        />
      </>
    );
  }

  return (
    <>
      <div className="px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <H1 className="font-semibold">{plant.plant_name}</H1>
            {plant.scientific_name && (
              <Muted className="italic text-sm">{plant.scientific_name}</Muted>
            )}
          </div>
          <div className="relative">
            <PlantActionsMenu
              plant={plant}
              availableSpaces={availableSpaces}
              currentSpaceId={currentSpaceId}
              onLearnMore={handleLearnMore}
              onEdit={handleEdit}
            />
          </div>
        </div>
      </div>

      {/* AI Modal */}
      <GardenCompanionModal 
        trigger={null}
        open={showAIModal}
        onOpenChange={setShowAIModal}
      />
    </>
  );
};

export default PlantDetailHeader;
