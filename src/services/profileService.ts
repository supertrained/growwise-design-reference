
import { supabase } from '@/integrations/supabase/client';
import { Profile } from '@/types/auth';
import { MeasurementPreferences } from '@/types';
import type { User } from '@supabase/supabase-js';

export const profileService = {
  async fetchUserProfile(authUser: User): Promise<Profile> {
    console.log('[ProfileService] Fetching profile for user:', {
      id: authUser.id,
      email: authUser.email,
      provider: authUser.app_metadata?.provider,
      user_metadata: authUser.user_metadata
    });

    // First, try to get the basic profile
    let { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .maybeSingle();

    console.log('[ProfileService] Profile query result:', { profile, error });

    // If profile doesn't exist, wait for the database trigger to create it
    if (!profile) {
      console.log(`[ProfileService] ${new Date().toISOString()} - Profile not found, waiting for database trigger to create it...`);
      
      // Use exponential backoff to wait for the database trigger to create the profile
      const maxAttempts = 8;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const delay = Math.pow(2, attempt) * 250; // 500ms, 1s, 2s, 4s, 8s, 16s, 32s, 64s
        
        console.log(`[ProfileService] ${new Date().toISOString()} - Waiting ${delay}ms for profile creation (attempt ${attempt}/${maxAttempts})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        
        // Try to fetch the profile again
        const { data: retryProfile, error: retryError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .maybeSingle();
        
        if (retryProfile) {
          console.log(`[ProfileService] ${new Date().toISOString()} - Profile found on attempt ${attempt}`);
          profile = retryProfile;
          break;
        }
        
        if (retryError) {
          console.error(`[ProfileService] ${new Date().toISOString()} - Error fetching profile on attempt ${attempt}:`, retryError);
        }
        
        if (attempt === maxAttempts) {
          throw new Error('Profile not found after database trigger should have created it. This may indicate an issue with the trigger or the user creation process.');
        }
      }
    }

    // Now fetch garden location separately
    let gardenLocation = null;
    try {
      const { data: locationData } = await supabase
        .from('garden_locations')
        .select('*')
        .eq('user_id', authUser.id)
        .maybeSingle();
      
      gardenLocation = locationData;
    } catch (locationError) {
      console.error('Error fetching garden location (non-critical):', locationError);
      // Continue without garden location - this is not critical
    }

    // Safely handle measurement_preferences JSON conversion
    let measurementPrefs: MeasurementPreferences = {
      weight: 'metric',
      volume: 'metric', 
      temperature: 'celsius',
      distance: 'metric'
    };

    if (profile.measurement_preferences && typeof profile.measurement_preferences === 'object') {
      const prefs = profile.measurement_preferences as any;
      if (prefs.weight && prefs.volume && prefs.temperature && prefs.distance) {
        measurementPrefs = prefs as MeasurementPreferences;
      }
    }

    const userProfile: Profile = {
      id: profile.id,
      email: profile.email,
      first_name: profile.first_name || authUser.user_metadata?.first_name || 'User',
      last_name: profile.last_name || authUser.user_metadata?.last_name || '',
      timezone: profile.timezone || 'UTC',
      avatar_url: profile.avatar_url || undefined,
      created_at: profile.created_at || new Date().toISOString(),
      onboarding_completed: profile.onboarding_completed || false,
      accessibility_mode: profile.accessibility_mode || false,
      answer_mode: profile.answer_mode || 'concise',
      text_size: profile.text_size || 'normal',
      measurement_preferences: measurementPrefs,
      garden_location: gardenLocation
    };

    return userProfile;
  }
};
