import { useState } from "react";
import { Plant, PlantingSpace } from "@/types";
import { getPlantImageUrl, handlePlantImageError } from "@/utils/plantImageUtils";
import { usePlantDetails } from "@/hooks/usePlantDetails";
import { plantLibraryDataService } from "@/services/plantLibraryDataService";
import { ChevronLeft, ChevronRight, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import PlantImageGalleryModal from "./PlantImageGalleryModal";
interface PlantImageSectionProps {
  plant: Plant;
  space?: PlantingSpace;
  onPreviousPlant?: () => void;
  onNextPlant?: () => void;
  hasPrevious?: boolean;
  hasNext?: boolean;
  isMobile?: boolean;
  isFullScreen?: boolean;
}
const PlantImageSection = ({
  plant,
  space,
  onPreviousPlant,
  onNextPlant,
  hasPrevious = false,
  hasNext = false,
  isMobile = false,
  isFullScreen = false
}: PlantImageSectionProps) => {
  const {
    plantDetails,
    hasRealData
  } = usePlantDetails(plant);
  // Navigation arrows always visible on mobile (no hover-dependent state)
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const shouldShowNavigation = isMobile && (hasPrevious || hasNext);

  // Get the best available image source - prioritize TB Plants base64 data
  const getImageSource = () => {
    console.log('🖼️ [PlantImageSection] Getting image source for:', plant.plant_name, {
      hasPlantData: !!plant.plant_data,
      hasDefaultImage: !!plant.plant_data?.default_image,
      hasPlantDetails: !!plantDetails,
      hasPlantDetailsImage: !!plantDetails?.image_url
    });

    // Priority 1: Use TB Plants base64 data via getPlantImageUrl
    const tbPlantsImageUrl = getPlantImageUrl(plant, 'medium');
    
    // Check if it's not the placeholder (the placeholder has a very specific pattern)
    const isPlaceholder = tbPlantsImageUrl.includes('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0i');
    
    if (!isPlaceholder) {
      console.log('🖼️ [PlantImageSection] Using TB Plants image data');
      return tbPlantsImageUrl;
    }

    // Priority 2: Use plant library image if available
    const { primary } = plantLibraryDataService.getPlantImages(plant);
    if (primary) {
      console.log('🖼️ [PlantImageSection] Using plant library image');
      return primary;
    }

    // Priority 3: If we have real plant details and an image URL, use that
    if (plantDetails?.image_url) {
      console.log('🖼️ [PlantImageSection] Using plant details image');
      return plantDetails.image_url;
    }

    // Fall back to placeholder
    console.log('🖼️ [PlantImageSection] Using placeholder image');
    return tbPlantsImageUrl;
  };

  // Get gallery images for potential future use
  const getGalleryImages = () => {
    const {
      gallery
    } = plantLibraryDataService.getPlantImages(plant);
    return gallery;
  };
  const handleImageLoad = () => {
    console.log("PlantImageSection - Image loaded successfully for:", plant.plant_name);
    setIsLoading(false);
    setHasError(false);
  };
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    console.log("PlantImageSection - Image error for:", plant.plant_name, "trying fallback");

    // If the real API image failed, try the fallback
    if (hasRealData && plantDetails?.image_url && (e.target as HTMLImageElement).src === plantDetails.image_url) {
      (e.target as HTMLImageElement).src = getPlantImageUrl(plant, 'medium');
      return;
    }
    setHasError(true);
    setIsLoading(false);
    handlePlantImageError(e, plant);
  };
  if (isFullScreen) {
    return <div className="w-full aspect-[4/3] max-h-[85vh]">
        <div className="relative w-full h-full">
          <div className="relative w-full h-full overflow-hidden bg-muted">
            {/* Loading indicator */}
            {isLoading && <div className="absolute inset-0 flex items-center justify-center bg-muted">
                <div className="w-8 h-8 border-2 border-t-primary border-primary/20 rounded-full animate-spin"></div>
              </div>}
            
            <img 
              key={`${plant.id}-${hasRealData ? 'real' : 'fallback'}`} 
              src={getImageSource()} 
              alt={plant.plant_name} 
              className={`w-full h-full object-cover transition-opacity duration-200 ${isLoading ? 'opacity-0' : 'opacity-100'}`} 
              onError={handleImageError} 
              onLoad={(e) => {
                handleImageLoad();
                // Set CSS variable for content positioning
                const img = e.target as HTMLImageElement;
                const container = img.closest('.aspect-\\[4\\/3\\]') as HTMLElement;
                if (container) {
                  document.documentElement.style.setProperty('--image-height', `${container.offsetHeight}px`);
                }
              }} 
              onLoadStart={() => {
                setIsLoading(true);
                setHasError(false);
              }} 
            />
          
          {/* Location badge overlay */}
          
          {/* Magnifying glass button - top right */}
          <div className="absolute top-4 right-4 z-10">
            <Button
              variant="ghost"
              onClick={() => setIsGalleryOpen(true)}
              className="h-10 w-10 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60 text-white border-0 transition-all duration-200 p-0"
            >
              <Search className="h-6 w-6" strokeWidth={3} />
            </Button>
          </div>
          
          
          {/* Navigation Icons for Mobile - Always visible */}
          {shouldShowNavigation && <>
              {/* Left swipe icon */}
              {hasPrevious && <Button variant="ghost" size="icon" className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/30 backdrop-blur-sm active:bg-black/50 text-white border-0 transition-all duration-150 active:scale-95" onClick={onPreviousPlant} disabled={isLoading}>
                  <ChevronLeft className="h-5 w-5" />
                </Button>}
              
              {/* Right swipe icon */}
              {hasNext && <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/30 backdrop-blur-sm active:bg-black/50 text-white border-0 transition-all duration-150 active:scale-95" onClick={onNextPlant} disabled={isLoading}>
                  <ChevronRight className="h-5 w-5" />
                </Button>}
            </>}
          </div>
        </div>

        {/* Plant Image Gallery Modal */}
        <PlantImageGalleryModal 
          plant={plant}
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
        />
      </div>;
  }

  return <div className="mb-6 w-full">
      {/* Photo frame with mounted effect */}
      <div className="bg-card p-4 rounded-xl shadow-lg border border-border relative">
        <div className="relative w-full aspect-[4/3] sm:aspect-[3/2] lg:aspect-[4/3] rounded-lg overflow-hidden bg-muted">
          {/* Loading indicator */}
          {isLoading && <div className="absolute inset-0 flex items-center justify-center bg-muted">
              <div className="w-8 h-8 border-2 border-t-primary border-primary/20 rounded-full animate-spin"></div>
            </div>}
          
          <img key={`${plant.id}-${hasRealData ? 'real' : 'fallback'}`} src={getImageSource()} alt={plant.plant_name} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${isLoading ? 'opacity-0' : 'opacity-100'}`} onError={handleImageError} onLoad={handleImageLoad} onLoadStart={() => {
          setIsLoading(true);
          setHasError(false);
        }} />
          
          {/* Location badge overlay */}
          
          {/* Magnifying glass button - top right */}
          <div className="absolute top-2 right-2 z-10">
            <Button
              variant="ghost"
              onClick={() => setIsGalleryOpen(true)}
              className="h-8 w-8 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60 text-white border-0 transition-all duration-200 p-0"
            >
              <Search className="h-4 w-4" strokeWidth={3} />
            </Button>
          </div>
          
          
          {/* Navigation Icons for Mobile - Always visible */}
          {shouldShowNavigation && <>
              {/* Left swipe icon */}
              {hasPrevious && <Button variant="ghost" size="icon" className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/30 backdrop-blur-sm active:bg-black/50 text-white border-0 transition-all duration-150 active:scale-95" onClick={onPreviousPlant} disabled={isLoading}>
                  <ChevronLeft className="h-5 w-5" />
                </Button>}
              
              {/* Right swipe icon */}
              {hasNext && <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/30 backdrop-blur-sm active:bg-black/50 text-white border-0 transition-all duration-150 active:scale-95" onClick={onNextPlant} disabled={isLoading}>
                  <ChevronRight className="h-5 w-5" />
                </Button>}
            </>}
        </div>
      </div>

      {/* Plant Image Gallery Modal */}
      <PlantImageGalleryModal 
        plant={plant}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
      />
    </div>;
};
export default PlantImageSection;