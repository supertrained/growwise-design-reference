import { createContext, useContext, ReactNode, useEffect } from 'react';
import { GardenLocation, Plant, PlantingSpace } from '@/types';
import { useAuth } from './AuthContext';
import { useGardenState } from '@/hooks/useGardenState';
import { useGardenLocationStore } from '@/store/useGardenLocationStore';
import { gardenLocationService } from '@/services/gardenLocationService';
import { spacesService } from '@/services/spacesService';
import { plantsService } from '@/services/plantsService';
import { seedDataService } from '@/services/seedDataService';
import { consolidatedPlantsService } from '@/services/plants/consolidatedPlantsService';
import { favoritesService } from '@/services/favoritesService';

interface GardenContextType {
  gardenLocation: GardenLocation | null;
  setGardenLocation: (location: GardenLocation) => void;
  spaces: PlantingSpace[];
  plants: Plant[];
  isLoading: boolean;
  fetchSpaces: () => Promise<PlantingSpace[]>;
  addSpace: (space: Omit<PlantingSpace, 'id' | 'user_id' | 'created_at'>) => Promise<PlantingSpace>;
  updateSpace: (space: PlantingSpace) => Promise<PlantingSpace>;
  deleteSpace: (spaceId: string) => Promise<void>;
  fetchPlants: (userId: string) => Promise<Plant[]>;
  fetchPlantsBySpace: (spaceId: string) => Promise<Plant[]>;
  addPlant: (plant: Omit<Plant, 'id' | 'user_id' | 'created_at'>) => Promise<Plant>;
  updatePlant: (plant: Plant) => Promise<Plant>;
  deletePlant: (plantId: string) => Promise<void>;
  pinPlant: (plantId: string) => Promise<void>;
  unpinPlant: (plantId: string) => Promise<void>;
  seedUserData: () => Promise<void>;
}

const GardenContext = createContext<GardenContextType | undefined>(undefined);

export const GardenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { 
    spaces, 
    setSpaces, 
    plants, 
    setPlants, 
    isLoading, 
    setIsLoading 
  } = useGardenState();
  
  // Use persisted garden location store
  const { 
    gardenLocation, 
    setGardenLocation, 
    setLocationLoading 
  } = useGardenLocationStore();

  // Fetch all garden data when user is available
  useEffect(() => {
    if (user?.id) {
      fetchAllData();
    }
  }, [user?.id]);

  const fetchAllData = async () => {
    if (!user?.id) return;
    
    setIsLoading(true);
    try {
      console.log("🔄 Fetching all garden data for user:", user.id);
      
      // Fetch spaces and plants in parallel, location syncs in background
      const [spacesResult, plantsResult] = await Promise.allSettled([
        spacesService.fetchSpaces(user.id),
        plantsService.fetchPlants(user.id)
      ]);

      if (spacesResult.status === 'fulfilled') {
        setSpaces(spacesResult.value);
      } else {
        console.error('Failed to fetch spaces:', spacesResult.reason);
      }

      if (plantsResult.status === 'fulfilled') {
        setPlants(plantsResult.value);
      } else {
        console.error('Failed to fetch plants:', plantsResult.reason);
      }

      // Sync garden location in background without blocking UI
      syncGardenLocationInBackground();

      console.log("✅ Garden data fetch complete");
    } catch (error) {
      console.error('❌ Error fetching garden data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const syncGardenLocationInBackground = async () => {
    if (!user?.id) return;
    
    try {
      console.log("🔄 Background sync: Fetching garden location");
      setLocationLoading(true);
      
      const location = await gardenLocationService.fetchGardenLocation(user.id);
      
      // Only update if different from cached version
      if (JSON.stringify(location) !== JSON.stringify(gardenLocation)) {
        setGardenLocation(location);
        console.log("✅ Garden location synced from database:", location);
        
        // Emit location update event for weather data refresh
        if (location) {
          window.dispatchEvent(new CustomEvent('gardenLocationUpdated', { 
            detail: location 
          }));
        }
      } else {
        console.log("ℹ️ Garden location unchanged, skipping update");
      }
    } catch (error: any) {
      console.error('❌ Background sync: Failed to fetch garden location:', {
        error: error.message,
        userId: user.id,
        timestamp: new Date().toISOString()
      });
      
      // If it's an auth error, might need to re-authenticate
      if (error.message?.includes('Authentication required')) {
        console.warn('⚠️ Auth session may have expired, location fetch blocked');
      }
    } finally {
      setLocationLoading(false);
    }
  };


  const fetchSpaces = async () => {
    if (!user) return [];
    
    setIsLoading(true);
    try {
      const formattedSpaces = await spacesService.fetchSpaces(user.id);
      setSpaces(formattedSpaces);
      return formattedSpaces;
    } catch (error) {
      console.error('Error fetching spaces:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const addSpace = async (spaceData: Omit<PlantingSpace, 'id' | 'user_id' | 'created_at'>) => {
    if (!user) throw new Error('User not authenticated');
    
    setIsLoading(true);
    try {
      const newSpace = await spacesService.addSpace(user.id, spaceData);
      setSpaces(prevSpaces => [newSpace, ...prevSpaces]);
      return newSpace;
    } catch (error) {
      console.error('Error adding space:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateSpace = async (updatedSpace: PlantingSpace) => {
    setIsLoading(true);
    try {
      await spacesService.updateSpace(updatedSpace);
      setSpaces(prevSpaces => 
        prevSpaces.map(space => 
          space.id === updatedSpace.id ? updatedSpace : space
        )
      );
      return updatedSpace;
    } catch (error) {
      console.error('Error updating space:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteSpace = async (spaceId: string) => {
    setIsLoading(true);
    try {
      await spacesService.deleteSpace(spaceId);
      setSpaces(prevSpaces => prevSpaces.filter(space => space.id !== spaceId));
      setPlants(prevPlants => prevPlants.filter(plant => plant.space_id !== spaceId));
    } catch (error) {
      console.error('Error deleting space:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPlants = async (userId: string) => {
    console.log('🔍 GardenContext - Fetching plants for user:', userId);
    
    try {
      // Use the consolidated plants service for consistent error handling
      const result = await consolidatedPlantsService.fetchPlants(userId);
      
      if (result.error) {
        console.error('❌ GardenContext - Service error fetching plants:', result.error);
        throw result.error;
      }
      
      const plants = result.data || [];
      console.log(`✅ GardenContext - Successfully fetched ${plants.length} plants`);
      setPlants(plants);
      return plants;
      
    } catch (error) {
      console.error('💥 GardenContext - Error fetching plants:', error);
      throw error;
    }
  };

  const fetchPlantsBySpace = async (spaceId: string) => {
    setIsLoading(true);
    try {
      const spacePlants = plants.filter(plant => plant.space_id === spaceId);
      return spacePlants;
    } catch (error) {
      console.error('Error fetching plants by space:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const addPlant = async (plantData: Omit<Plant, 'id' | 'user_id' | 'created_at'>) => {
    if (!user) throw new Error('User not authenticated');
    
    setIsLoading(true);
    try {
      const newPlant = await plantsService.addPlant(user.id, plantData);
      setPlants(prevPlants => [newPlant, ...prevPlants]);
      return newPlant;
    } catch (error) {
      console.error('Error adding plant:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updatePlant = async (updatedPlant: Plant) => {
    setIsLoading(true);
    try {
      await plantsService.updatePlant(updatedPlant);
      setPlants(prevPlants => 
        prevPlants.map(plant => 
          plant.id === updatedPlant.id ? updatedPlant : plant
        )
      );
      return updatedPlant;
    } catch (error) {
      console.error('Error updating plant:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deletePlant = async (plantId: string) => {
    setIsLoading(true);
    try {
      await plantsService.deletePlant(plantId);
      setPlants(prevPlants => prevPlants.filter(plant => plant.id !== plantId));
    } catch (error) {
      console.error('Error deleting plant:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const pinPlant = async (plantId: string) => {
    if (!user) throw new Error('User not authenticated');
    
    try {
      await favoritesService.pinPlant(user.id, plantId);
      setPlants(prevPlants => 
        prevPlants.map(plant => 
          plant.id === plantId ? { ...plant, is_pinned: true } : plant
        )
      );
    } catch (error) {
      console.error('Error pinning plant:', error);
      throw error;
    }
  };

  const unpinPlant = async (plantId: string) => {
    if (!user) throw new Error('User not authenticated');
    
    try {
      await favoritesService.unpinPlant(user.id, plantId);
      setPlants(prevPlants => 
        prevPlants.map(plant => 
          plant.id === plantId ? { ...plant, is_pinned: false } : plant
        )
      );
    } catch (error) {
      console.error('Error unpinning plant:', error);
      throw error;
    }
  };

  const seedUserData = async () => {
    if (!user) return;

    try {
      const { gardenLocation: newGardenLocation } = await seedDataService.seedUserData(user.id);
      
      if (newGardenLocation) {
        setGardenLocation(newGardenLocation);
      }

      // Refresh data
      await fetchSpaces();
      await fetchPlants(user.id); // Fix: Add user.id parameter
    } catch (error) {
      console.error('Error seeding user data:', error);
    }
  };

  // Removed forceRefresh function that was causing page reloads
  // State management handles updates automatically

  const contextValue: GardenContextType = {
    gardenLocation,
    setGardenLocation,
    spaces,
    plants,
    isLoading,
    fetchSpaces,
    addSpace,
    updateSpace,
    deleteSpace,
    fetchPlants,
    fetchPlantsBySpace,
    addPlant,
    updatePlant,
    deletePlant,
    pinPlant,
    unpinPlant,
    seedUserData
  };

  return (
    <GardenContext.Provider value={contextValue}>
      {children}
    </GardenContext.Provider>
  );
};

export const useGarden = () => {
  const context = useContext(GardenContext);
  if (context === undefined) {
    throw new Error('useGarden must be used within a GardenProvider');
  }
  return context;
};
