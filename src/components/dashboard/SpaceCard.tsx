import { Card, CardContent } from "@/components/ui/card";
import { PlantingSpace, Plant } from "@/types";
import { ArrowRight, Home, Sun, Pin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import SpaceCardActions from "@/components/spaces/SpaceCardActions";
import PlantThumbnails from "@/components/spaces/PlantThumbnails";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useAuth } from "@/context/AuthContext";
interface SpaceCardProps {
  space: PlantingSpace;
  plantCount?: number;
  plants?: Plant[];
  onPinToggle?: (e: React.MouseEvent, space: PlantingSpace) => void;
}
const SpaceCard = ({
  space,
  plantCount = 0,
  plants = [],
  onPinToggle
}: SpaceCardProps) => {
  const navigate = useNavigate();
  const dragStartTime = useRef<number>(0);
  const dragStartPosition = useRef<{
    x: number;
    y: number;
  } | null>(null);
  const {
    pinSpace,
    unpinSpace
  } = useEnhancedGardenStore();
  const {
    user
  } = useAuth();

  // Debug logging for plant count accuracy
  console.log(`SpaceCard ${space.name} (${space.id}):`, {
    providedPlantCount: plantCount,
    providedPlantsLength: plants.length,
    actualPlantCount: plants.filter(p => p.space_id === space.id).length
  });
  const handleMouseDown = (e: React.MouseEvent) => {
    dragStartTime.current = Date.now();
    dragStartPosition.current = {
      x: e.clientX,
      y: e.clientY
    };
  };
  const handleClick = (e: React.MouseEvent) => {
    const clickDuration = Date.now() - dragStartTime.current;

    // If the mouse was held down for more than 150ms, it's likely a drag operation
    if (clickDuration > 150) {
      console.log('Preventing navigation due to long press duration:', clickDuration);
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Check if mouse moved during the click (drag operation)
    if (dragStartPosition.current) {
      const distance = Math.sqrt(Math.pow(e.clientX - dragStartPosition.current.x, 2) + Math.pow(e.clientY - dragStartPosition.current.y, 2));
      if (distance > 5) {
        console.log('Preventing navigation due to mouse movement:', distance);
        e.preventDefault();
        e.stopPropagation();
        return;
      }
    }

    // Navigate to space detail
    navigate(`/spaces/${space.id}`);
  };
  const handlePinClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user?.id) {
      console.error("Error - You must be logged in to pin spaces");
      return;
    }
    try {
      if (onPinToggle) {
        onPinToggle(e, space);
      } else {
        // Fallback to direct store actions
        if (space.is_pinned) {
          await unpinSpace(user.id, space.id);
          console.log(`Space unpinned: ${space.name}`);
        } else {
          await pinSpace(user.id, space.id);
          console.log(`Space pinned: ${space.name}`);
        }
      }
    } catch (error) {
      console.error('Error toggling space pin:', error);
    }
  };
  return <Card className="group relative hover:shadow-xl active:scale-[0.98] active:shadow-md transition-all duration-200 overflow-hidden cursor-pointer bg-white shadow" onMouseDown={handleMouseDown} onClick={handleClick}>
      <CardContent className="p-4">
        {/* Subtle pin button - top-right corner */}
        {onPinToggle && <button onClick={handlePinClick} className={`
              absolute top-2 right-2 z-30 min-w-[44px] min-h-[44px] w-6 h-6 
              rounded-full flex items-center justify-center
              transition-all duration-200 hover:scale-105 hover:shadow-sm focus:outline-none 
              focus:ring-2 focus:ring-offset-1 focus:ring-emerald-400/50
              ${space.is_pinned ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 hover:text-emerald-800' : 'bg-white/80 text-gray-500 hover:bg-white hover:text-emerald-600 border border-white/50'}
            `} title={space.is_pinned ? "Unpin this space" : "Pin this space"} type="button" aria-label={space.is_pinned ? "Unpin this space" : "Pin this space"} aria-pressed={space.is_pinned} tabIndex={0}>
            <Pin className={`h-3.5 w-3.5 transition-all duration-200 ${space.is_pinned ? 'fill-current' : ''}`} />
          </button>}


        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-3 min-w-0 flex-1">
            <div className={`p-2 rounded-full flex-shrink-0 ${space.is_indoor ? 'bg-gradient-to-br from-blue-100 to-blue-200' : 'bg-gradient-to-br from-emerald-100 to-emerald-200'} group-hover:scale-110 transition-transform duration-300`}>
              {space.is_indoor ? <Home className="h-5 w-5 text-blue-600" /> : <Sun className="h-5 w-5 text-emerald-600" />}
            </div>
            <div className="font-semibold text-base text-gray-900 truncate">
              {space.name}
            </div>
          </div>
          <div className="h-6 px-2.5 rounded-full bg-emerald-50 text-sm flex items-center font-medium text-emerald-700 flex-shrink-0">
            {plantCount} plant{plantCount !== 1 && 's'}
          </div>
        </div>
        
        <div className="pt-3 flex items-center">
          <PlantThumbnails plants={plants} maxThumbnails={5} />
          <button 
            onClick={handlePinClick} 
            className={`
              ml-auto min-w-[44px] min-h-[44px] w-8 h-8 
              rounded-full flex items-center justify-center
              transition-all duration-200 hover:scale-105 hover:shadow-sm focus:outline-none 
              focus:ring-2 focus:ring-offset-1 focus:ring-emerald-400/50
              ${space.is_pinned ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 hover:text-emerald-800' : 'bg-gray-50 text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 border border-gray-200'}
            `} 
            title={space.is_pinned ? "Unpin this space" : "Pin this space"} 
            type="button" 
            aria-label={space.is_pinned ? "Unpin this space" : "Pin this space"} 
            aria-pressed={space.is_pinned} 
            tabIndex={0}
          >
            <Pin className={`h-4 w-4 transition-all duration-200 ${space.is_pinned ? 'fill-current' : ''}`} />
          </button>
        </div>
      </CardContent>
    </Card>;
};
export default SpaceCard;