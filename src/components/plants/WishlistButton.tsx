
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useEnhancedGardenStore } from '@/store/useEnhancedGardenStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import type { TBPlant } from '@/services/hybridPlantService';

interface WishlistButtonProps {
  plant: TBPlant;
  className?: string;
}

const WishlistButton = ({ plant, className = "" }: WishlistButtonProps) => {
  const { user } = useAuth();
  const { addToWishlist, removeFromWishlist } = useEnhancedGardenStore();
  const { isPlantLoading, wishlistPlantIds } = useWishlistStore();
  
  console.log('🔍 [WISHLIST BUTTON DEBUG] Component render:', {
    plantId: plant?.plant_id,
    plantName: plant?.common_name,
    wishlistIds: wishlistPlantIds,
    userAuth: !!user?.id
  });

  // Check if plant is in wishlist using wishlist store data
  const isInWishlist = Boolean(
    plant?.plant_id && 
    wishlistPlantIds?.includes(plant.plant_id)
  );
  
  const isLoading = plant?.plant_id ? isPlantLoading(plant.plant_id) : false;

  console.log('🔍 [WISHLIST BUTTON DEBUG] Button state:', {
    plantId: plant?.plant_id,
    isInWishlist,
    isLoading,
    wishlistCount: wishlistPlantIds?.length || 0
  });

  const handleWishlistToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user?.id) {
      console.log('⚠️ [WISHLIST BUTTON] User not signed in');
      return;
    }

    if (!plant?.plant_id) {
      console.error('❌ [WISHLIST BUTTON] Plant ID missing:', plant);
      return;
    }

    if (isLoading) {
      console.log('⏳ [WISHLIST BUTTON] Already loading, preventing duplicate action');
      return; // Prevent multiple clicks while loading
    }

    try {
      console.log(`🔄 [WISHLIST BUTTON] ${isInWishlist ? 'Removing from' : 'Adding to'} wishlist:`, {
        userId: user.id,
        plantId: plant.plant_id,
        plantName: plant.common_name
      });

      if (isInWishlist) {
        await removeFromWishlist(user.id, plant.plant_id);
        console.log('✅ [WISHLIST BUTTON] Successfully removed from wishlist');
      } else {
        await addToWishlist(user.id, plant.plant_id);
        console.log('✅ [WISHLIST BUTTON] Successfully added to wishlist');
      }
    } catch (error) {
      console.error('❌ [WISHLIST BUTTON] Error toggling wishlist:', error);
    }
  };

  return (
    <Button
      onClick={handleWishlistToggle}
      variant="ghost"
      size="icon"
      disabled={isLoading}
      className={`h-10 w-10 p-0 backdrop-blur-sm transition-all duration-200 rounded-full disabled:opacity-70 disabled:hover:scale-100 ${
        isInWishlist 
          ? 'bg-white/90 hover:bg-white hover:scale-110' 
          : 'bg-black/60 text-white hover:bg-black/80 hover:scale-110'
      } ${className}`}
    >
      {isLoading ? (
        <Loader2 className={`h-5 w-5 animate-spin ${isInWishlist ? 'text-red-500' : 'text-white'}`} />
      ) : (
        <Heart 
          className={`h-5 w-5 transition-colors duration-200 ${
            isInWishlist ? 'fill-red-500 text-red-500' : 'text-white'
          }`} 
        />
      )}
    </Button>
  );
};

export default WishlistButton;
