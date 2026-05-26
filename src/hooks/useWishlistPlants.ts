
import { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useWishlistStore } from '@/store/useWishlistStore';

export const useWishlistPlants = () => {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const {
    wishlistPlants,
    wishlistPlantIds,
    isLoading,
    error,
    fetchWishlistPlants,
    isFresh,
    setError
  } = useWishlistStore();

  console.log('🔍 [WISHLIST HOOK DEBUG] Hook state:', {
    userAuth: isAuthenticated,
    userId: user?.id,
    authLoading,
    wishlistLoading: isLoading,
    wishlistCount: wishlistPlants?.length || 0,
    wishlistIds: wishlistPlantIds,
    error
  });

  // Background refresh on mount if data is stale, but only after auth is confirmed
  useEffect(() => {
    // Wait for authentication to be resolved first
    if (authLoading) {
      console.log('🔐 [WISHLIST HOOK] Waiting for authentication to resolve...');
      return;
    }

    if (!isAuthenticated || !user?.id) {
      console.log('🔐 [WISHLIST HOOK] User not authenticated, skipping wishlist fetch');
      setError('Authentication required to view wishlist');
      return;
    }

    console.log('🔐 [WISHLIST HOOK] User authenticated, proceeding with wishlist fetch for:', user.id);
    
    // Always fetch in background if stale, but don't show loading for cached data
    if (!isFresh()) {
      console.log('🔄 [WISHLIST HOOK] Data is stale, fetching fresh wishlist data');
      fetchWishlistPlants(user.id, false);
    } else {
      console.log('✅ [WISHLIST HOOK] Wishlist data is fresh, using cache');
    }
  }, [user?.id, isAuthenticated, authLoading, fetchWishlistPlants, isFresh, setError]);

  // Additional debugging for wishlist changes
  useEffect(() => {
    console.log('🔍 [WISHLIST HOOK DEBUG] Wishlist data updated:', {
      plantCount: wishlistPlants?.length || 0,
      plantIds: wishlistPlantIds,
      plants: wishlistPlants?.map(p => ({ id: p.plant_id, name: p.common_name }))
    });
  }, [wishlistPlants, wishlistPlantIds]);

  return {
    wishlistPlants,
    wishlistPlantIds,
    isLoading: authLoading || (isLoading && wishlistPlants.length === 0), // Include auth loading
    error: authLoading ? null : error, // Don't show errors while auth is loading
    refreshWishlist: (force = false) => {
      if (!isAuthenticated || !user?.id) {
        console.error('❌ [WISHLIST HOOK] Cannot refresh wishlist: user not authenticated');
        setError('Authentication required to refresh wishlist');
        return Promise.resolve();
      }
      console.log('🔄 [WISHLIST HOOK] Manual refresh triggered for user:', user.id);
      return fetchWishlistPlants(user.id, force);
    }
  };
};
