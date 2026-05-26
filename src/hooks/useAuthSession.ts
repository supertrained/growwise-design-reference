
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Session } from '@supabase/supabase-js';

export const useAuthSession = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    let authStateSubscription: any = null;

    const initializeAuth = async () => {
      try {
        // Set up auth state listener first
        authStateSubscription = supabase.auth.onAuthStateChange(
          async (event, session) => {
            if (!isMounted) return;

            // Only trigger state changes for meaningful events
            if (event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'TOKEN_REFRESHED') {
              setSession(session);
              
              if (event === 'SIGNED_OUT') {
                setIsLoading(false);
                setAuthError(null);
                return;
              }
            }

            // Don't set loading to false here - let the profile loading handle it
          }
        );

        // Then check for existing session
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Error getting session:', error);
          if (isMounted) {
            setAuthError(`Session error: ${error.message}`);
            setIsLoading(false);
          }
          return;
        }

        // Validate session is actually valid before accepting it
        if (session) {
          const { data: userData, error: userError } = await supabase.auth.getUser();
          
          if (userError || !userData?.user) {
            console.warn('🚫 Stale session detected, clearing...');
            await supabase.auth.signOut();
            if (isMounted) {
              setSession(null);
              setIsLoading(false);
            }
            return;
          }
        }

        if (isMounted) {
          setSession(session);
          // Only set loading to false if there's no session at all
          if (!session) {
            setIsLoading(false);
          }
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        if (isMounted) {
          setAuthError(`Auth initialization error: ${(error as any)?.message || 'Unknown error'}`);
          setIsLoading(false);
        }
      }
    };

    initializeAuth();

    return () => {
      isMounted = false;
      if (authStateSubscription?.subscription) {
        authStateSubscription.subscription.unsubscribe();
      }
    };
  }, []);

  return {
    session,
    isLoading,
    setIsLoading,
    authError,
    setAuthError
  };
};
