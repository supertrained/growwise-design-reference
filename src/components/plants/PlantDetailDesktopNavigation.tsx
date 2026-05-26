
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PlantDetailDesktopNavigationProps {
  isMobile: boolean;
  navigationSource: string | null;
  totalCount: number;
  hasPrevious: boolean;
  hasNext: boolean;
  onPreviousPlant: () => void;
  onNextPlant: () => void;
  isNavigating?: boolean;
}

const PlantDetailDesktopNavigation = ({
  isMobile,
  navigationSource,
  totalCount,
  hasPrevious,
  hasNext,
  onPreviousPlant,
  onNextPlant,
  isNavigating = false
}: PlantDetailDesktopNavigationProps) => {
  if (isMobile || !navigationSource || totalCount <= 1) {
    return null;
  }

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className={`fixed left-20 top-1/2 transform -translate-y-1/2 z-50 h-12 w-12 bg-white shadow-xl hover:bg-gray-50 border-2 border-gray-300 hover:border-gray-400 hover:scale-110 transition-all duration-200 ${
          !hasPrevious || isNavigating ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        onClick={onPreviousPlant}
        disabled={!hasPrevious || isNavigating}
      >
        <ChevronLeft className="h-6 w-6 text-gray-700" strokeWidth={2.5} />
      </Button>
      
      <Button
        variant="outline"
        size="icon"
        className={`fixed right-20 top-1/2 transform -translate-y-1/2 z-50 h-12 w-12 bg-white shadow-xl hover:bg-gray-50 border-2 border-gray-300 hover:border-gray-400 hover:scale-110 transition-all duration-200 ${
          !hasNext || isNavigating ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        onClick={onNextPlant}
        disabled={!hasNext || isNavigating}
      >
        <ChevronRight className="h-6 w-6 text-gray-700" strokeWidth={2.5} />
      </Button>
    </>
  );
};

export default PlantDetailDesktopNavigation;
