import React, { memo, useCallback } from "react";
import { Pin, Sparkles } from "lucide-react";
import { PlantingSpace, Plant } from "@/types";
import SimpleSpacesGrid from "@/components/common/SimpleSpacesGrid";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";

interface OptimizedPinnedSpacesSectionProps {
  pinnedSpaces: PlantingSpace[];
  getPlantCountForSpace: (spaceId: string) => number;
  plants: Plant[];
  userId?: string;
}

const OptimizedPinnedSpacesSection = memo(({ 
  pinnedSpaces, 
  getPlantCountForSpace, 
  plants,
  userId
}: OptimizedPinnedSpacesSectionProps) => {
  const { updateSpaceOrder } = useEnhancedGardenStore();

  const handleReorder = useCallback((orderedSpaces: PlantingSpace[]) => {
    if (userId) {
      updateSpaceOrder(userId, orderedSpaces);
    }
  }, [userId, updateSpaceOrder]);

  if (pinnedSpaces.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
            <Pin className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-bold text-gray-900">Pinned Spaces</h2>
              <Sparkles className="h-4 w-4 text-amber-500" />
            </div>
          </div>
        </div>
      </div>
      
      <SimpleSpacesGrid
        spaces={pinnedSpaces}
        getPlantCountForSpace={getPlantCountForSpace}
        plants={plants}
        userId={userId}
        onReorder={handleReorder}
      />
    </div>
  );
});

OptimizedPinnedSpacesSection.displayName = 'OptimizedPinnedSpacesSection';

export default OptimizedPinnedSpacesSection;
