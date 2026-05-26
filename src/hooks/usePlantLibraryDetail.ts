import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Plant } from "@/types";

export const usePlantLibraryDetail = () => {
  const { plantId } = useParams<{ plantId: string }>();
  const [plant, setPlant] = useState<Plant | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  console.log('🔍 [PLANT DETAIL DEBUG] usePlantLibraryDetail hook initialized');
  console.log('🔍 [PLANT DETAIL DEBUG] plantId from URL params:', plantId);
  console.log('🔍 [PLANT DETAIL DEBUG] plantId type:', typeof plantId);

  useEffect(() => {
    const fetchPlantDetails = async () => {
      console.log('🔍 [PLANT DETAIL DEBUG] fetchPlantDetails called with plantId:', plantId);
      
      if (!plantId) {
        console.error('❌ [PLANT DETAIL ERROR] No plant ID provided in URL params');
        setError("No plant ID provided");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        console.log('🔍 [PLANT DETAIL DEBUG] Starting database query for plantId:', plantId);

        // Fetch all available tb_plants fields
        const { data: species, error: speciesError } = await supabase
          .from('tb_plants')
          .select('*')
          .eq('plant_id', parseInt(plantId))
          .maybeSingle();

        if (speciesError) {
          console.error('❌ [PLANT DETAIL ERROR] Database error fetching plant from tb_plants:', speciesError);
          console.error('❌ [PLANT DETAIL ERROR] Query plantId:', plantId);
          setError('Failed to load plant details');
          return;
        }

        if (!species) {
          console.error('❌ [PLANT DETAIL ERROR] No plant found in database for plantId:', plantId);
          setError('Plant not found');
          return;
        }

        console.log('✅ [PLANT DETAIL DEBUG] Successfully fetched plant from database:', species.common_name);
        console.log('🔍 [PLANT DETAIL DEBUG] Raw plant data from database:', species);

        // Transform tb_plants data to Plant format for compatibility with existing components
        const formattedPlant: Plant = {
          id: `library-${species.plant_id}`, // Use a library prefix to distinguish from user plants
          user_id: '', // Not applicable for library plants
          space_id: '', // Not applicable for library plants
          plant_name: species.common_name || 'Unknown Plant',
          scientific_name: species.scientific_name || '',
          api_plant_id: String(species.plant_id),
          planting_date: new Date().toISOString(),
          is_pinned: false,
          notes: undefined,
          created_at: new Date().toISOString(),
          plant_data: {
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
            indoor: species.container_suitable === 'Yes',
            // Include all the additional tb_plants fields for full detail display
            light_hours_optimal: species.light_hours_optimal,
            light_hours_minimum: species.light_hours_minimum,
            temperature_min_celsius: species.temperature_min_celsius,
            temperature_max_celsius: species.temperature_max_celsius,
            humidity_ideal_range: species.humidity_ideal_range,
            soil_type: species.soil_type,
            soil_drainage: species.soil_drainage,
            soil_ph: species.soil_ph,
            fertilizer_suitable_types_vegetative_growth: species.fertilizer_suitable_types_vegetative_growth,
            fertilizer_frequency_vegetative_growth: species.fertilizer_frequency_vegetative_growth,
            fertilizer_suitable_types_flowering_fruiting: species.fertilizer_suitable_types_flowering_fruiting,
            fertilizer_frequency_flowering_fruiting: species.fertilizer_frequency_flowering_fruiting,
            fertilizer_suitable_types_dormancy: species.fertilizer_suitable_types_dormancy,
            fertilizer_frequency_dormancy: species.fertilizer_frequency_dormancy,
            fertilizer_avoid: species.fertilizer_avoid,
            wind_tolerance: species.wind_tolerance,
            drought_tolerance: species.drought_tolerance,
            indoor_outdoor_suitability: species.indoor_outdoor_suitability,
            pruning_vegetative_growth: species.pruning_vegetative_growth,
            pruning_flowering_fruiting: species.pruning_flowering_fruiting,
            pruning_dormancy: species.pruning_dormancy,
            pruning_avoid: species.pruning_avoid,
            pruning_tips: species.pruning_tips,
            native_to: species.native_to,
            mature_height_cm: species.mature_height_cm,
            mature_width_cm: species.mature_width_cm,
            growth_habit: species.growth_habit,
            root_type: species.root_type,
            lifecycle_category: species.lifecycle_category,
            companion_plants: species.companion_plants,
            pest_resistance: species.pest_resistance,
            disease_resistance: species.disease_resistance,
            propagation_methods: species.propagation_methods,
            container_suitable: species.container_suitable,
            staking_support_needs: species.staking_support_needs,
            fun_facts: species.fun_facts,
            special_care_notes: species.special_care_notes
          }
        };

        console.log('Successfully fetched library plant:', formattedPlant.plant_name);
        setPlant(formattedPlant);
      } catch (error) {
        console.error('Unexpected error fetching library plant:', error);
        setError('An unexpected error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPlantDetails();
  }, [plantId]);

  return {
    plantId,
    plant,
    isLoading,
    error
  };
};