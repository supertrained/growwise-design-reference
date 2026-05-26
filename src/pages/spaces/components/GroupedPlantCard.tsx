
import { useState, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlantGroup } from "@/types/plantGrouping";
import { PlantingSpace } from "@/types";
import { Calendar, Droplets, ChevronDown, ChevronUp, Settings, Pin } from "lucide-react";
import { getPlantImageUrl, handlePlantImageError } from "@/utils/plantImageUtils";
import { useNavigate } from "react-router-dom";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useNavigation } from "@/context/NavigationContext";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import IndividualPlantsList from "./IndividualPlantsList";
import PlantActionsMenu from "@/components/spaces/PlantActionsMenu";
import GardenCompanionModal from "@/components/GardenCompanionModal";

interface GroupedPlantCardProps {
  plantGroup: PlantGroup;
  space: PlantingSpace;
  onAddPlant: () => void;
  availableSpaces?: PlantingSpace[];
}

const GroupedPlantCard = ({
  plantGroup,
  space,
  onAddPlant,
  availableSpaces = []
}: GroupedPlantCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const [showLearnMore, setShowLearnMore] = useState(false);
  const navigate = useNavigate();
  const { setPlantNavigationContext } = useNavigationStore();
  const { setSourcePage } = useNavigation();
  const { pinPlant, unpinPlant } = useEnhancedGardenStore();

  const calculateAverageAge = () => {
    const now = new Date();
    const totalDays = plantGroup.plants.reduce((sum, plant) => {
      const planted = new Date(plant.planting_date);
      const diffTime = Math.abs(now.getTime() - planted.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return sum + diffDays;
    }, 0);
    return Math.round(totalDays / plantGroup.plants.length);
  };

  const formatDateRange = () => {
    if (plantGroup.quantity === 1) {
      return new Date(plantGroup.earliestPlantingDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }
    const earliest = new Date(plantGroup.earliestPlantingDate);
    const latest = new Date(plantGroup.latestPlantingDate);
    if (earliest.getTime() === latest.getTime()) {
      return earliest.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }
    return `${earliest.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })} - ${latest.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })}`;
  };

  const handleNavigateToPlant = (plantId: string) => {
    console.log('GroupedPlantCard: Navigating to plant detail for:', plantId);
    
    // Set up navigation context for space-based navigation with all plants in the space
    const spacePlants = plantGroup.plants; // These are plants of the same type in this space
    setPlantNavigationContext('space', spacePlants, space.id, space.name);
    setSourcePage(`/spaces/${space.id}`);
    
    // Navigate to plant detail
    navigate(`/plants/${plantId}`);
  };

  const handleCardClick = () => {
    if (plantGroup.quantity === 1) {
      // For single plants, navigate directly to plant detail
      console.log('GroupedPlantCard: Single plant clicked, navigating to plant detail');
      handleNavigateToPlant(plantGroup.plants[0].id);
    } else {
      // For multiple plants, expand/collapse the list
      console.log('GroupedPlantCard: Multiple plants, toggling expansion');
      setIsExpanded(!isExpanded);
    }
  };

  const hasPinnedPlants = plantGroup.plants.some(p => p.is_pinned);
  
  const handlePinClick = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Toggle pin state for all plants in the group
    const shouldPin = !hasPinnedPlants;
    for (const plant of plantGroup.plants) {
      if (shouldPin && !plant.is_pinned) {
        await pinPlant(plant.user_id, plant.id);
      } else if (!shouldPin && plant.is_pinned) {
        await unpinPlant(plant.user_id, plant.id);
      }
    }
  }, [plantGroup, hasPinnedPlants, pinPlant, unpinPlant]);

  const handleSettingsClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowActionsMenu(true);
  }, []);

  const handleLearnMore = useCallback(() => {
    console.log("Learn more clicked for plant group:", plantGroup.plantName);
    setShowLearnMore(true);
  }, [plantGroup.plantName]);

  const handleEdit = useCallback(() => {
    console.log("Edit clicked for plant:", plantGroup.plants[0]?.plant_name);
    if (plantGroup.plants[0]) {
      navigate(`/plants/edit/${plantGroup.plants[0].id}`);
    }
  }, [plantGroup.plants, navigate]);

  const averageAge = calculateAverageAge();
  const representativePlant = plantGroup.plants[0];

  return (
    <>
      <div className="w-full">
      <Card className="group relative transition-all duration-150 overflow-hidden w-full border border-emerald-200 shadow-lg active:scale-[0.98] active:shadow-md">
        <div className="flex h-36 cursor-pointer" onClick={handleCardClick}>
          {/* Enhanced Image section with quantity badge */}
          <div className="w-36 h-full flex-shrink-0 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-emerald-200">
              <img 
                src={getPlantImageUrl(representativePlant, 'medium')} 
                alt={plantGroup.plantName} 
                className="absolute inset-0 w-full h-full object-cover" 
                onError={e => handlePlantImageError(e, representativePlant)}
              />
            </div>
            
            {/* Quantity badge - prominent for multiple plants */}
            {plantGroup.quantity > 1 ? (
              <div className="absolute top-3 left-3 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg bg-fuchsia-700">
                {plantGroup.quantity}×
              </div>
            ) : null}
            
            {/* Pin button - top-right corner */}
            <button 
              onClick={handlePinClick} 
              className={`
                absolute top-2 right-2 z-50 min-w-[22px] min-h-[22px] w-3 h-3 
                rounded-full flex items-center justify-center
                transition-all duration-200 hover:scale-105 hover:shadow-md focus:outline-none 
                focus:ring-2 focus:ring-offset-1 focus:ring-emerald-400/50
                ${hasPinnedPlants ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md' : 'bg-white/80 hover:bg-white text-muted-foreground hover:text-emerald-600 shadow-sm backdrop-blur-sm'}
              `} 
              title={hasPinnedPlants ? "Unpin plants in this group" : "Pin plants in this group"} 
              type="button" 
              aria-label={hasPinnedPlants ? "Unpin plants in this group" : "Pin plants in this group"} 
              aria-pressed={hasPinnedPlants} 
              tabIndex={0}
            >
              <Pin className={`h-3.5 w-3.5 transition-all duration-200 ${hasPinnedPlants ? 'fill-current' : ''}`} />
            </button>

            {/* Settings button - bottom left corner */}
            {plantGroup.quantity === 1 && (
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
            )}
            
            {/* Expansion indicator for multiple plants */}
            {plantGroup.quantity > 1 && (
              <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-emerald-600 p-1 rounded-full shadow-lg">
                {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            )}
          </div>
          
          {/* Enhanced Content section */}
          <div className="flex-1 min-w-0 p-5 bg-background">
            <div className="h-full flex flex-col justify-center space-y-2">
              {/* Plant Name */}
              <h3 className="font-bold text-lg text-gray-900">
                {plantGroup.plantName}
              </h3>
              
              {/* Scientific Name */}
              <p className="text-sm text-gray-500 italic">
                {plantGroup.scientificName}
              </p>
              
              {/* Plant Date */}
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-emerald-500" />
                <span className="text-sm text-gray-600 font-medium">
                  {formatDateRange()}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Expanded individual plants list */}
        {isExpanded && plantGroup.quantity > 1 && (
          <IndividualPlantsList 
            plants={plantGroup.plants} 
            space={space}
            onPlantClick={handleNavigateToPlant}
          />
        )}
      </Card>

      {/* Settings menu */}
      {representativePlant && (
        <PlantActionsMenu 
          plant={representativePlant}
          availableSpaces={availableSpaces} 
          currentSpaceId={representativePlant.space_id} 
          onLearnMore={handleLearnMore} 
          onEdit={handleEdit} 
          open={showActionsMenu} 
          onOpenChange={setShowActionsMenu} 
        />
      )}

      {/* Learn More Modal */}
      {showLearnMore && representativePlant && (
        <GardenCompanionModal
          open={showLearnMore}
          onOpenChange={(open) => !open && setShowLearnMore(false)}
        />
      )}
    </div>
    </>
  );
};

export default GroupedPlantCard;
