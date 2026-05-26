import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Plus, Search, Loader2, AlertCircle } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { useWishlistPlants } from '@/hooks/useWishlistPlants';
import LazyImage from '@/components/common/LazyImage';
import { formatTBPlantImageUrl } from '@/utils/plantImageUtils';
import { useEnhancedGardenStore } from '@/store/useEnhancedGardenStore';

const Wishlist = () => {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { removeFromWishlist } = useEnhancedGardenStore();
  const { wishlistPlants, isLoading, error, refreshWishlist } = useWishlistPlants();
  const [searchTerm, setSearchTerm] = useState('');


  // Force refresh on mount to ensure fresh data, but only when authenticated
  useEffect(() => {
    if (!authLoading && isAuthenticated && user?.id) {
      
      refreshWishlist(true);
    }
  }, [authLoading, isAuthenticated, user?.id, refreshWishlist]);

  // Redirect to auth if not authenticated and auth loading is complete
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      
      navigate('/auth');
    }
  }, [authLoading, isAuthenticated, navigate]);

  const filteredPlants = wishlistPlants.filter(plant => {
    const matchesSearch = plant.common_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plant.scientific_name?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleRemoveFromWishlist = async (plant: any) => {
    if (!user?.id) return;
    
    try {
      await removeFromWishlist(user.id, Number(plant.plant_id));
      
    } catch (error) {
      console.error('Error removing from wishlist:', error);
    }
  };

  const handleAddToGarden = (plant: any) => {
    navigate('/plants/add', { 
      state: { 
        preselectedPlant: plant
      }
    });
  };

  const handleViewPlantDetails = (plant: any) => {
    navigate(`/plants/library/${plant.plant_id}`);
  };

  // Show loading while auth is resolving
  if (authLoading) {
    return (
      <AppLayout title="My Wishlist" backgroundColor="bg-rose-50">
        <div className="max-w-6xl mx-auto px-4 md:px-6 safe-bottom-content md:pb-24">
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-rose-500" />
              <p className="text-sm leading-5 text-muted-foreground">
                Authenticating...
              </p>
            </div>
          </div>
        </div>
      </AppLayout>
    );
  }

  // Don't render main content if not authenticated (will redirect)
  if (!isAuthenticated) {
    return null;
  }

  return (
    <AppLayout 
      title="My Wishlist" 
      backgroundColor="bg-rose-50"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-6 md:pt-8 safe-bottom-content md:pb-24 space-y-6 md:space-y-8">
        {/* Header with proper spacing */}
        <div className="flex items-center gap-3">
          <Heart className="h-6 w-6 text-rose-500 fill-current" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">My Wishlist</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-7 mt-2">
              Plants you've marked for future growing
            </p>
          </div>
        </div>

        {/* Enhanced Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-red-500" />
                <div>
                  <h3 className="text-sm font-medium text-red-800">Error loading wishlist</h3>
                  <p className="text-sm text-red-600 mt-1">{error}</p>
                  {error.includes('Authentication') && (
                    <p className="text-xs text-red-500 mt-1">
                      Try refreshing the page or signing out and back in.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search */}
        {wishlistPlants.length > 0 && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search wishlist plants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        )}

        {/* Loading State */}
        {isLoading && wishlistPlants.length === 0 && (
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="aspect-square bg-gray-200 dark:bg-gray-700 animate-pulse" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4" />
                  <div className="flex gap-2">
                    <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse flex-1" />
                    <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse flex-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Content */}
        {!isLoading || wishlistPlants.length > 0 ? (
          <>
            {filteredPlants.length === 0 && wishlistPlants.length === 0 ? (
              // Empty state
              <div className="text-center py-12">
                <Heart className="h-16 w-16 mx-auto text-rose-300 dark:text-rose-700 mb-4" />
                <h3 className="text-xl md:text-2xl font-semibold leading-snug mb-2">
                  Your wishlist is empty
                </h3>
                <p className="text-base leading-6 text-muted-foreground mb-6 max-w-md mx-auto">
                  Start exploring plants and heart the ones you'd like to grow in the future. 
                  They'll appear here for easy access.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button 
                    onClick={() => navigate('/plant-explorer')}
                    className="bg-rose-600 hover:bg-rose-700"
                  >
                    <Search className="mr-2 h-4 w-4" />
                    Explore Plants
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => navigate('/plants/add')}
                    className="border-rose-200 text-rose-700 hover:bg-rose-50"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Plant to Garden
                  </Button>
                </div>
              </div>
            ) : filteredPlants.length === 0 ? (
              // No search results
              <div className="text-center py-8">
                <p className="text-base leading-6 text-muted-foreground">
                  No plants found matching "{searchTerm}".
                </p>
                <Button
                  variant="ghost"
                  onClick={() => setSearchTerm('')}
                  className="mt-2"
                >
                  Clear search
                </Button>
              </div>
            ) : (
              // Plant grid
              <div className="grid grid-cols-2 gap-4">
                {filteredPlants.map((plant) => (
                  <div 
                    key={plant.plant_id}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-all duration-200 group"
                  >
                    {/* Plant Image */}
                    <div className="relative aspect-square overflow-hidden">
                      <LazyImage
                        src={formatTBPlantImageUrl(plant.default_image) || '/placeholder.svg'}
                        alt={plant.common_name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="absolute top-3 right-3">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRemoveFromWishlist(plant)}
                          className="h-10 w-10 p-0 bg-white/90 border-white/50 hover:bg-white hover:border-rose-200"
                        >
                          <Heart className="h-5 w-5 text-rose-500 fill-current" />
                        </Button>
                      </div>
                    </div>

                    {/* Plant Info */}
                    <div className="p-4 space-y-3">
                      <div>
                        <h3 
                          className="text-lg md:text-xl font-semibold leading-snug line-clamp-1 cursor-pointer hover:text-rose-600 transition-colors"
                          onClick={() => handleViewPlantDetails(plant)}
                        >
                          {plant.common_name}
                        </h3>
                        <p className="text-sm text-muted-foreground italic line-clamp-1">
                          {plant.scientific_name}
                        </p>
                      </div>

                      <div className="flex justify-center">
                        <Button
                          size="sm"
                          onClick={() => handleViewPlantDetails(plant)}
                          variant="outline"
                          className="w-full text-xs"
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : null}
      </div>
    </AppLayout>
  );
};

export default Wishlist;
