
import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { useUserStatsStore } from '@/store/useUserStatsStore';

export interface UserStats {
  total_plants: number;
  wishlist_plants: number;
  sage_interactions: number;
}

export const useUserStats = () => {
  const { user } = useAuth();
  const { 
    stats: cachedStats, 
    setStats, 
    shouldShowLoading, 
    setFirstLoadComplete,
    clearStats 
  } = useUserStatsStore();
  
  const [isLoading, setIsLoading] = useState(shouldShowLoading());
  const [error, setError] = useState<string | null>(null);
  const fetchInProgressRef = useRef(false);

  const fetchStats = async (showLoadingState = false) => {
    if (!user?.id || fetchInProgressRef.current) return;

    try {
      fetchInProgressRef.current = true;
      
      if (showLoadingState) {
        setIsLoading(true);
      }
      
      setError(null);

      const { data, error: fetchError } = await supabase
        .rpc('get_user_stats', { target_user_id: user.id });

      if (fetchError) {
        throw fetchError;
      }

      const newStats: UserStats = {
        total_plants: data?.[0]?.total_plants ? Number(data[0].total_plants) : 0,
        wishlist_plants: data?.[0]?.wishlist_plants ? Number(data[0].wishlist_plants) : 0,
        sage_interactions: data?.[0]?.sage_interactions ?? 0
      };

      setStats(newStats);
      setFirstLoadComplete();
      
    } catch (err) {
      console.error('Error fetching user stats:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch stats');
      
      // If we have no cached data, set defaults
      if (!cachedStats) {
        setStats({
          total_plants: 0,
          wishlist_plants: 0,
          sage_interactions: 0
        });
      }
    } finally {
      setIsLoading(false);
      fetchInProgressRef.current = false;
    }
  };

  const incrementSageInteractions = async () => {
    if (!user?.id) return;

    try {
      const { error } = await supabase
        .rpc('increment_sage_interactions', { target_user_id: user.id });

      if (error) {
        console.error('Error incrementing sage interactions:', error);
        return;
      }

      // Background refresh after incrementing
      await fetchStats(false);
    } catch (err) {
      console.error('Error incrementing sage interactions:', err);
    }
  };

  // Initial fetch on user change
  useEffect(() => {
    if (user?.id) {
      // Only show loading if we truly don't have any cached data
      const shouldLoad = shouldShowLoading();
      fetchStats(shouldLoad);
    } else {
      clearStats();
      setIsLoading(false);
    }
  }, [user?.id]);

  // Subscribe to real-time updates for background refresh
  useEffect(() => {
    if (!user?.id) return;

    const timestamp = Date.now();
    const plantsChannelName = `user_plants_stats_${user.id}_${timestamp}`;
    const favoritesChannelName = `user_favorites_stats_${user.id}_${timestamp}`;
    const statsChannelName = `user_stats_updates_${user.id}_${timestamp}`;

    const plantsChannel = supabase
      .channel(plantsChannelName)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'user_plants',
        filter: `user_id=eq.${user.id}`
      }, () => {
        // Background refresh - no loading state
        fetchStats(false);
      });

    const favoritesChannel = supabase
      .channel(favoritesChannelName)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'user_favorites',
        filter: `user_id=eq.${user.id}`
      }, () => {
        fetchStats(false);
      });

    const statsChannel = supabase
      .channel(statsChannelName)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'user_stats',
        filter: `user_id=eq.${user.id}`
      }, () => {
        fetchStats(false);
      });

    Promise.all([
      plantsChannel.subscribe(),
      favoritesChannel.subscribe(),
      statsChannel.subscribe()
    ]).catch(error => {
      console.error('Error subscribing to real-time channels:', error);
    });

    return () => {
      supabase.removeChannel(plantsChannel);
      supabase.removeChannel(favoritesChannel);
      supabase.removeChannel(statsChannel);
    };
  }, [user?.id]);

  return {
    stats: cachedStats,
    isLoading,
    error,
    refetch: () => fetchStats(true),
    incrementSageInteractions
  };
};
