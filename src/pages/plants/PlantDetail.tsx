
import { useNavigate } from "react-router-dom";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useIsMobile } from "@/hooks/use-mobile";
import { usePlantDetailNavigation } from "@/hooks/usePlantDetailNavigation";
import { usePlantDetailData } from "@/hooks/usePlantDetailData";
import AppLayout from "@/components/layout/AppLayout";
import PlantDetailHeader from "@/components/plants/PlantDetailHeader";
import PlantDetailDesktopNavigation from "@/components/plants/PlantDetailDesktopNavigation";
import PlantDetailNavigationIndicator from "@/components/plants/PlantDetailNavigationIndicator";
import PlantDetailContent from "@/components/plants/PlantDetailContent";
import PlantImageSection from "@/components/plants/PlantImageSection";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import { 
  PlantDetailInitialLoading, 
  PlantDetailLoadingSpinner, 
  PlantDetailNotFound, 
  PlantDetailError 
} from "@/components/plants/PlantDetailLoadingStates";
import { useEffect, useRef } from "react";
import { H1, Muted } from "@/components/ui/typography";

const PlantDetail = () => {
  const navigate = useNavigate();
  const { 
    id, 
    plant, 
    space, 
    spaces, 
    plants, 
    isLoading, 
    hasAttemptedDirectFetch 
  } = usePlantDetailData();

  const { 
    getCurrentPlantIndex, 
    getNextPlantId, 
    getPreviousPlantId, 
    getTotalPlantsCount,
    navigationSource,
    currentSpaceId,
    currentSpaceName,
    setPlantNavigationContext,
    isSpaceNavigation
  } = useNavigationStore();
  
  const isMobile = useIsMobile();
  const { handleNextPlant, handlePreviousPlant, isNavigating } = usePlantDetailNavigation(id);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Handle navigation context setup
  useEffect(() => {
    if (plant && plants.length > 0) {
      // Only set default navigation context if no navigation source exists
      if (!navigationSource) {
        console.log('No navigation context found, setting default with all plants');
        setPlantNavigationContext('plants', plants);
      } else if (isSpaceNavigation() && currentSpaceId) {
        // Ensure space navigation context is still valid
        const spacePlants = plants.filter(p => p.space_id === currentSpaceId);
        if (spacePlants.length > 0) {
          console.log('Refreshing space navigation context with current data');
          setPlantNavigationContext('space', spacePlants, currentSpaceId, currentSpaceName);
        }
      }
    }
  }, [plant, plants, navigationSource, currentSpaceId, currentSpaceName, setPlantNavigationContext, isSpaceNavigation]);


  // Show loading until we've either found the plant or completed the direct fetch
  if (!plant) {
    // Still loading or haven't attempted fetch yet? Show skeleton
    if (isLoading || !hasAttemptedDirectFetch) {
      return <PlantDetailInitialLoading />;
    }
    // Finished all loading attempts but no plant found
    return <PlantDetailNotFound />;
  }

  // Navigation info
  const currentIndex = plant ? getCurrentPlantIndex(plant.id) : -1;
  const totalCount = getTotalPlantsCount();
  const hasNext = plant ? getNextPlantId(plant.id) !== null : false;
  const hasPrevious = plant ? getPreviousPlantId(plant.id) !== null : false;

  if (!plant) {
    return <PlantDetailError />;
  }

  return (
    <ErrorBoundary>
      <AppLayout title="Plant Details" backgroundColor="bg-sky-50" hideHeader={isMobile}>
        {isMobile ? (
          // Mobile: Fixed image with scrolling overlay content
          <div className="relative">
            {/* Fixed image section - auto height based on image */}
            <div className="fixed top-0 left-0 right-0 z-0">
              <PlantImageSection 
                plant={plant}
                space={space}
                onPreviousPlant={handlePreviousPlant}
                onNextPlant={handleNextPlant}
                hasPrevious={hasPrevious}
                hasNext={hasNext}
                isMobile={isMobile}
                isFullScreen={true}
              />
            </div>

            {/* Scrollable content that starts below the fixed image */}
            <div ref={scrollContainerRef} className="absolute -top-8 left-0 right-0 z-10 bg-white -mt-1 rounded-t-[2rem]" style={{ marginTop: 'calc(var(--image-height, 85vh) + 0.5rem)' }}>
              {/* Plant names section */}
              <div className="px-4 pt-4 pb-3">
                <H1 className="text-xl md:text-2xl font-semibold mb-1">{plant.plant_name}</H1>
                {plant.scientific_name && (
                  <Muted className="text-sm italic">{plant.scientific_name}</Muted>
                )}
              </div>

              {/* Plant content */}
              <div className="px-6 pb-32">
                <PlantDetailContent
                  plant={plant}
                  space={space}
                  onPreviousPlant={handlePreviousPlant}
                  onNextPlant={handleNextPlant}
                  hasPrevious={hasPrevious}
                  hasNext={hasNext}
                  isMobile={isMobile}
                  hideImageSection={true}
                  isLibraryView={false}
                />
              </div>
            </div>
          </div>
        ) : (
          // Desktop: Original layout
          <div className="space-y-6 px-4 pb-40 md:pb-32">
            <div className="max-w-6xl mx-auto relative">
              <PlantDetailDesktopNavigation
                isMobile={isMobile}
                navigationSource={navigationSource}
                totalCount={totalCount}
                hasPrevious={hasPrevious}
                hasNext={hasNext}
                onPreviousPlant={handlePreviousPlant}
                onNextPlant={handleNextPlant}
                isNavigating={isNavigating}
              />

              <PlantDetailNavigationIndicator
                navigationSource={navigationSource}
                totalCount={totalCount}
                currentIndex={currentIndex}
                spaceName={isSpaceNavigation() ? currentSpaceName : null}
              />

              <PlantDetailHeader 
                plant={plant} 
                availableSpaces={spaces}
                currentSpaceId={plant.space_id}
              />

              <PlantDetailContent
                plant={plant}
                space={space}
                onPreviousPlant={handlePreviousPlant}
                onNextPlant={handleNextPlant}
                hasPrevious={hasPrevious}
                hasNext={hasNext}
                isMobile={isMobile}
                isLibraryView={false}
              />
            </div>
          </div>
        )}
      </AppLayout>
    </ErrorBoundary>
  );
};

export default PlantDetail;
