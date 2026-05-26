
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Plant } from '@/types';
import { plantsService } from '@/services/plantsService';
import { queryKeys } from './useQueryKeys';

export const useOptimisticPlants = (userId: string) => {
  const queryClient = useQueryClient();

  const addPlantMutation = useMutation({
    mutationFn: (plantData: Omit<Plant, 'id' | 'user_id' | 'created_at'>) => 
      plantsService.addPlant(userId, plantData),
    
    onMutate: async (newPlant) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: queryKeys.plants.list(userId) });
      
      // Snapshot previous value
      const previousPlants = queryClient.getQueryData<Plant[]>(queryKeys.plants.list(userId));
      
      // Optimistically update cache
      const optimisticPlant: Plant = {
        ...newPlant,
        id: `temp-${Date.now()}`,
        user_id: userId,
        created_at: new Date().toISOString(),
      };
      
      queryClient.setQueryData<Plant[]>(
        queryKeys.plants.list(userId),
        (old = []) => [optimisticPlant, ...old]
      );
      
      return { previousPlants };
    },
    
    onError: (error, variables, context) => {
      // Rollback on error
      if (context?.previousPlants) {
        queryClient.setQueryData(queryKeys.plants.list(userId), context.previousPlants);
      }
      
      console.error("Error adding plant:", error.message);
    },
    
    onSuccess: (newPlant) => {
      // Update cache with real data
      queryClient.setQueryData<Plant[]>(
        queryKeys.plants.list(userId),
        (old = []) => {
          const withoutTemp = old.filter(plant => !plant.id.startsWith('temp-'));
          return [newPlant, ...withoutTemp];
        }
      );
      
      console.log(`Plant added successfully: ${newPlant.plant_name} has been added to your garden.`);
    },
    
    onSettled: () => {
      // Always refetch after mutation
      queryClient.invalidateQueries({ queryKey: queryKeys.plants.list(userId) });
    },
  });

  const updatePlantMutation = useMutation({
    mutationFn: plantsService.updatePlant,
    
    onMutate: async (updatedPlant) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.plants.list(userId) });
      
      const previousPlants = queryClient.getQueryData<Plant[]>(queryKeys.plants.list(userId));
      
      // Optimistically update
      queryClient.setQueryData<Plant[]>(
        queryKeys.plants.list(userId),
        (old = []) => old.map(plant => 
          plant.id === updatedPlant.id ? updatedPlant : plant
        )
      );
      
      return { previousPlants };
    },
    
    onError: (error, variables, context) => {
      if (context?.previousPlants) {
        queryClient.setQueryData(queryKeys.plants.list(userId), context.previousPlants);
      }
      
      console.error("Error updating plant:", error.message);
    },
    
    onSuccess: () => {
      console.log("Plant updated: Your plant has been successfully updated.");
    },
    
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.plants.list(userId) });
    },
  });

  return {
    addPlant: addPlantMutation.mutate,
    updatePlant: updatePlantMutation.mutate,
    isAddingPlant: addPlantMutation.isPending,
    isUpdatingPlant: updatePlantMutation.isPending,
  };
};
