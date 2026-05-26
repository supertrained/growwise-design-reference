
import { useState } from "react";
import { Plant } from "@/types";
import { getPlantImageUrl, handlePlantImageError } from "@/utils/plantImageUtils";
import { Skeleton } from "@/components/ui/skeleton";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PlantImageWithSkeletonProps {
  plant: Plant;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
  showSettingsIcon?: boolean;
  onSettingsClick?: (e: React.MouseEvent) => void;
}

const PlantImageWithSkeleton = ({ 
  plant, 
  className = "absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 rounded-t-lg",
  onClick,
  children,
  showSettingsIcon = true,
  onSettingsClick
}: PlantImageWithSkeletonProps) => {
  const [isLoading, setIsLoading] = useState(true);

  const handleImageLoad = () => {
    console.log("✅ PlantImageWithSkeleton - Image loaded successfully for", plant.plant_name);
    setIsLoading(false);
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    console.log("❌ PlantImageWithSkeleton - Image error for", plant.plant_name);
    setIsLoading(false);
    handlePlantImageError(e, plant);
  };

  // Get clean image URL
  const imageUrl = getPlantImageUrl(plant, 'medium');

  return (
    <div className="relative w-full h-full">
      {/* Loading skeleton - only show when actually loading */}
      {isLoading && (
        <Skeleton className="absolute inset-0 w-full h-full rounded-t-lg" />
      )}
      
      {/* Subtle overlay for better settings icon visibility - radial fade from bottom-left */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.12)_0%,transparent_45%)] pointer-events-none z-10 rounded-t-lg" />
      
      {/* Actual image - simplified like PlantCardImage */}
      <img 
        src={imageUrl}
        alt={plant.plant_name}
        className={className}
        onError={handleImageError}
        onLoad={handleImageLoad}
        onClick={onClick}
        loading="lazy"
      />
      
      {/* Children (like action buttons) */}
      {children}
      
      {/* Settings icon - bottom left corner - always visible */}
      {showSettingsIcon && (
        <Button
          variant="ghost"
          size="sm"
          className="absolute bottom-2 left-2 z-50 h-8 w-8 p-0 bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full transition-all duration-200"
          onClick={(e) => {
            e.stopPropagation();
            onSettingsClick?.(e);
          }}
        >
          <Settings className="h-4 w-4 text-white" />
        </Button>
      )}
    </div>
  );
};

export default PlantImageWithSkeleton;
