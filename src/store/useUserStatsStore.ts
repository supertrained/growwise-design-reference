
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserStats {
  total_plants: number;
  wishlist_plants: number;
  sage_interactions: number;
}

interface UserStatsState {
  stats: UserStats | null;
  lastFetchTime: number | null;
  isFirstLoad: boolean;
  setStats: (stats: UserStats) => void;
  setFirstLoadComplete: () => void;
  shouldShowLoading: () => boolean;
  clearStats: () => void;
}

export const useUserStatsStore = create<UserStatsState>()(
  persist(
    (set, get) => ({
      stats: null,
      lastFetchTime: null,
      isFirstLoad: true,
      
      setStats: (stats: UserStats) => {
        set({ 
          stats, 
          lastFetchTime: Date.now(),
          isFirstLoad: false 
        });
      },
      
      setFirstLoadComplete: () => {
        set({ isFirstLoad: false });
      },
      
      shouldShowLoading: () => {
        const state = get();
        return state.isFirstLoad && !state.stats;
      },
      
      clearStats: () => {
        set({ 
          stats: null, 
          lastFetchTime: null, 
          isFirstLoad: true 
        });
      }
    }),
    {
      name: 'user-stats-storage',
      partialize: (state) => ({
        stats: state.stats,
        lastFetchTime: state.lastFetchTime,
        isFirstLoad: state.isFirstLoad
      })
    }
  )
);
