import { createContext, useContext, ReactNode, useEffect } from 'react';
import { AuthContextType, Profile } from '@/types/auth';
import { useAuthState } from '@/hooks/useAuthState';
import { authService } from '@/services/authService';
import { supabase } from '@/integrations/supabase/client';
import { locationService } from '@/services/locationService';
import { useUIStore } from '@/store/useUIStore';
import { logger } from '../utils/logger';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { 
    user, 
    setUser, 
    isLoading, 
    setIsLoading, 
    isAuthenticated,
    authError,
    setAuthError
  } = useAuthState();

  const { setAnswerMode, setTextSize } = useUIStore();

  // Load user settings whenever user changes
  useEffect(() => {
    if (user) {
      // Load settings from user profile with defaults
      setAnswerMode((user.answer_mode as 'concise' | 'complete') || 'concise');
      setTextSize((user.text_size as 'small' | 'normal' | 'large') || 'normal');
    } else {
      // Reset to defaults when user logs out
      setAnswerMode('concise');
      setTextSize('normal');
    }
  }, [user, setAnswerMode, setTextSize]);

  if (authError) {
    logger.error("AuthContext - Auth Error", { error: authError });
  }

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setAuthError(null);
    
    try {
      await authService.login(email, password);
    } catch (error) {
      logger.error('Login error', { error });
      setIsLoading(false);
      throw error;
    }
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    setAuthError(null);
    
    try {
      await authService.loginWithGoogle();
    } catch (error) {
      logger.error('Google login error', { error });
      setIsLoading(false);
      throw error;
    }
  };

  const signup = async (signupData: any) => {
    setIsLoading(true);
    setAuthError(null);
    
    try {
      // Sign up the user
      await authService.signup(signupData);
      
      // Check if a session exists (email confirmation disabled) or if we need to wait for confirmation
      const { data: sessionData } = await supabase.auth.getSession();
      
      if (!sessionData.session) {
        // Email confirmation is required - this is NOT an error, just a different flow
        setIsLoading(false);
        return { requiresEmailConfirmation: true };
      }
      
      // If signup is successful, create the profile with additional data
      if (signupData.address || signupData.timezone || signupData.hardiness_zone || signupData.measurement_preferences) {
        // Wait a bit for the user to be created
        setTimeout(async () => {
          try {
            const { data: { user: authUser } } = await supabase.auth.getUser();
            if (authUser) {
              const profileData: any = {
                timezone: signupData.timezone || 'UTC',
                measurement_preferences: signupData.measurement_preferences || {
                  weight: 'metric',
                  volume: 'metric', 
                  temperature: 'celsius',
                  distance: 'metric'
                }
              };

              // Create garden location if address is provided
              if (signupData.address) {
                let latitude = 0;
                let longitude = 0;

                // Use coordinates from the form if available
                if (signupData.coordinates) {
                  latitude = signupData.coordinates.lat;
                  longitude = signupData.coordinates.lng;
                  console.log("Using coordinates from signup form:", signupData.coordinates);
                } else {
                  // Fallback: try to get coordinates from address
                  console.log("No coordinates provided, attempting to geocode address:", signupData.address);
                  const coordinates = await locationService.getCoordinatesFromAddress(signupData.address);
                  if (coordinates) {
                    latitude = coordinates.lat;
                    longitude = coordinates.lng;
                    console.log("Geocoded coordinates:", coordinates);
                  } else {
                    console.warn("Could not get coordinates for address:", signupData.address);
                  }
                }

                const { data: locationData, error: locationError } = await supabase
                  .from('garden_locations')
                  .insert({
                    user_id: authUser.id,
                    address: signupData.address,
                    hardiness_zone: signupData.hardiness_zone,
                    latitude: latitude,
                    longitude: longitude
                  })
                  .select()
                  .single();

                if (locationError) {
                  logger.error('Error creating garden location', { error: locationError });
                } else {
                  console.log('Garden location created successfully:', locationData);
                }
              }

              // Mark onboarding as complete for email/password signups
              profileData.onboarding_completed = true;

              await authService.updateProfile(authUser.id, profileData);
            }
          } catch (error) {
            logger.error('Error updating profile after signup', { error });
          }
        }, 1000);
      }
    } catch (error) {
      logger.error('Signup error', { error });
      setIsLoading(false);
      throw error;
    }
  };

  const logout = async () => {
    setIsLoading(true);
    setAuthError(null);
    
    try {
      await authService.logout();
    } catch (error) {
      logger.error('Logout error', { error });
      
      // Check if it's a "session not found" error - treat as successful logout
      const errorMessage = error instanceof Error ? error.message : String(error);
      const isSessionNotFound = errorMessage.toLowerCase().includes('session') || 
                                errorMessage.toLowerCase().includes('not found');
      
      // If session doesn't exist, that's fine - we're logging out anyway
      if (!isSessionNotFound) {
        // Only log unexpected errors, but don't block the logout
        console.warn('Unexpected logout error (continuing anyway):', error);
      }
    } finally {
      // ALWAYS clear local state, even if Supabase call fails
      setUser(null);
      setAnswerMode('concise');
      setTextSize('normal');
      setIsLoading(false);
      
      // Don't throw - let the logout always succeed from the frontend perspective
    }
  };

  const updateProfile = async (profileData: Partial<Profile>) => {
    setIsLoading(true);
    setAuthError(null);
    
    try {
      if (!user) throw new Error('You must be logged in to update your profile');

      await authService.updateProfile(user.id, profileData);
      
      // Immediately update the local user state for instant UI changes
      setUser(prev => prev ? { ...prev, ...profileData } : null);
    } catch (error) {
      logger.error('Profile update error', { error });
      // Re-throw with more context
      if (error instanceof Error) {
        throw new Error(`Profile update failed: ${error.message}`);
      }
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      isAuthenticated, 
      login, 
      loginWithGoogle,
      signup, 
      logout,
      updateProfile,
      authError
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
