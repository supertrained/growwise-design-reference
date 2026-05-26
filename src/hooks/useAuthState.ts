
import { useState, useEffect, useRef } from 'react';
import { Profile } from '@/types/auth';
import { useAuthSession } from './useAuthSession';
import { profileService } from '@/services/profileService';

export const useAuthState = () => {
  const [user, setUserInternal] = useState<Profile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isInitialLoad, setIsInitialLoad] = useState<boolean>(true);
  const lastSessionIdRef = useRef<string | null>(null);
  const cachedUserRef = useRef<Profile | null>(null);
  
  // Wrapper that syncs cache when user is updated externally
  const setUser = (userOrUpdater: Profile | null | ((prev: Profile | null) => Profile | null)) => {
    setUserInternal(prev => {
      const newUser = typeof userOrUpdater === 'function' ? userOrUpdater(prev) : userOrUpdater;
      cachedUserRef.current = newUser; // Keep cache in sync
      return newUser;
    });
  };
  
  const { 
    session, 
    isLoading, 
    setIsLoading, 
    authError, 
    setAuthError 
  } = useAuthSession();

  useEffect(() => {
    let isMounted = true;

    const handleSessionUser = async () => {
      if (!session?.user) {
        if (isMounted) {
          setUser(null);
          setIsAuthenticated(false);
          setIsLoading(false);
          setIsInitialLoad(false);
          lastSessionIdRef.current = null;
          cachedUserRef.current = null;
        }
        return;
      }

      // Validate session before proceeding
      if (!session.access_token || (session.expires_at && new Date(session.expires_at * 1000) < new Date())) {
        console.warn('⚠️ Expired session detected in useAuthState, clearing...');
        if (isMounted) {
          setUser(null);
          setIsAuthenticated(false);
          setIsLoading(false);
          setIsInitialLoad(false);
          lastSessionIdRef.current = null;
          cachedUserRef.current = null;
        }
        return;
      }

      // Check if this is the same session - avoid refetching
      const currentSessionId = session.access_token;
      if (currentSessionId === lastSessionIdRef.current && cachedUserRef.current) {
        if (isMounted) {
          setUser(cachedUserRef.current);
          setIsAuthenticated(true);
          setIsLoading(false);
          setIsInitialLoad(false);
          setAuthError(null);
        }
        return;
      }

      // Only show loading for initial load or actual session changes
      if (isInitialLoad || currentSessionId !== lastSessionIdRef.current) {
        setIsLoading(true);
      }
      
      try {
        const userProfile = await profileService.fetchUserProfile(session.user);
        if (isMounted) {
          setUser(userProfile);
          setIsAuthenticated(true);
          setAuthError(null);
          lastSessionIdRef.current = currentSessionId;
          cachedUserRef.current = userProfile;
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
        if (isMounted) {
          setAuthError(`Failed to load profile: ${(error as any)?.message || 'Unknown error'}`);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
          setIsInitialLoad(false);
        }
      }
    };

    handleSessionUser();

    return () => {
      isMounted = false;
    };
  }, [session, isInitialLoad])

  return {
    user,
    setUser,
    isLoading,
    setIsLoading,
    isAuthenticated,
    setIsAuthenticated,
    authError,
    setAuthError
  };
};
