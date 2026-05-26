
import { Plant, PlantingSpace } from '@/types';
import { APIError } from '@/lib/api-client';

export interface UserFavorites {
  plants: string[];
  spaces: string[];
  wishlistPlants: number[];
  wishlistPlantsData?: any[]; // Complete plant data for wishlist
  isLoading?: boolean;
}

export interface WishlistAddResult {
  success: boolean;
  wasAlreadyInWishlist: boolean;
  plantName?: string;
}

export interface EnhancedGardenState {
  // State
  plants: Plant[];
  spaces: PlantingSpace[];
  isLoading: boolean;
  error: APIError | null;
  lastFetchTime: number | null;
  retryCount: number;
  userFavorites?: UserFavorites;
  
  // Cache control
  isFresh: (maxAge?: number) => boolean;
  
  // Actions
  fetchPlants: (userId: string, force?: boolean) => Promise<void>;
  fetchSpaces: (userId: string, force?: boolean) => Promise<void>;
  addPlant: (userId: string, plant: Omit<Plant, 'id' | 'user_id' | 'created_at'>) => Promise<Plant>;
  updatePlant: (plant: Plant) => Promise<void>;
  deletePlant: (plantId: string) => Promise<void>;
  addSpace: (userId: string, space: Omit<PlantingSpace, 'id' | 'user_id' | 'created_at'>) => Promise<PlantingSpace>;
  updateSpace: (space: PlantingSpace) => Promise<void>;
  deleteSpace: (spaceId: string) => Promise<void>;
  updateSpaceOrder: (userId: string, orderedSpaces: PlantingSpace[]) => Promise<void>;
  getUserFavorites: (userId: string) => Promise<UserFavorites>;
  fetchWishlistPlantsData: (userId: string) => Promise<void>;
  pinPlant: (userId: string, plantId: string) => Promise<void>;
  unpinPlant: (userId: string, plantId: string) => Promise<void>;
  pinSpace: (userId: string, spaceId: string) => Promise<void>;
  unpinSpace: (userId: string, spaceId: string) => Promise<void>;
  addToWishlist: (userId: string, tbPlantId: number) => Promise<WishlistAddResult>;
  removeFromWishlist: (userId: string, tbPlantId: number) => Promise<void>;
  isPlantInWishlist: (userId: string, tbPlantId: number) => Promise<boolean>;
  setError: (error: APIError | null) => void;
  clearError: () => void;
  invalidateCache: () => void;
  retryFetch: (userId: string) => Promise<void>;
  forceRefresh: () => void;
}
