import { useEffect, useState, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import { useOptimizedGardenStore } from "@/store/optimizedGardenStore";
import { useAuthState } from "@/hooks/useAuthState";
import { Plant } from "@/types";
import { supabase } from "@/integrations/supabase/client";

export const usePlantDetailData = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuthState();
  const { plants, spaces, isLoading, fetchData } = useOptimizedGardenStore();
  const [plant, setPlant] = useState<Plant | null>(null);
  const [hasAttemptedDirectFetch, setHasAttemptedDirectFetch] = useState(false);
  const fetchInProgressRef = useRef(false);

  // Only fetch store data if empty AND not already loading
  useEffect(() => {
    const store = useOptimizedGardenStore.getState();
    if (user?.id && plants.length === 0 && !isLoading && !store.isFresh()) {
      console.log('Fetching garden data for plant detail...');
      fetchData(user.id);
    }
  }, [user?.id, plants.length, isLoading, fetchData]);

  // Direct database fetch for individual plant
  const fetchIndividualPlant = useCallback(async (plantId: string) => {
    if (!user?.id || fetchInProgressRef.current) return null;
    
    fetchInProgressRef.current = true;
    console.log('Fetching individual plant from database:', plantId);
    
    try {
      const { data: userPlant, error: upError } = await supabase
        .from('user_plants')
        .select('id, user_id, space_id, plant_id, is_pinned, notes, created_at, maturity_stage, planting_date')
        .eq('id', plantId)
        .eq('user_id', user.id)
        .maybeSingle();

      if (upError) {
        console.error('Error fetching user plant:', upError);
        return null;
      }

      if (!userPlant) {
        console.log('Plant not found in database');
        return null;
      }

      const { data: species, error: speciesError } = await supabase
        .from('tb_plants')
        .select('plant_id, common_name, scientific_name, default_image, other_names, when_to_water, light_preferred, fertilizer_suitable_types_vegetative_growth, mature_height_cm, mature_width_cm, hardiness_zone_min, hardiness_zone_max, toxicity_pets, toxicity_humans, container_suitable')
        .eq('plant_id', userPlant.plant_id)
        .maybeSingle();

      if (speciesError) {
        console.error('Error fetching species from tb_plants:', speciesError);
      }

      const formattedPlant = {
        id: userPlant.id,
        user_id: userPlant.user_id,
        space_id: userPlant.space_id,
        plant_name: species?.common_name || 'Unknown Plant',
        scientific_name: species?.scientific_name || '',
        api_plant_id: species ? String(species.plant_id) : undefined,
        planting_date: userPlant.planting_date || userPlant.created_at,
        maturity_stage: (userPlant.maturity_stage as 'seed' | 'seedling' | 'young' | 'mature') || 'seed',
        planting_stage: (userPlant.maturity_stage as 'seed' | 'seedling' | 'young' | 'mature') || 'seed',
        is_pinned: !!userPlant.is_pinned,
        notes: userPlant.notes || undefined,
        created_at: userPlant.created_at,
        plant_data: species ? {
          id: species.plant_id,
          common_name: species.common_name,
          scientific_name: species.scientific_name,
          other_names: species.other_names,
          default_image: species.default_image,
          watering: species.when_to_water,
          sunlight: species.light_preferred ? [species.light_preferred] : [],
          care: {
            watering: species.when_to_water,
            light: species.light_preferred,
            fertilizing: species.fertilizer_suitable_types_vegetative_growth
          },
          dimensions: {
            max_height: species.mature_height_cm,
            max_width: species.mature_width_cm
          },
          hardiness: {
            min: species.hardiness_zone_min,
            max: species.hardiness_zone_max
          },
          toxicity: {
            pets: species.toxicity_pets,
            humans: species.toxicity_humans
          },
          indoor: species.container_suitable === 'Yes'
        } : undefined,
      } as Plant;

      console.log('Successfully fetched individual plant:', formattedPlant.plant_name);
      setPlant(formattedPlant);
      return formattedPlant;
    } catch (error) {
      console.error('Unexpected error fetching individual plant:', error);
      return null;
    } finally {
      fetchInProgressRef.current = false;
      setHasAttemptedDirectFetch(true);
    }
  }, [user?.id]);

  // Check store first, then immediately start direct fetch if not found
  useEffect(() => {
    if (!id || !user?.id) return;

    // First check: look in the store
    if (plants.length > 0) {
      const foundPlant = plants.find(p => p.id === id);
      if (foundPlant) {
        console.log('Found plant in store:', foundPlant.plant_name);
        setPlant(foundPlant);
        setHasAttemptedDirectFetch(true); // Mark as done since we found it
        return;
      }
    }

    // Not in store and store finished loading? Start direct fetch immediately
    if (!isLoading && !hasAttemptedDirectFetch && !fetchInProgressRef.current) {
      console.log('Plant not in store, starting immediate direct fetch');
      fetchIndividualPlant(id);
    }
  }, [id, user?.id, plants, isLoading, hasAttemptedDirectFetch, fetchIndividualPlant]);

  // Also start direct fetch immediately on mount if we have an ID (parallel path)
  useEffect(() => {
    if (id && user?.id && !plant && !hasAttemptedDirectFetch && !fetchInProgressRef.current) {
      // Small delay to let store check happen first, but much faster than before
      const timer = setTimeout(() => {
        if (!plant && !hasAttemptedDirectFetch && !fetchInProgressRef.current) {
          console.log('Starting parallel direct fetch');
          fetchIndividualPlant(id);
        }
      }, 100); // 100ms instead of 2000ms
      return () => clearTimeout(timer);
    }
  }, [id, user?.id, plant, hasAttemptedDirectFetch, fetchIndividualPlant]);

  const space = spaces.find(s => s.id === plant?.space_id);

  // Determine if we're still loading
  const isStillLoading = isLoading || fetchInProgressRef.current || 
    (!plant && !hasAttemptedDirectFetch);

  return {
    id,
    plant,
    space,
    spaces,
    plants,
    isLoading: isStillLoading,
    hasAttemptedDirectFetch
  };
};
