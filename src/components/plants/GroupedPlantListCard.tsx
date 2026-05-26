import React, { useCallback, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Sprout, Pin, Settings } from "lucide-react";
import { PlantGroup } from "@/types/plantGrouping";
import { Plant, PlantingSpace } from "@/types";
import { useNavigate } from "react-router-dom";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useNavigationStore } from "@/store/useNavigationStore";
import PlantActionsMenu from "@/components/spaces/PlantActionsMenu";
interface GroupedPlantListCardProps {
  plantGroup: PlantGroup;
  availableSpaces: PlantingSpace[];
  allPlants: Plant[];
  onPinToggle?: (e: React.MouseEvent, plantGroup: PlantGroup) => void;
}
const GroupedPlantListCard = ({
  plantGroup,
  availableSpaces,
  allPlants,
  onPinToggle
}: GroupedPlantListCardProps) => {
  const navigate = useNavigate();
  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const {
    pinPlant,
    unpinPlant
  } = useEnhancedGardenStore();
  const { setSourcePage } = useNavigationStore();
  
  const handleCardClick = () => {
    // Navigate to the first plant in the group for now
    if (plantGroup.plants.length > 0) {
      navigate(`/plants/${plantGroup.plants[0].id}`);
    }
  };
  const getSpaceName = (spaceId: string) => {
    const space = availableSpaces.find(s => s.id === spaceId);
    return space?.name || 'Unknown Space';
  };
  const uniqueSpaces = [...new Set(plantGroup.plants.map(p => p.space_id))];
  const hasPinnedPlants = plantGroup.plants.some(p => p.is_pinned);
  const handlePinClick = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onPinToggle) {
      onPinToggle(e, plantGroup);
    } else {
      // Default behavior: toggle pin state for all plants in the group
      const shouldPin = !hasPinnedPlants;
      for (const plant of plantGroup.plants) {
        if (shouldPin && !plant.is_pinned) {
          await pinPlant(plant.user_id, plant.id);
        } else if (!shouldPin && plant.is_pinned) {
          await unpinPlant(plant.user_id, plant.id);
        }
      }
    }
  }, [onPinToggle, plantGroup, hasPinnedPlants, pinPlant, unpinPlant]);

  const handleSettingsClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowActionsMenu(true);
  }, []);

  const handleLearnMore = useCallback(() => {
    console.log("Learn more clicked for plant group:", plantGroup.plantName);
  }, [plantGroup.plantName]);

  const handleEdit = useCallback(() => {
    console.log("Edit plant clicked for group:", plantGroup.plantName);
    setSourcePage('/plants');
    // Navigate to edit page for the first plant in the group
    if (plantGroup.plants.length > 0) {
      navigate(`/plants/edit/${plantGroup.plants[0].id}`);
    }
  }, [navigate, plantGroup, setSourcePage]);
  return <>
    <Card className="group cursor-pointer transition-all duration-200 hover:shadow-xl active:scale-[0.98] active:shadow-md overflow-hidden w-full border border-emerald-200 shadow-md" onClick={handleCardClick}>
      <div className="flex h-36">
        {/* Enhanced Image section */}
        <div className="w-36 h-full flex-shrink-0 relative overflow-hidden">
          <img src={plantGroup.imageUrl || plantGroup.plantData?.default_image?.original_url || '/placeholder.svg'} alt={plantGroup.plantName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" onError={e => {
          e.currentTarget.src = '/placeholder.svg';
        }} />
          
          {/* Quantity Badge */}
          
          
          {/* Prominent pin button - top-right corner */}
          <button onClick={handlePinClick} className={`
              absolute top-2 right-2 z-50 min-w-[22px] min-h-[22px] w-6 h-6 
              rounded-full flex items-center justify-center
              transition-all duration-200 hover:scale-105 hover:shadow-md focus:outline-none 
              focus:ring-2 focus:ring-offset-1 focus:ring-emerald-400/50
              ${hasPinnedPlants ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md' : 'bg-white/80 hover:bg-white text-muted-foreground hover:text-emerald-600 shadow-sm backdrop-blur-sm'}
            `} title={hasPinnedPlants ? "Unpin plants in this group" : "Pin plants in this group"} type="button" aria-label={hasPinnedPlants ? "Unpin plants in this group" : "Pin plants in this group"} aria-pressed={hasPinnedPlants} tabIndex={0}>
            <Pin className={`h-3.5 w-3.5 transition-all duration-200 ${hasPinnedPlants ? 'fill-current' : ''}`} />
          </button>

          {/* Settings button - bottom left corner */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute bottom-2 left-2 z-50 h-8 w-8 p-0 bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full transition-all duration-200"
            onClick={handleSettingsClick}
            title="Edit plant settings"
            aria-label="Edit plant settings"
          >
            <Settings className="h-4 w-4 text-white" />
          </Button>
        </div>
        
        {/* Enhanced Content section */}
        <div className="flex-1 min-w-0 p-5 bg-background">
          <div className="h-full flex flex-col justify-center">
            <div className="space-y-2">
              <h3 className="font-bold text-lg text-gray-900 truncate group-hover:text-emerald-700 transition-colors">
                {plantGroup.plantName}
              </h3>
              
              <p className="text-sm text-gray-500 italic">
                {plantGroup.scientificName}
              </p>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                <span className="truncate">
                  {uniqueSpaces.length === 1 ? getSpaceName(uniqueSpaces[0]) : `${uniqueSpaces.length} spaces`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
    
    {/* Settings menu */}
    {plantGroup.plants.length > 0 && (
      <PlantActionsMenu 
        plant={plantGroup.plants[0]} // Use first plant in group
        availableSpaces={availableSpaces} 
        currentSpaceId={plantGroup.plants[0].space_id} 
        onLearnMore={handleLearnMore} 
        onEdit={handleEdit} 
        open={showActionsMenu} 
        onOpenChange={setShowActionsMenu} 
      />
    )}
  </>;
};
export default GroupedPlantListCard;