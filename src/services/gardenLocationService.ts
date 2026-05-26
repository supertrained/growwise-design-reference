
import { supabase } from '@/integrations/supabase/client';
import { GardenLocation } from '@/types';

export interface LocationUpdateData {
  address: string;
  hardiness_zone: string;
  latitude?: number | null;
  longitude?: number | null;
}

export const gardenLocationService = {
  async fetchGardenLocation(userId: string): Promise<GardenLocation | null> {
    try {
      console.log("🔍 Fetching garden location for user:", userId);
      
      // Verify we have a valid session first
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        console.error('❌ No active session when fetching garden location');
        throw new Error('Authentication required to fetch garden location');
      }
      
      const { data, error } = await supabase
        .from('garden_locations')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (error) {
        // PGRST116 = no rows found (expected when user hasn't set location yet)
        if (error.code === 'PGRST116') {
          console.log("ℹ️ No garden location found for user (not an error)");
          return null;
        }
        
        // Any other error is a real problem
        console.error('❌ Error fetching garden location:', {
          code: error.code,
          message: error.message,
          details: error.details,
          hint: error.hint
        });
        throw error;
      }

      console.log("✅ Fetched garden location:", data);
      return data;
    } catch (error: any) {
      console.error('❌ Error in fetchGardenLocation:', {
        message: error.message,
        userId,
        timestamp: new Date().toISOString()
      });
      throw error;
    }
  },

  async upsertGardenLocation(userId: string, locationData: LocationUpdateData): Promise<GardenLocation | null> {
    try {
      console.log("💾 Upserting garden location for user:", userId, "with data:", locationData);
      
      const upsertData = {
        user_id: userId,
        address: locationData.address,
        hardiness_zone: locationData.hardiness_zone,
        latitude: locationData.latitude || null,
        longitude: locationData.longitude || null
      };

      console.log("📝 Upsert data prepared:", upsertData);

      const { data, error } = await supabase
        .from('garden_locations')
        .upsert(upsertData, {
          onConflict: 'user_id'
        })
        .select()
        .single();

      if (error) {
        console.error('❌ Error upserting garden location:', error);
        throw error;
      }

      console.log("✅ Garden location upserted successfully:", data);
      return data;
    } catch (error) {
      console.error('❌ Error in upsertGardenLocation:', error);
      throw error;
    }
  }
};
