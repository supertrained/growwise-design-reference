
import { useEffect, useRef, useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { queryKeys } from './useQueryKeys';
import { useEnhancedGardenStore } from '@/store/useEnhancedGardenStore';
import type { RealtimeChannel } from '@supabase/supabase-js';

interface UseRealtimeSubscriptionProps {
  userId: string;
  enabled?: boolean;
}

export const useRealtimeSubscription = ({ userId, enabled = true }: UseRealtimeSubscriptionProps) => {
  const queryClient = useQueryClient();
  const [isConnected, setIsConnected] = useState(false);
  const channelRef = useRef<RealtimeChannel | null>(null);
  const refreshTimeoutRef = useRef<NodeJS.Timeout>();
  const isCleaningUpRef = useRef(false);

  // Use refs to avoid dependency issues
  const userIdRef = useRef(userId);
  userIdRef.current = userId;

  // Debounced refresh function to prevent multiple rapid refreshes
  const debouncedRefresh = useCallback((type: 'plants' | 'spaces' | 'both', delay = 1000) => {
    if (refreshTimeoutRef.current) {
      clearTimeout(refreshTimeoutRef.current);
    }
    
    refreshTimeoutRef.current = setTimeout(async () => {
      console.log(`🔄 Realtime: Debounced refresh for ${type}`);
      try {
        const store = useEnhancedGardenStore.getState();
        const currentUserId = userIdRef.current;
        
        if (type === 'plants' || type === 'both') {
          await store.fetchPlants(currentUserId, true);
        }
        if (type === 'spaces' || type === 'both') {
          await store.fetchSpaces(currentUserId, true);
        }
      } catch (error) {
        console.error('❌ Realtime: Error during debounced refresh:', error);
      }
    }, delay);
  }, []);

  useEffect(() => {
    if (!enabled || !userId) {
      setIsConnected(false);
      return;
    }

    // Prevent subscription during cleanup
    if (isCleaningUpRef.current) {
      console.log('🔄 Realtime: Cleanup in progress, skipping subscription');
      return;
    }

    // Clean up any existing channel SYNCHRONOUSLY before creating new one
    if (channelRef.current) {
      console.log('🔌 Cleaning up existing realtime subscription before new one');
      const oldChannel = channelRef.current;
      channelRef.current = null;
      setIsConnected(false);
      supabase.removeChannel(oldChannel);
    }

    console.log('🔄 Setting up realtime subscription for user:', userId);

    // Create unique channel name with timestamp to avoid conflicts
    const channelName = `schema-db-changes-${userId}-${Date.now()}`;

    // Create realtime channel
    const channel = supabase
      .channel(channelName)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'user_plants',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          console.log('🌱 Realtime: Plant inserted', payload);
          debouncedRefresh('plants', 500);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'user_plants',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          console.log('🌱 Realtime: Plant updated', payload);
          debouncedRefresh('plants', 500);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'DELETE',
          schema: 'public',
          table: 'user_plants',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          console.log('🌱 Realtime: Plant deleted', payload);
          debouncedRefresh('both', 500);
          queryClient.invalidateQueries({ queryKey: queryKeys.plants.list(userIdRef.current) });
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'planting_spaces',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          console.log('🏠 Realtime: Space inserted', payload);
          useEnhancedGardenStore.getState().invalidateCache();
          debouncedRefresh('spaces', 200);
          queryClient.invalidateQueries({ queryKey: queryKeys.spaces ? queryKeys.spaces.list(userIdRef.current) : ['spaces', userIdRef.current] });
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'planting_spaces',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          console.log('🏠 Realtime: Space updated', payload);
          debouncedRefresh('spaces', 500);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'DELETE',
          schema: 'public',
          table: 'planting_spaces',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          console.log('🏠 Realtime: Space deleted', payload);
          debouncedRefresh('spaces', 500);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'user_favorites',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          console.log('⭐ Realtime: User favorite inserted', payload);
          debouncedRefresh('plants', 300);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'user_favorites',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          console.log('⭐ Realtime: User favorite updated', payload);
          debouncedRefresh('plants', 300);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'DELETE',
          schema: 'public',
          table: 'user_favorites',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          console.log('⭐ Realtime: User favorite deleted', payload);
          debouncedRefresh('plants', 300);
        }
      );

    // Store channel ref BEFORE subscribing
    channelRef.current = channel;

    // Subscribe with status handling
    channel.subscribe((status, err) => {
      console.log('📡 Realtime subscription status:', status, err);
      
      if (status === 'SUBSCRIBED') {
        console.log('✅ Realtime subscription active for user:', userId);
        setIsConnected(true);
      } else if (status === 'CLOSED' || status === 'CHANNEL_ERROR') {
        setIsConnected(false);
      }
    });

    return () => {
      console.log('🔌 Cleaning up realtime subscription');
      isCleaningUpRef.current = true;
      setIsConnected(false);
      
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }
      
      if (channelRef.current) {
        const channelToRemove = channelRef.current;
        channelRef.current = null;
        supabase.removeChannel(channelToRemove);
      }
      
      // Reset cleanup flag after a tick
      setTimeout(() => {
        isCleaningUpRef.current = false;
      }, 0);
    };
  }, [userId, enabled, queryClient, debouncedRefresh]);

  return { isConnected };
};
