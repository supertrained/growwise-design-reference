import { supabase } from "@/integrations/supabase/client";

export interface UserFavorite {
  id: string;
  user_id: string;
  plant_id?: string;
  space_id?: string;
  tb_plant_id?: number;
  pinned: boolean;
  wishlist: boolean;
  created_at: string;
  updated_at: string;
}

export interface WishlistAddResult {
  success: boolean;
  wasAlreadyInWishlist: boolean;
  plantName?: string;
}

export const favoritesService = {
  // Get all user favorites
  async getUserFavorites(userId: string): Promise<UserFavorite[]> {
    const { data, error } = await supabase
      .from('user_favorites')
      .select('*')
      .eq('user_id', userId)
      .eq('pinned', true);

    if (error) {
      console.error('Error fetching user favorites:', error);
      throw error;
    }

    return data || [];
  },

  // Get user's favorite plants
  async getUserFavoritePlants(userId: string): Promise<string[]> {
    const { data, error } = await supabase
      .from('user_favorites')
      .select('plant_id')
      .eq('user_id', userId)
      .eq('pinned', true)
      .not('plant_id', 'is', null);

    if (error) {
      console.error('Error fetching user favorite plants:', error);
      throw error;
    }

    return (data || []).map(item => item.plant_id!);
  },

  // Get user's favorite spaces
  async getUserFavoriteSpaces(userId: string): Promise<string[]> {
    const { data, error } = await supabase
      .from('user_favorites')
      .select('space_id')
      .eq('user_id', userId)
      .eq('pinned', true)
      .not('space_id', 'is', null);

    if (error) {
      console.error('Error fetching user favorite spaces:', error);
      throw error;
    }

    return (data || []).map(item => item.space_id!);
  },

  // Pin a plant
  async pinPlant(userId: string, plantId: string): Promise<void> {
    const { error } = await supabase
      .from('user_favorites')
      .upsert({
        user_id: userId,
        plant_id: plantId,
        pinned: true,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id,plant_id'
      });

    if (error) {
      console.error('Error pinning plant:', error);
      throw error;
    }
  },

  // Unpin a plant
  async unpinPlant(userId: string, plantId: string): Promise<void> {
    const { error } = await supabase
      .from('user_favorites')
      .delete()
      .eq('user_id', userId)
      .eq('plant_id', plantId);

    if (error) {
      console.error('Error unpinning plant:', error);
      throw error;
    }
  },

  // Pin a space
  async pinSpace(userId: string, spaceId: string): Promise<void> {
    const { error } = await supabase
      .from('user_favorites')
      .upsert({
        user_id: userId,
        space_id: spaceId,
        pinned: true,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id,space_id'
      });

    if (error) {
      console.error('Error pinning space:', error);
      throw error;
    }
  },

  // Unpin a space
  async unpinSpace(userId: string, spaceId: string): Promise<void> {
    const { error } = await supabase
      .from('user_favorites')
      .delete()
      .eq('user_id', userId)
      .eq('space_id', spaceId);

    if (error) {
      console.error('Error unpinning space:', error);
      throw error;
    }
  },

  // Check if plant is pinned by user
  async isPlantPinned(userId: string, plantId: string): Promise<boolean> {
    const { data, error } = await supabase
      .from('user_favorites')
      .select('pinned')
      .eq('user_id', userId)
      .eq('plant_id', plantId)
      .eq('pinned', true)
      .maybeSingle();

    if (error) {
      console.error('Error checking if plant is pinned:', error);
      return false;
    }

    return !!data;
  },

  // Check if space is pinned by user
  async isSpacePinned(userId: string, spaceId: string): Promise<boolean> {
    const { data, error } = await supabase
      .from('user_favorites')
      .select('pinned')
      .eq('user_id', userId)
      .eq('space_id', spaceId)
      .eq('pinned', true)
      .maybeSingle();

    if (error) {
      console.error('Error checking if space is pinned:', error);
      return false;
    }

    return !!data;
  },

  // Enhanced wishlist management with duplicate detection and reordering
  async addToWishlist(userId: string, tbPlantId: number): Promise<WishlistAddResult> {
    try {
      console.log('Adding to wishlist:', { userId, tbPlantId });
      
      // First check if plant is already in wishlist
      const { data: existing, error: checkError } = await supabase
        .from('user_favorites')
        .select('id, updated_at')
        .eq('user_id', userId)
        .eq('tb_plant_id', tbPlantId)
        .eq('wishlist', true)
        .maybeSingle();

      if (checkError) {
        console.error('Error checking existing wishlist entry:', checkError);
        throw new Error(`Failed to check wishlist: ${checkError.message}`);
      }

      if (existing) {
        // Plant already exists - update timestamp to "move to top"
        console.log('Plant already in wishlist, moving to top:', tbPlantId);
        
        const { error: updateError } = await supabase
          .from('user_favorites')
          .update({ updated_at: new Date().toISOString() })
          .eq('id', existing.id);

        if (updateError) {
          console.error('Error updating wishlist timestamp:', updateError);
          throw new Error(`Failed to move plant to top: ${updateError.message}`);
        }

        console.log('Successfully moved plant to top of wishlist');
        return { 
          success: true, 
          wasAlreadyInWishlist: true 
        };
      } else {
        // Plant doesn't exist - add new entry
        const { error: insertError } = await supabase
          .from('user_favorites')
          .insert({
            user_id: userId,
            tb_plant_id: tbPlantId,
            wishlist: true,
            pinned: false
          });

        if (insertError) {
          console.error('Error adding to wishlist:', insertError);
          throw new Error(`Failed to add to wishlist: ${insertError.message}`);
        }
        
        console.log('Successfully added new plant to wishlist');
        return { 
          success: true, 
          wasAlreadyInWishlist: false 
        };
      }
    } catch (error) {
      console.error('Service error adding to wishlist:', error);
      throw error;
    }
  },

  async removeFromWishlist(userId: string, tbPlantId: number): Promise<void> {
    try {
      console.log('Removing from wishlist:', { userId, tbPlantId });
      
      const { error } = await supabase
        .from('user_favorites')
        .delete()
        .eq('user_id', userId)
        .eq('tb_plant_id', tbPlantId)
        .eq('wishlist', true);

      if (error) {
        console.error('Error removing from wishlist:', error);
        throw new Error(`Failed to remove from wishlist: ${error.message}`);
      }
      
      console.log('Successfully removed from wishlist');
    } catch (error) {
      console.error('Service error removing from wishlist:', error);
      throw error;
    }
  },

  async getUserWishlistPlants(userId: string): Promise<number[]> {
    try {
      console.log('Fetching user wishlist plants for:', userId);
      
      const { data, error } = await supabase
        .from('user_favorites')
        .select('tb_plant_id')
        .eq('user_id', userId)
        .eq('wishlist', true)
        .not('tb_plant_id', 'is', null)
        .order('updated_at', { ascending: false }); // Order by most recent first

      if (error) {
        console.error('Error fetching wishlist plants:', error);
        throw new Error(`Failed to fetch wishlist plants: ${error.message}`);
      }
      
      const plantIds = data?.map(fav => fav.tb_plant_id).filter(Boolean) || [];
      console.log('User wishlist plant IDs:', plantIds);
      return plantIds;
    } catch (error) {
      console.error('Service error fetching wishlist plants:', error);
      throw error;
    }
  },

  async isPlantInWishlist(userId: string, tbPlantId: number): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('user_favorites')
        .select('id')
        .eq('user_id', userId)
        .eq('tb_plant_id', tbPlantId)
        .eq('wishlist', true)
        .maybeSingle();

      if (error) {
        console.error('Error checking if plant is in wishlist:', error);
        throw new Error(`Failed to check wishlist status: ${error.message}`);
      }
      
      return !!data;
    } catch (error) {
      console.error('Service error checking wishlist status:', error);
      throw error;
    }
  }
};
