
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, ChevronDown, ChevronUp, Loader2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { useEnhancedGardenStore } from '@/store/useEnhancedGardenStore';
import { useWishlistPlants } from '@/hooks/useWishlistPlants';
import { useNavigate } from 'react-router-dom';

import LazyImage from '@/components/common/LazyImage';
import { formatTBPlantImageUrl } from '@/utils/plantImageUtils';

const WishlistCard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { wishlistPlants, isLoading } = useWishlistPlants();
  const [expandLevel, setExpandLevel] = useState(0);
  
  const handleViewWishlist = () => {
    navigate('/wishlist');
  };

  const handleWishlistPlantClick = (plant: any) => {
    navigate(`/plants/library/${plant.plant_id}`);
  };

  const handleToggleExpanded = () => {
    if (canExpand) {
      setExpandLevel(expandLevel + 1);
    } else {
      setExpandLevel(0);
    }
  };

  // Progressive loading logic - same as before
  let plantsToShow;
  if (expandLevel === 0) {
    plantsToShow = 5;
  } else {
    const additionalPlants = 6 * expandLevel + 1;
    plantsToShow = Math.min(5 + additionalPlants, wishlistPlants.length);
  }
  
  const canExpand = plantsToShow < wishlistPlants.length;
  const shouldShowButton = wishlistPlants.length > 5;

  // Fixed card structure - always renders with consistent dimensions
  return (
    <Card className="bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/20 dark:to-pink-950/20 border-rose-200 dark:border-rose-800 hover:shadow-lg transition-all duration-200 relative mb-8 min-h-[200px]">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between text-rose-800 dark:text-rose-200">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-rose-500 fill-current" />
            <span>Plants Wishlist</span>
          </div>
          <Badge variant="secondary" className="bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300 min-w-[60px] justify-center">
            {isLoading && wishlistPlants.length === 0 ? (
              <div className="flex items-center gap-1">
                <Loader2 className="h-3 w-3 animate-spin" />
                <span>—</span>
              </div>
            ) : (
              `${wishlistPlants.length} plants`
            )}
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-2">
        {wishlistPlants.length === 0 && !isLoading ? (
          // Empty state - fixed dimensions
          <div className="text-center py-3 h-[120px] flex flex-col justify-center">
            <Heart className="h-8 w-8 mx-auto text-rose-300 dark:text-rose-700 mb-1" />
            <p className="text-muted-foreground text-sm">
              Your plant wishlist is empty
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              Heart plants while exploring to add them here
            </p>
          </div>
        ) : (
          // Plant grid - always renders with fixed structure
          <div>
            <div className="grid grid-cols-3 gap-2 transition-all duration-300 min-h-[120px]">
              {/* Show cached plants immediately */}
              {wishlistPlants.slice(0, plantsToShow).map((plant) => (
                <div 
                  key={plant.plant_id}
                  className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 group cursor-pointer"
                  onClick={() => handleWishlistPlantClick(plant)}
                >
                  <LazyImage
                    src={formatTBPlantImageUrl(plant.default_image) || '/placeholder.svg'}
                    alt={plant.common_name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                    <Eye className="h-5 w-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-1">
                    <p className="text-white text-sm font-medium truncate">
                      {plant.common_name}
                    </p>
                  </div>
                </div>
              ))}
              
              {/* Loading placeholders for first-time load */}
              {isLoading && wishlistPlants.length === 0 && Array.from({ length: 3 }).map((_, i) => (
                <div key={`placeholder-${i}`} className="aspect-square rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
              ))}
              
              {/* View All Button - only when not expanded */}
              {expandLevel === 0 && wishlistPlants.length > 0 && (
                <div 
                  className="aspect-square rounded-lg bg-gradient-to-br from-rose-100 to-rose-200 dark:from-rose-900/50 dark:to-rose-800/50 border border-rose-300 dark:border-rose-700 flex flex-col items-center justify-center cursor-pointer hover:from-rose-200 hover:to-rose-300 dark:hover:from-rose-800/70 dark:hover:to-rose-700/70 transition-all duration-200 hover:scale-105"
                  onClick={handleViewWishlist}
                >
                  <Heart className="h-5 w-5 text-rose-600 dark:text-rose-400 mb-1 fill-current" />
                  <p className="text-sm text-rose-700 dark:text-rose-300 font-semibold text-center">
                    View All
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
      
      {/* Expand button with inverted colors */}
      {shouldShowButton && (
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
          <button
            onClick={handleToggleExpanded}
            className="w-10 h-10 bg-white hover:bg-gray-50 dark:bg-white dark:hover:bg-gray-100 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 border-2 border-rose-200 dark:border-rose-300"
          >
            {canExpand ? (
              <ChevronDown className="h-5 w-5 text-rose-500 font-bold" strokeWidth={3} />
            ) : (
              <ChevronUp className="h-5 w-5 text-rose-500 font-bold" strokeWidth={3} />
            )}
          </button>
        </div>
      )}
    </Card>
  );
};

export default WishlistCard;
