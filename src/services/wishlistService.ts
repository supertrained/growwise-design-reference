
import { supabase } from "@/integrations/supabase/client";
import { TBPlant } from "@/hooks/usePlantLibrary";

export const wishlistService = {
  // Optimized query using RPC function to properly JOIN user_favorites with tb_plants
  async getUserWishlistPlants(userId: string): Promise<TBPlant[]> {
    try {
      if (!userId) {
        throw new Error('User ID is required to fetch wishlist plants');
      }

      // First check if user is authenticated
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError) {
        throw new Error(`Authentication error: ${sessionError.message}`);
      }

      if (!session) {
        throw new Error('No active session. Please sign in to view your wishlist.');
      }

      const { data, error } = await supabase.rpc('get_user_wishlist_plants', {
        target_user_id: userId
      });

      if (error) {
        // Handle specific error types
        if (error.message.includes('permission denied') || error.message.includes('unauthorized')) {
          throw new Error('Unauthorized: Please sign in to view your wishlist');
        }
        
        throw new Error(`Failed to fetch wishlist plants: ${error.message}`);
      }
      
      // Data is already in the correct format from the RPC function
      const wishlistPlants = (data || []) as TBPlant[];
      
      return wishlistPlants;
    } catch (error) {
      throw error;
    }
  }
};
