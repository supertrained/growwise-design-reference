import React, { memo, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Grid3X3, Building } from "lucide-react";
import { usePlantNavigation } from "@/context/PlantNavigationContext";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useAuth } from "@/context/AuthContext";
import { Plant } from "@/types";
import MemoizedPlantCard from "@/components/plants/MemoizedPlantCard";

interface AllPlantsSectionProps {
  allPlantsBySpace: Record<string, Plant[]>;
  getSpaceName: (spaceId: string) => string;
  getPlantsForSpace: (spaceId: string) => Plant[];
}

const AllPlantsSection = memo(({ 
  allPlantsBySpace,
  getSpaceName,
  getPlantsForSpace
}: AllPlantsSectionProps) => {
  const navigate = useNavigate();
  const { setNavigationContext } = usePlantNavigation();
  const { pinPlant, unpinPlant } = useEnhancedGardenStore();
  const { user } = useAuth();

  const handlePlantClick = React.useCallback((plant: Plant, spacePlants: Plant[]) => {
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
    return Object.entries(allPlantsBySpace).filter(([, plants]) => plants.length > 0);
  }, [allPlantsBySpace]);

  if (spaceEntries.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center border border-gray-100 shadow-sm">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
          <Grid3X3 className="h-6 w-6 text-emerald-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No plants added yet
        </h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Add your first plant to start tracking your garden!
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
          <Grid3X3 className="h-5 w-5 text-emerald-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">All Plants</h2>
          <p className="text-sm text-gray-500 font-medium">
            Organized by space
          </p>
        </div>
      </div>
      
      <div className="space-y-8">
        {spaceEntries.map(([spaceId, spacePlants]) => {
          const spaceName = getSpaceName(spaceId);
          
          return (
            <div key={`all-${spaceId}-${spacePlants.length}`} className="space-y-4">
              <h3 
                className="text-lg font-bold text-gray-900 flex items-center gap-3 cursor-pointer hover:text-emerald-600 transition-colors group"
                onClick={(e) => handleSpaceTitleClick(spaceId, e)}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <Building className="h-4 w-4 text-emerald-600" />
                </div>
                {spaceName}
                <span className="text-sm text-gray-500 font-normal">
                  ({spacePlants.length} {spacePlants.length === 1 ? 'plant' : 'plants'})
                </span>
              </h3>
              
              <Carousel
                opts={{
                  align: "start",
                  dragFree: true,
                }}
                className="w-full"
              >
                <CarouselContent className="-ml-1 md:-ml-2 pb-4">
                  {spacePlants.map((plant) => (
                    <CarouselItem key={`all-${plant.id}-${plant.space_id}`} className="pl-1 md:pl-2 basis-1/3 sm:basis-1/4 md:basis-1/6 lg:basis-1/8 xl:basis-1/10 2xl:basis-1/12">
                      <div onClick={() => handlePlantClick(plant, spacePlants)}>
                        <MemoizedPlantCard 
                          plant={plant} 
                          onPinToggle={handlePinToggle}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {spacePlants.length > 2 && (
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

AllPlantsSection.displayName = 'AllPlantsSection';

export default AllPlantsSection;