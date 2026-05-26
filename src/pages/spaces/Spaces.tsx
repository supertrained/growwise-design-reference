import AddModal from "@/components/AddModal";
import { useEffect, useMemo, useCallback, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useUIStore } from "@/store/useUIStore";
import SpacesHeader from "@/components/spaces/SpacesHeader";
import SpacesLoadingSkeleton from "@/components/spaces/SpacesLoadingSkeleton";
import SpacesEmptyState from "@/components/spaces/SpacesEmptyState";
import SimpleSpacesGrid from "@/components/common/SimpleSpacesGrid";
import AddSpaceCard from "@/components/spaces/AddSpaceCard";
import WishlistCard from "@/components/spaces/WishlistCard";
import { PlantingSpace } from "@/types";
const Spaces = () => {
  const {
    user
  } = useAuth();
  const {
    spaces,
    plants,
    fetchSpaces,
    fetchPlants,
    getUserFavorites,
    updateSpaceOrder,
    isLoading,
    error
  } = useEnhancedGardenStore();
  const {
    spacesSearchQuery,
    setSpacesSearchQuery
  } = useUIStore();
  const hasFetchedRef = useRef(false);
  const refreshTimeoutRef = useRef<NodeJS.Timeout>();

  // Single, controlled data refresh
  const refreshData = useCallback(async () => {
    if (!user?.id || hasFetchedRef.current) return;
    console.log('🔄 Spaces: Fetching data for user:', user.id);
    hasFetchedRef.current = true;
    try {
      await Promise.all([
        fetchSpaces(user.id, true), 
        fetchPlants(user.id, true),
        getUserFavorites(user.id)
      ]);
      console.log('✅ Spaces: Data refresh completed - Spaces:', spaces.length);
    } catch (error) {
      console.error('❌ Spaces: Error during refresh:', error);
      // Reset flag on error to allow retry
      hasFetchedRef.current = false;
    }
  }, [user?.id, fetchSpaces, fetchPlants, spaces.length]);

  // Initial data load - only once
  useEffect(() => {
    if (user?.id && !hasFetchedRef.current) {
      console.log('🔄 Spaces: Component mounted, starting initial fetch');
      refreshData();
    }
  }, [user?.id, refreshData]);

  // Reset fetch flag when user changes
  useEffect(() => {
    hasFetchedRef.current = false;
  }, [user?.id]);

  // Refresh when page becomes visible (with debounce)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && user?.id) {
        console.log('🔄 Spaces: Page became visible');
        if (refreshTimeoutRef.current) {
          clearTimeout(refreshTimeoutRef.current);
        }
        refreshTimeoutRef.current = setTimeout(() => {
          hasFetchedRef.current = false;
          refreshData();
        }, 1000);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }
    };
  }, [refreshData, user?.id]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }
    };
  }, []);


  // Filter logic
  const filteredSpaces = useMemo(() => {
    if (!spacesSearchQuery) return spaces;
    const query = spacesSearchQuery.toLowerCase();
    return spaces.filter(space => 
      space.name.toLowerCase().includes(query)
    );
  }, [spaces, spacesSearchQuery]);

  // Helper functions
  const getPlantCountForSpace = useCallback((spaceId: string) => {
    return plants.filter(plant => plant.space_id === spaceId).length;
  }, [plants]);

  const getPlantsForSpace = useCallback((spaceId: string) => {
    return plants.filter(plant => plant.space_id === spaceId);
  }, [plants]);

  // Handle space reordering
  const handleSpaceReorder = useCallback((orderedSpaces: PlantingSpace[]) => {
    if (!user?.id) return;
    console.log('🔀 Reordering spaces:', orderedSpaces.map(s => s.name));
    updateSpaceOrder(user.id, orderedSpaces);
  }, [user?.id, updateSpaceOrder]);

  // Show loading skeleton when loading and no spaces yet
  const showLoadingSkeleton = isLoading && spaces.length === 0;

  console.log('🏠 Spaces page render:', {
    spacesCount: spaces.length,
    filteredSpacesCount: filteredSpaces.length,
    plantsCount: plants.length,
    showLoadingSkeleton,
    searchQuery: spacesSearchQuery,
    isLoading,
    userId: user?.id,
    hasFetched: hasFetchedRef.current,
    error: error?.message
  });
  
  return (
    <div className="space-y-6">
        {/* Wishlist Card - Always show at very top */}
        {!showLoadingSkeleton && (
          <div className="px-4 md:px-6 pt-6 md:pt-8">
            <WishlistCard />
          </div>
        )}

        {/* Content */}
        <div className="border-0 shadow-none rounded-none">
          <div className="px-4 md:px-6 space-y-6 pb-4">
            {/* Error State */}
            {error && <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <p className="text-red-700">Error loading spaces: {error.message}</p>
                <button onClick={() => {
              hasFetchedRef.current = false;
              refreshData();
            }} className="mt-2 px-3 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200">
                  Retry
                </button>
              </div>}

            {/* Loading Skeleton */}
            {showLoadingSkeleton && <SpacesLoadingSkeleton />}

            {/* Spaces Grid */}
            {!showLoadingSkeleton && filteredSpaces.length > 0 && (
              <SimpleSpacesGrid
                spaces={filteredSpaces}
                getPlantCountForSpace={getPlantCountForSpace}
                plants={plants}
                showAddCard={true}
                userId={user?.id}
                onReorder={handleSpaceReorder}
              />
            )}

            {/* Empty State */}
            {!showLoadingSkeleton && filteredSpaces.length === 0 && spaces.length === 0 && !error && <SpacesEmptyState />}
            
            {/* No Search Results */}
            {!showLoadingSkeleton && filteredSpaces.length === 0 && spaces.length > 0 && <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No spaces found</h3>
                  <p className="text-gray-600">
                    No spaces match your search for "{spacesSearchQuery}"
                  </p>
                </div>
              </div>}
          </div>
        </div>

      {/* Floating Action Button */}
      <AddModal />
    </div>
  );
};

export default Spaces;