
import { useState, useEffect } from 'react';
import { plantDetailsService, PlantSpeciesDetails } from '@/services/plantDetailsService';
import { plantLibraryDataService } from '@/services/plantLibraryDataService';
import { Plant, PlantPreferences } from '@/types';

interface UsePlantDetailsReturn {
  plantDetails: PlantSpeciesDetails | null;
  preferences: PlantPreferences;
  isLoading: boolean;
  error: string | null;
  hasRealData: boolean;
}

export const usePlantDetails = (plant: Plant): UsePlantDetailsReturn => {
  const [plantDetails, setPlantDetails] = useState<PlantSpeciesDetails | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mock preferences as fallback
  const mockPreferences: PlantPreferences = {
    light_requirements: {
      min_hours: 6,
      max_hours: 8,
      types: plant.plant_data?.sunlight || ['Full sun']
    },
    temperature: {
      optimal_min: 18,
      optimal_max: 26,
      tolerance_min: 15,
      tolerance_max: 30
    },
    humidity: {
      optimal: 55,
      min: 40,
      max: 70
    },
    space_size: 'medium' as const,
    indoor_suitable: true,
    outdoor_suitable: true,
    wind_tolerance: 'medium' as const,
    drainage_needs: 'moderate' as const,
    soil_types: ['loam', 'sandy', 'potting_mix'],
    ph_range: {
      min: 6.0,
      max: 7.5,
      optimal: 6.8
    },
    // Remove old nutrients field - now using specific database fields
    when_to_water: 'Water every 2-3 days',
    // Note: Old pruning field removed - now using specific database fields
  };

  useEffect(() => {
    const loadPlantDetails = async () => {
      console.log('🔍 Loading plant details for:', plant.plant_name);
      
      // First priority: Try to transform plant_library.plant_data using the new service
      if (plant.plant_library?.plant_data) {
        const transformedDetails = plantLibraryDataService.transformPlantLibraryData(plant);
        
        if (transformedDetails && plantLibraryDataService.hasRichData(plant)) {
          console.log('✅ Using plant_library.plant_data for:', plant.plant_name);
          setPlantDetails(transformedDetails);
          setError(null);
          return;
        } else {
          console.log('⚠️ Plant library data exists but lacks detailed information, attempting to enrich...');
          // Try to enrich the data if we have the API plant ID
          if (plant.plant_library.api_plant_id) {
            setIsLoading(true);
            try {
              const detailedData = await plantDetailsService.fetchPlantDetails(plant.plant_library.api_plant_id);
              setPlantDetails(detailedData);
              setError(null);
              console.log('✅ Successfully enriched plant data from API');
              return;
            } catch (enrichError) {
              console.warn('⚠️ Failed to enrich plant data from API:', enrichError);
              // Use basic transformed data as fallback
              if (transformedDetails) {
                setPlantDetails(transformedDetails);
                setError(null);
                return;
              }
            } finally {
              setIsLoading(false);
            }
          } else {
            // Use basic transformed data if no API ID available
            if (transformedDetails) {
              setPlantDetails(transformedDetails);
              setError(null);
              return;
            }
          }
        }
      }
      
      // Fallback: Try to fetch from Perenual API if we have an ID
      const perenualId = plant.api_plant_id || plant.plant_data?.id;
      
      if (!perenualId) {
        console.log('❌ No detailed plant data or Perenual ID found for:', plant.plant_name);
        setPlantDetails(null);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        console.log(`🌱 Fetching from Perenual API for ${plant.plant_name} with ID: ${perenualId}`);
        const details = await plantDetailsService.fetchPlantDetails(perenualId.toString());
        setPlantDetails(details);
        console.log('✅ Successfully loaded from Perenual API:', details.common_name);
      } catch (err) {
        console.error('❌ Failed to fetch from Perenual API, no detailed data available:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch plant details');
        setPlantDetails(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadPlantDetails();
  }, [plant.id, plant.plant_library?.plant_data, plant.api_plant_id, plant.plant_data?.id, plant.plant_name, plant.plant_library?.api_plant_id]);

  // Determine if we have real detailed data
  const hasRealData = !!(plantDetails && (
    plantLibraryDataService.hasRichData(plant) ||
    plantDetails.description || 
    plantDetails.preferences || 
    plantDetails.plant_anatomy?.length || 
    plantDetails.care_level
  ));

  return {
    plantDetails,
    preferences: plantDetails?.preferences || mockPreferences,
    isLoading,
    error,
    hasRealData
  };
};
