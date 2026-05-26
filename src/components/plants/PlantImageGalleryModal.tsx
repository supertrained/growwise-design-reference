import { useState } from "react";
import { Plant } from "@/types";
import { getPlantImageUrl } from "@/utils/plantImageUtils";
import { plantLibraryDataService } from "@/services/plantLibraryDataService";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface PlantImageGalleryModalProps {
  plant: Plant;
  isOpen: boolean;
  onClose: () => void;
}

const PlantImageGalleryModal = ({ plant, isOpen, onClose }: PlantImageGalleryModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Get all available images for the plant
  const getAllImages = () => {
    const { primary, gallery } = plantLibraryDataService.getPlantImages(plant);
    const images = [];
    
    // Add primary image first
    if (primary) {
      images.push(primary);
    }
    
    // Add gallery images
    if (gallery && gallery.length > 0) {
      images.push(...gallery);
    }
    
    // If no library images, use the plant's image
    if (images.length === 0) {
      images.push(getPlantImageUrl(plant, 'large'));
    }
    
    return images;
  };

  const images = getAllImages();
  const currentImage = images[currentImageIndex];

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      goToPrevious();
    } else if (e.key === 'ArrowRight') {
      goToNext();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-4xl w-full h-[80vh] p-0 bg-black/90 border-0"
        onKeyDown={handleKeyDown}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Close button */}
          <Button
            variant="ghost"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 h-10 w-10 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60 text-white border-0 transition-all duration-200 p-0"
          >
            <X className="h-6 w-6" strokeWidth={3} />
          </Button>

          {/* Main image */}
          <div className="relative w-full h-full flex items-center justify-center p-8">
            <img
              src={currentImage}
              alt={`${plant.plant_name} - Image ${currentImageIndex + 1}`}
              className="max-w-full max-h-full object-contain rounded-lg"
              onError={(e) => {
                // Fallback to default image if current fails
                (e.target as HTMLImageElement).src = getPlantImageUrl(plant, 'large');
              }}
            />
          </div>

          {/* Navigation arrows */}
          {images.length > 1 && (
            <>
              <Button
                variant="ghost"
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 h-12 w-12 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60 text-white border-0 transition-all duration-200 p-0"
              >
                <ChevronLeft className="h-8 w-8" strokeWidth={3} />
              </Button>

              <Button
                variant="ghost"
                onClick={goToNext}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 h-12 w-12 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60 text-white border-0 transition-all duration-200 p-0"
              >
                <ChevronRight className="h-8 w-8" strokeWidth={3} />
              </Button>
            </>
          )}

          {/* Image counter */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 bg-black/40 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
              {currentImageIndex + 1} / {images.length}
            </div>
          )}

          {/* Plant name */}
          <div className="absolute bottom-4 left-4 z-20 bg-black/40 backdrop-blur-sm text-white px-3 py-2 rounded-lg">
            <h3 className="font-semibold">{plant.plant_name}</h3>
            {plant.scientific_name && (
              <p className="text-sm opacity-80 italic">{plant.scientific_name}</p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PlantImageGalleryModal;