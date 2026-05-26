
import { Plant } from "@/types";
import { getPlantImageUrl, handlePlantImageError } from "@/utils/plantImageUtils";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PlantCardImageProps {
  plant: Plant;
  onClick: () => void;
  children?: React.ReactNode;
  showSettingsIcon?: boolean;
  onSettingsClick?: (e: React.MouseEvent) => void;
}

const PlantCardImage = ({ plant, onClick, children, showSettingsIcon = true, onSettingsClick }: PlantCardImageProps) => {
  const handleImageClick = (e: React.MouseEvent) => {
    console.log('PlantCardImage: Image clicked for plant:', plant.plant_name);
    
    const target = e.target as HTMLElement;
    const isButton = target.closest('button');
    const isPopover = target.closest('[data-radix-popover-content]');
    
    if (!isButton && !isPopover) {
      console.log('PlantCardImage: Calling onClick handler');
      e.stopPropagation();
      onClick();
    }
  };

  return (
    <div 
      className="relative w-full h-full bg-gray-100 overflow-hidden cursor-pointer"
      onClick={handleImageClick}
    >
      <img 
        src={getPlantImageUrl(plant, 'small')}
        alt={plant.plant_name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-200 hover:scale-105"
        onError={(e) => handlePlantImageError(e, plant)}
      />
      <div className="absolute top-2 right-2 z-40">
        {children}
      </div>
      {showSettingsIcon && (
        <div className="absolute bottom-2 left-2 z-40">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full transition-all duration-200"
            onClick={(e) => {
              e.stopPropagation();
              onSettingsClick?.(e);
            }}
          >
            <Settings className="h-4 w-4 text-white" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default PlantCardImage;
