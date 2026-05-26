
import { supabase } from '@/integrations/supabase/client';
import { SignupData, Profile } from '@/types/auth';
import { isNativeMobile } from '@/utils/platform';
// Remove the AuthResponse import as it's not needed
// import type { AuthResponse } from '@supabase/supabase-js';

export const authService = {
  login: async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
  },

  signup: async (signupData: SignupData) => {
    const { data, error } = await supabase.auth.signUp({
      email: signupData.email,
      password: signupData.password,
      options: {
        emailRedirectTo: 'https://grow-wise-companion-02.lovable.app/auth',
        data: {
          first_name: signupData.first_name,
          last_name: signupData.last_name,
        },
      },
    });

    if (error) {
      // Check for user already exists error
      if (error.message?.toLowerCase().includes('user already registered') || 
          error.message?.toLowerCase().includes('already registered')) {
        throw new Error('USER_EXISTS');
      }
      throw error;
    }

    // Supabase may return success even if user exists (security feature)
    // Check if we got a user back with identities
    if (data?.user && !data.user.identities?.length) {
      throw new Error('USER_EXISTS');
    }
  },

  logout: async () => {
    try {
      const { error } = await supabase.auth.signOut();
      
      // Only throw on unexpected errors, not session-not-found
      if (error && !error.message?.toLowerCase().includes('session')) {
        throw error;
      }
      
      // Session not found is actually success (already logged out)
      if (error) {
        console.log('Session already cleared:', error.message);
      }
    } catch (error) {
      // Log but don't throw - logout should always "succeed" from frontend perspective
      console.warn('Logout API error (continuing):', error);
    }
  },

  // Fixed function with correct return type
  loginWithGoogle: async () => {
    try {
      const redirectUrl = isNativeMobile() 
        ? 'growwise://auth-callback'
        : `${window.location.origin}/auth`;
      
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          // Add these for better mobile support:
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });
    
      if (error) {
        console.error('Google OAuth error:', error);
        throw error;
      }
      
      // For mobile OAuth, the actual authentication happens via the redirect
      // The data object contains the redirect URL, not the session
      return data;
    } catch (error) {
      console.error('Login with Google failed:', error);
      throw error;
    }
  },

  updateProfile: async (userId: string, profileData: Partial<Profile>) => {
    // Prepare data for Supabase with proper type conversion
    const updateData: any = { ...profileData };
    if (profileData.measurement_preferences) {
      updateData.measurement_preferences = profileData.measurement_preferences as unknown as any;
    }

    const { error } = await supabase
      .from('profiles')
      .update(updateData)
      .eq('id', userId);

    if (error) throw error;
  },

  checkEmailExists: async (email: string): Promise<boolean> => {
    // Use signInWithOtp with shouldCreateUser: false
    // If user doesn't exist, Supabase returns an error
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false,
      }
    });
    
    // If error, user doesn't exist (or other issue - treat as not exists)
    if (error) {
      return false;
    }
    // No error means user exists (OTP was sent)
    return true;
  }
};
