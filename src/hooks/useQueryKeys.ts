
// Query keys factory for better cache management
export const queryKeys = {
  // Plants
  plants: {
    all: ['plants'] as const,
    lists: () => [...queryKeys.plants.all, 'list'] as const,
    list: (userId: string) => [...queryKeys.plants.lists(), userId] as const,
    details: () => [...queryKeys.plants.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.plants.details(), id] as const,
  },
  
  // Spaces
  spaces: {
    all: ['spaces'] as const,
    lists: () => [...queryKeys.spaces.all, 'list'] as const,
    list: (userId: string) => [...queryKeys.spaces.lists(), userId] as const,
    details: () => [...queryKeys.spaces.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.spaces.details(), id] as const,
  },
  
  // Plant Library
  plantLibrary: {
    all: ['plantLibrary'] as const,
    search: (query: string) => [...queryKeys.plantLibrary.all, 'search', query] as const,
  },
  
  // Profile
  profile: {
    all: ['profile'] as const,
    detail: (userId: string) => [...queryKeys.profile.all, userId] as const,
  },
} as const;
