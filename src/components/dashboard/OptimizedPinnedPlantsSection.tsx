
import React, { memo, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Pin, Building, Sparkles } from "lucide-react";
import { usePlantNavigation } from "@/context/PlantNavigationContext";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useAuth } from "@/context/AuthContext";
import { Plant } from "@/types";
import MemoizedPlantCard from "@/components/plants/MemoizedPlantCard";

interface OptimizedPinnedPlantsSectionProps {
  pinnedPlantsBySpace: Record<string, Plant[]>;
  allPlantsBySpace: Record<string, Plant[]>;
  getSpaceName: (spaceId: string) => string;
  toggleSpaceExpansion: (spaceId: string) => void;
  isSpaceExpanded: (spaceId: string) => boolean;
  getPlantsForSpace: (spaceId: string) => Plant[];
}

const OptimizedPinnedPlantsSection = memo(({ 
  pinnedPlantsBySpace, 
  allPlantsBySpace,
  getSpaceName,
  toggleSpaceExpansion,
  isSpaceExpanded,
  getPlantsForSpace
}: OptimizedPinnedPlantsSectionProps) => {
  const navigate = useNavigate();
  const { setNavigationContext } = usePlantNavigation();
  const { pinPlant, unpinPlant } = useEnhancedGardenStore();
  const { user } = useAuth();

  const handlePinnedPlantClick = React.useCallback((plant: Plant, spacePlants: Plant[]) => {
    console.log("Navigating to plant detail from dashboard:", plant.plant_name);
    setNavigationContext('dashboard', spacePlants, plant.space_id);
    navigate(`/plants/${plant.id}`);
  }, [navigate, setNavigationContext]);

  const handlePinToggle = React.useCallback(async (e: React.MouseEvent, plant: Plant) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user?.id) return;
    
    try {
      if (plant.is_pinned) {
        await unpinPlant(user.id, plant.id);
      } else {
        await pinPlant(user.id, plant.id);
      }
      
      // No need to reload - the enhanced store handles optimistic updates
    } catch (error) {
      console.error('Error toggling pin status:', error);
    }
  }, [pinPlant, unpinPlant, user?.id]);

  const handleSpaceTitleClick = React.useCallback((spaceId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Navigating to space detail from dashboard:", spaceId);
    navigate(`/spaces/${spaceId}`);
  }, [navigate]);

  const spaceEntries = useMemo(() => {
    return Object.entries(pinnedPlantsBySpace).filter(([, plants]) => plants.length > 0);
  }, [pinnedPlantsBySpace]);

  if (spaceEntries.length === 0) return null;

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
          <Pin className="h-5 w-5 text-emerald-600" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold text-gray-900">Pinned Plants</h2>
            <Sparkles className="h-4 w-4 text-amber-500" />
          </div>
        </div>
      </div>
      
      <div className="space-y-8">
        {spaceEntries.map(([spaceId, pinnedSpacePlants]) => {
          const spaceName = getSpaceName(spaceId);
          const isExpanded = isSpaceExpanded(spaceId);
          // Show only pinned plants when not expanded, all plants when expanded
          const displayPlants = isExpanded ? allPlantsBySpace[spaceId] || [] : pinnedSpacePlants;
          const allSpacePlants = allPlantsBySpace[spaceId] || [];
          const pinnedCount = pinnedSpacePlants.length;
          const totalCount = allSpacePlants.length;
          
          return (
            <div key={`${spaceId}-${displayPlants.length}`} className="space-y-4">
              <h3 
                className="text-lg font-bold text-gray-900 flex items-center gap-3 cursor-pointer hover:text-emerald-600 transition-colors group"
                onClick={(e) => handleSpaceTitleClick(spaceId, e)}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <Building className="h-4 w-4 text-emerald-600" />
                </div>
                {spaceName}
              </h3>
              
              <Carousel
                opts={{
                  align: "start",
                  dragFree: true,
                }}
                className="w-full"
              >
              <CarouselContent className="-ml-1 md:-ml-2 pb-4">
                  {displayPlants.map((plant) => (
                    <CarouselItem key={`${plant.id}-${plant.space_id}`} className="pl-1 md:pl-2 basis-1/3 sm:basis-1/4 md:basis-1/6 lg:basis-1/8 xl:basis-1/10 2xl:basis-1/12">
                      <div onClick={() => handlePinnedPlantClick(plant, displayPlants)}>
                        <MemoizedPlantCard 
                          plant={plant} 
                          onPinToggle={handlePinToggle}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {displayPlants.length > 2 && (
                  <>
                    <CarouselPrevious className="hidden md:flex hover:bg-emerald-50 border-emerald-200" />
                    <CarouselNext className="hidden md:flex hover:bg-emerald-50 border-emerald-200" />
                  </>
                )}
              </Carousel>
            </div>
          );
        })}
      </div>
    </div>
  );
});

OptimizedPinnedPlantsSection.displayName = 'OptimizedPinnedPlantsSection';

export default OptimizedPinnedPlantsSection;
