
import React, { memo, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PlantCard from "@/components/dashboard/PlantCard";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Pin, Sparkles } from "lucide-react";
import { usePlantNavigation } from "@/context/PlantNavigationContext";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useAuth } from "@/context/AuthContext";
import { Plant } from "@/types";

interface PinnedPlantsSectionProps {
  pinnedPlants: Plant[];
  allPlantsBySpace: Record<string, Plant[]>;
  getSpaceName: (spaceId: string) => string;
  getPlantsForSpace: (spaceId: string) => Plant[];
}

const PinnedPlantsSection = memo(({ 
  pinnedPlants,
  allPlantsBySpace,
  getSpaceName,
  getPlantsForSpace
}: PinnedPlantsSectionProps) => {
  const navigate = useNavigate();
  const { setNavigationContext } = usePlantNavigation();
  const { pinPlant, unpinPlant } = useEnhancedGardenStore();
  const { user } = useAuth();

  // Memoize filtered pinned plants for better performance
  const memoizedPinnedPlants = useMemo(() => {
    const filtered = pinnedPlants.filter(plant => plant.is_pinned);
    console.log('📌 PinnedPlantsSection - Filtered pinned plants:', filtered.length, 'from total:', pinnedPlants.length);
    return filtered;
  }, [pinnedPlants]);

  const handlePinnedPlantClick = useCallback((plant: Plant) => {
    console.log("Navigating to plant detail from dashboard:", plant.plant_name);
    const spacePlants = getPlantsForSpace(plant.space_id);
    setNavigationContext('dashboard', spacePlants, plant.space_id);
    navigate(`/plants/${plant.id}`);
  }, [navigate, setNavigationContext, getPlantsForSpace]);

  const handlePinToggle = useCallback(async (e: React.MouseEvent, plant: Plant) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user?.id) {
      console.error("Authentication required - Please log in to pin/unpin plants");
      return;
    }
    
    try {
      console.log(`🔄 Pin toggle for plant: ${plant.plant_name} (${plant.id}), current status: ${plant.is_pinned}`);
      
      if (plant.is_pinned) {
        await unpinPlant(user.id, plant.id);
      } else {
        await pinPlant(user.id, plant.id);
      }
      
    } catch (error) {
      console.error('❌ Error toggling pin status:', error);
    }
  }, [pinPlant, unpinPlant, user?.id]);

  // Early return for empty state
  if (memoizedPinnedPlants.length === 0) {
    console.log('📌 PinnedPlantsSection - No pinned plants to display');
    return null;
  }

  console.log("📌 PinnedPlantsSection - Rendering with", memoizedPinnedPlants.length, "pinned plants");

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
          <Pin className="h-5 w-5 text-emerald-600" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight leading-snug">Pinned Plants</h2>
            <Sparkles className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-sm leading-5 text-muted-foreground">
            Your favorite plants ({memoizedPinnedPlants.length} plant{memoizedPinnedPlants.length !== 1 ? 's' : ''})
          </p>
        </div>
      </div>
      
      <Carousel
        opts={{
          align: "start",
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-1 md:-ml-2 pb-4">
          {memoizedPinnedPlants.map((plant) => (
            <CarouselItem key={`${plant.id}-${plant.is_pinned}`} className="pl-1 md:pl-2 basis-1/3 sm:basis-1/4 md:basis-1/6 lg:basis-1/8 xl:basis-1/10 2xl:basis-1/12">
              <div onClick={() => handlePinnedPlantClick(plant)}>
                <PlantCard 
                  plant={plant} 
                  hideLocation={false} 
                  onPinToggle={handlePinToggle}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {memoizedPinnedPlants.length > 2 && (
          <>
            <CarouselPrevious className="hidden md:flex hover:bg-emerald-50 border-emerald-200" />
            <CarouselNext className="hidden md:flex hover:bg-emerald-50 border-emerald-200" />
          </>
        )}
      </Carousel>
    </div>
  );
});

PinnedPlantsSection.displayName = 'PinnedPlantsSection';

export default PinnedPlantsSection;
