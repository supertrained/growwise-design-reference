import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Heart, 
  Sparkles, 
  RefreshCw, 
  Plus,
  ArrowRight,
  Star
} from 'lucide-react';
import { useOptimizedPlantExplorer } from '@/hooks/useOptimizedPlantExplorer';
import { useAuth } from '@/context/AuthContext';
import { useEnhancedGardenStore } from '@/store/useEnhancedGardenStore';
import LazyImage from '@/components/common/LazyImage';
import { formatTBPlantImageUrl } from '@/utils/plantImageUtils';
import { TBPlantLight, PopularPlant } from '@/services/optimizedPlantLibraryService';
import { useFeatureFlag } from '@/hooks/useFeatureFlags';

interface OptimizedPlantExplorerProps {
  onSelectPlant?: (plant: any) => void;
  showHeader?: boolean;
  maxHeight?: string;
}

const OptimizedPlantExplorer = ({ 
  onSelectPlant, 
  showHeader = true, 
  maxHeight = "calc(100vh - 200px)" 
}: OptimizedPlantExplorerProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { userFavorites, addToWishlist, removeFromWishlist } = useEnhancedGardenStore();
  const showPopularPlants = useFeatureFlag('SHOW_POPULAR_PLANTS');
  
  const {
    featuredPlant,
    topFacts,
    isFeaturedLoading,
    isRefreshing,
    refreshFeaturedPlant,
    popularPlants,
    isPopularLoading,
    isLoading
  } = useOptimizedPlantExplorer();

  const handleWishlistToggle = async (plant: TBPlantLight | PopularPlant) => {
    if (!user?.id) {
      console.log('⚠️ User not signed in - cannot add to wishlist');
      return;
    }

    try {
      const isInWishlist = plant?.plant_id ? userFavorites?.wishlistPlants?.includes(plant.plant_id) : false;
      
      if (isInWishlist) {
        await removeFromWishlist(user.id, plant.plant_id || 0);
        console.log(`✅ ${plant.common_name} removed from wishlist`);
      } else {
        await addToWishlist(user.id, plant.plant_id || 0);
        console.log(`✅ ${plant.common_name} added to wishlist`);
      }
    } catch (error) {
      console.error('Error toggling wishlist:', error);
    }
  };

  const handlePlantClick = (plant: TBPlantLight | PopularPlant) => {
    if (onSelectPlant) {
      onSelectPlant(plant);
    } else {
      navigate(`/plants/library/${plant.plant_id}`);
    }
  };

  const getLightDescription = (lightPreferred: string | null) => {
    if (!lightPreferred) return 'Adaptable lighting';
    const light = lightPreferred.toLowerCase();
    if (light.includes('full sun')) return 'Loves bright, direct sunlight';
    if (light.includes('partial sun')) return 'Enjoys morning sun, afternoon shade';
    if (light.includes('bright indirect')) return 'Bright indirect light preferred';
    if (light.includes('medium light')) return 'Thrives in moderate light';
    if (light.includes('partial shade')) return 'Thrives in dappled sunlight';
    if (light.includes('low light')) return 'Perfect for low light areas';
    if (light.includes('full shade')) return 'Perfect for shady spots';
    return 'Adaptable to various light conditions';
  };

  const getHumidityDescription = (humidityRange: string | null) => {
    if (!humidityRange) return 'Average humidity';
    const humidity = humidityRange.toLowerCase();
    if (humidity.includes('(low)')) return 'Low humidity';
    if (humidity.includes('(moderate)')) return 'Moderate humidity';
    if (humidity.includes('(average)')) return 'Average humidity';
    if (humidity.includes('(high)')) return 'High humidity';
    if (humidity.includes('(very high)')) return 'Very high humidity';
    if (humidity.includes('(tropical)')) return 'Tropical humidity';
    return 'Average humidity';
  };

  const renderFeaturedPlant = () => {
    if (isFeaturedLoading) {
      return (
        <Card className="bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Skeleton className="h-6 w-6 rounded-full" />
              <Skeleton className="h-6 w-32" />
            </div>
            <div className="flex gap-4">
              <Skeleton className="w-24 h-24 rounded-xl" />
              <div className="flex-1 space-y-3">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }

    if (!featuredPlant) return null;

    const isInWishlist = featuredPlant?.plant_id ? userFavorites?.wishlistPlants?.includes(featuredPlant.plant_id) : false;

    return (
      <Card className="relative bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200 hover:shadow-lg transition-all duration-200 cursor-pointer shadow-md"
            onClick={() => handlePlantClick(featuredPlant)}>
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              <h3 className="text-lg font-semibold text-gray-900">Featured Plant</h3>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleWishlistToggle(featuredPlant);
                }}
                variant="ghost"
                size="sm"
                className="text-gray-600 hover:text-red-600"
              >
                <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              <Button 
                onClick={(e) => {
                  e.stopPropagation();
                  refreshFeaturedPlant();
                }}
                disabled={isRefreshing}
                variant="ghost"
                size="sm"
                className="text-gray-600 hover:text-emerald-600"
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-center">
              <div className="w-48 h-48 rounded-lg overflow-hidden bg-gray-100">
                <LazyImage
                  src={formatTBPlantImageUrl(featuredPlant.default_image) || '/placeholder.svg'}
                  alt={featuredPlant.common_name || 'Plant'}
                  className="w-full h-full object-cover"
                  fallbackSrc="/placeholder.svg"
                />
              </div>
            </div>
            
            <div className="text-center">
              <h4 className="text-lg font-semibold text-gray-900 mb-1">
                {featuredPlant.common_name}
              </h4>
              <p className="text-sm text-gray-600 italic">
                {featuredPlant.scientific_name}
              </p>
            </div>

            <div className="flex flex-wrap gap-1 justify-center">
              <Badge variant="secondary" className="bg-amber-100 text-amber-700 text-sm">
                {getHumidityDescription(featuredPlant.humidity_ideal_range)}
              </Badge>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-sm">
                {getLightDescription(featuredPlant.light_preferred)}
              </Badge>
            </div>

            {topFacts && topFacts.length > 0 && (
              <div className="space-y-3">
                <h5 className="text-sm font-medium">Quick Facts</h5>
                <div className="space-y-2">
                  {topFacts.map((fact, index) => (
                    <div key={index} className="bg-white/80 rounded-lg p-3 border border-emerald-100">
                      <div className="flex items-start gap-3">
                        <span className="text-sm font-semibold text-emerald-600 mt-0.5 flex-shrink-0">
                          {index + 1}.
                        </span>
                        <p className="text-sm leading-5 text-gray-700">{fact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Button 
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/plants/add?plantId=${featuredPlant.plant_id}`);
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add to My Garden
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderPopularPlants = () => {
    if (isPopularLoading) {
      return (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900">Popular Plants</h3>
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <div className="aspect-square">
                  <Skeleton className="w-full h-full" />
                </div>
                <CardContent className="p-3">
                  <Skeleton className="h-4 w-full mb-1" />
                  <Skeleton className="h-3 w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg md:text-xl font-semibold leading-snug">Popular Plants</h3>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigate('/plants')}
            className="text-emerald-600 hover:text-emerald-700"
          >
            View all <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {popularPlants.slice(0, 6).map((plant) => {
            const isInWishlist = plant?.plant_id ? userFavorites?.wishlistPlants?.includes(plant.plant_id) : false;
            
            return (
              <Card 
                key={plant.plant_id} 
                className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handlePlantClick(plant)}
              >
                <div className="aspect-square relative">
                  <LazyImage
                    src={formatTBPlantImageUrl(plant.default_image) || '/placeholder.svg'}
                    alt={plant.common_name || 'Plant'}
                    className="w-full h-full object-cover"
                    fallbackSrc="/placeholder.svg"
                  />
                  <div className="absolute top-2 right-2 flex gap-1">
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWishlistToggle(plant);
                      }}
                      variant="ghost"
                      size="sm"
                      className="bg-white/80 hover:bg-white text-gray-600 hover:text-red-600 h-7 w-7 p-0"
                    >
                      <Heart className={`h-3 w-3 ${isInWishlist ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                    {plant.usage_count > 0 && (
                      <div className="bg-orange-500 text-white text-sm px-2 py-1 rounded-full flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {plant.usage_count}
                      </div>
                    )}
                  </div>
                </div>
                <CardContent className="p-3">
                  <h4 className="font-medium text-gray-900 text-sm line-clamp-1">
                    {plant.common_name}
                  </h4>
                  <p className="text-sm text-gray-600 line-clamp-1 italic">
                    {plant.scientific_name}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  };


  if (isLoading) {
    return (
      <div className="h-full p-6">
        <div className="space-y-6">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">

      <div className="flex-1 p-6 space-y-8">
        {renderFeaturedPlant()}
        {showPopularPlants && (
          <>
            <Separator />
            {renderPopularPlants()}
          </>
        )}
      </div>
    </div>
  );
};

export default OptimizedPlantExplorer;