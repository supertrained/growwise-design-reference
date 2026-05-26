
export const createCacheActions = (set: any, get: any) => ({
  isFresh: (maxAge = 300000) => { // 5 minutes default
    const { lastFetchTime } = get();
    if (!lastFetchTime) return false;
    return Date.now() - lastFetchTime < maxAge;
  },

  invalidateCache: () => {
    console.log('🗑️ Cache invalidated');
    set({ lastFetchTime: null });
  },

  retryFetch: async (userId: string) => {
    const { fetchPlants, fetchSpaces } = get();
    try {
      await Promise.all([
        fetchPlants(userId, true),
        fetchSpaces(userId, true)
      ]);
    } catch (error) {
      console.error('Retry fetch failed:', error);
    }
  },

  setError: (error: any) => {
    set({ error });
  },

  clearError: () => {
    set({ error: null });
  },

  forceRefresh: () => {
    console.log('🔄 Enhanced store - Force refresh triggered');
    set({ 
      lastFetchTime: null, 
      plants: [], 
      spaces: [], 
      error: null,
      retryCount: 0 
    });
  },
});
