import React, { memo, useCallback } from "react";
import { Grid3X3 } from "lucide-react";
import { PlantingSpace, Plant } from "@/types";
import SimpleSpacesGrid from "@/components/common/SimpleSpacesGrid";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";

interface AllSpacesSectionProps {
  spaces: PlantingSpace[];
  getPlantCountForSpace: (spaceId: string) => number;
  plants: Plant[];
  userId?: string;
}

const AllSpacesSection = memo(({ 
  spaces, 
  getPlantCountForSpace, 
  plants,
  userId
}: AllSpacesSectionProps) => {
  const { updateSpaceOrder } = useEnhancedGardenStore();

  const handleReorder = useCallback((orderedSpaces: PlantingSpace[]) => {
    if (userId) {
      updateSpaceOrder(userId, orderedSpaces);
    }
  }, [userId, updateSpaceOrder]);

  if (spaces.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center border border-gray-100 shadow-sm">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
          <Grid3X3 className="h-6 w-6 text-emerald-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No spaces created yet
        </h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Create your first growing space to start organizing your plants!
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
          <h2 className="text-xl font-bold text-gray-900">All Spaces</h2>
          <p className="text-sm text-gray-500 font-medium">
            {spaces.length} {spaces.length === 1 ? 'space' : 'spaces'} total
          </p>
        </div>
      </div>
      
      <SimpleSpacesGrid
        spaces={spaces}
        getPlantCountForSpace={getPlantCountForSpace}
        plants={plants}
        userId={userId}
        onReorder={handleReorder}
      />
    </div>
  );
});

AllSpacesSection.displayName = 'AllSpacesSection';

export default AllSpacesSection;