import { supabase } from '@/integrations/supabase/client';
import type { PlantFilters } from '@/types/plantFilters';
import { getCategoryFilterKeywords } from '@/types/plantFilters';
import { escapeLike } from '@/utils/security';

export interface TBPlant {
  plant_id: number;
  scientific_name: string | null;
  common_name: string | null;
  other_names: string[] | null;
  plant_category: string | null;
  native_to: string | null;
  light_preferred: string | null;
  light_tolerable: string | null;
  light_avoid: string | null;
  light_hours_optimal: string | null;
  light_hours_minimum: string | null;
  when_to_water: string | null;
  water_avoid: string | null;
  fertilizer_suitable_types_vegetative_growth: string | null;
  fertilizer_frequency_vegetative_growth: string | null;
  fertilizer_suitable_types_flowering_fruiting: string | null;
  fertilizer_frequency_flowering_fruiting: string | null;
  fertilizer_suitable_types_dormancy: string | null;
  fertilizer_frequency_dormancy: string | null;
  fertilizer_avoid: string | null;
  temperature_min_celsius: string | null;
  temperature_max_celsius: string | null;
  humidity_ideal_range: string | null;
  wind_tolerance: string | null;
  drought_tolerance: string | null;
  indoor_outdoor_suitability: string | null;
  soil_type: string | null;
  soil_drainage: string | null;
  soil_ph: string | null;
  pruning_vegetative_growth: string | null;
  pruning_flowering_fruiting: string | null;
  pruning_dormancy: string | null;
  pruning_avoid: string | null;
  pruning_tips: string | null;
  vegetative_growth_period: string | null;
  flowering_fruiting_period: string | null;
  dormant_period: string | null;
  seed_to_germination_weeks: string | null;
  germination_to_seedling_weeks: string | null;
  seedling_to_juvenile_months: string | null;
  juvenile_to_adult_vegetative_months: string | null;
  adult_vegetative_to_budding_months: string | null;
  budding_to_flowering_months: string | null;
  flowering_to_fruit_set_months: string | null;
  fruit_set_to_ripening_months: string | null;
  ripening_to_maturity_months: string | null;
  total_lifecycle_months: string | null;
  mature_height_cm: string | null;
  mature_width_cm: string | null;
  growth_habit: string | null;
  root_type: string | null;
  toxicity_pets: string | null;
  toxicity_humans: string | null;
  toxicity_notes: string | null;
  planting_seeds_timing: string | null;
  planting_seedlings_timing: string | null;
  planting_mature_timing: string | null;
  hardiness_zone_min: number | null;
  hardiness_zone_max: number | null;
  harvest_timing_by_season: string | null;
  lifecycle_category: string | null;
  special_care_notes: string | null;
  companion_plants: string[] | null;
  pest_resistance: string | null;
  disease_resistance: string | null;
  propagation_methods: string[] | null;
  container_suitable: string | null;
  staking_support_needs: string | null;
  fun_facts: string[] | null;
  default_image: string | null;
}

export interface TBPlantSearchResponse {
  results: TBPlant[];
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    has_more: boolean;
  };
}

export const hybridPlantService = {
  // Get count of plants matching filters
  async getFilteredPlantCount(filters: PlantFilters = {}): Promise<number> {
    try {
      console.log('🔧 [PHASE 1] getFilteredPlantCount with filters:', filters);
      let queryBuilder = supabase
        .from('tb_plants')
        .select('*', { count: 'exact', head: true });

      // Apply filters with proper AND logic between filter types
      // Category filter (OR within keywords)
      if (filters.plant_category) {
        const keywords = getCategoryFilterKeywords(filters.plant_category);
        if (keywords.length > 0) {
          const categoryConditions = keywords
            .map(k => `plant_category.ilike.%${escapeLike(k)}%`)
            .join(',');
          queryBuilder = queryBuilder.or(categoryConditions);
        }
      }
      
      // Watering filter (OR within conditions, AND with category)
      if (filters.watering) {
        const wateringConditions = this.getWateringConditions(filters.watering);
        if (wateringConditions.length > 0) {
          const orConditions = wateringConditions
            .map(c => `when_to_water.ilike.%${escapeLike(c)}%`)
            .join(',');
          queryBuilder = queryBuilder.or(orConditions);
        }
      }
      
      // Light filter (OR within conditions, AND with previous filters)
      if (filters.light_tolerable) {
        const lightConditions = this.getLightToleranceConditions(filters.light_tolerable);
        if (lightConditions.length > 0) {
          const orConditions = lightConditions
            .map(c => `light_tolerable.ilike.%${escapeLike(c)}%`)
            .join(',');
          queryBuilder = queryBuilder.or(orConditions);
        }
      }

      const { count, error } = await queryBuilder;
      
      if (error) throw error;
      console.log('🔧 [PHASE 1] Count result:', count);
      return count || 0;
    } catch (err) {
      console.error('❌ Failed to get plant count:', err);
      return 0;
    }
  },

  // Get suggested alternative filters when no results found
  async getSuggestedFilters(currentFilters: PlantFilters): Promise<Array<{ filters: PlantFilters; count: number; description: string }>> {
    const suggestions: Array<{ filters: PlantFilters; count: number; description: string }> = [];

    try {
      // Try removing each filter individually
      if (currentFilters.plant_category) {
        const filtersWithoutCategory = { ...currentFilters, plant_category: undefined };
        const count = await this.getFilteredPlantCount(filtersWithoutCategory);
        if (count > 0) {
          suggestions.push({
            filters: filtersWithoutCategory,
            count,
            description: 'Without category filter'
          });
        }
      }

      if (currentFilters.watering) {
        const filtersWithoutWatering = { ...currentFilters, watering: undefined };
        const count = await this.getFilteredPlantCount(filtersWithoutWatering);
        if (count > 0) {
          suggestions.push({
            filters: filtersWithoutWatering,
            count,
            description: 'Without watering filter'
          });
        }
      }

      if (currentFilters.light_tolerable) {
        const filtersWithoutLight = { ...currentFilters, light_tolerable: undefined };
        const count = await this.getFilteredPlantCount(filtersWithoutLight);
        if (count > 0) {
          suggestions.push({
            filters: filtersWithoutLight,
            count,
            description: 'Without light filter'
          });
        }
      }

      // Sort by count descending
      suggestions.sort((a, b) => b.count - a.count);

      return suggestions.slice(0, 3); // Return top 3 suggestions
    } catch (err) {
      console.error('❌ Failed to get suggested filters:', err);
      return [];
    }
  },

  async getRandomPlantWithFilters(filters: PlantFilters = {}): Promise<TBPlant | null> {
    console.log(`🎲 [OPTIMIZED] Getting random plant with filters:`, filters);
    const startTime = performance.now();

    try {
      const selectedFields = `
        plant_id, common_name, scientific_name, default_image,
        other_names, lifecycle_category, light_preferred, light_tolerable,
        humidity_ideal_range, fun_facts, hardiness_zone_min, hardiness_zone_max,
        plant_category, when_to_water, indoor_outdoor_suitability,
        toxicity_pets, toxicity_humans, toxicity_notes
      `;

      let queryBuilder = supabase
        .from('tb_plants')
        .select(selectedFields)
        .limit(200); // Increased limit for better sampling

      // Apply ONLY the first available filter at DB level (priority: category → watering → light)
      // This avoids the OR chaining issue between filter groups
      if (filters.plant_category) {
        const keywords = getCategoryFilterKeywords(filters.plant_category);
        if (keywords.length > 0) {
          const categoryConditions = keywords.map(keyword => `plant_category.ilike.%${escapeLike(keyword)}%`).join(',');
          queryBuilder = queryBuilder.or(categoryConditions);
        }
      } else if (filters.watering) {
        const wateringConditions = this.getWateringConditions(filters.watering);
        if (wateringConditions.length > 0) {
          const orConditions = wateringConditions.map(c => `when_to_water.ilike.%${escapeLike(c)}%`).join(',');
          queryBuilder = queryBuilder.or(orConditions);
        }
      } else if (filters.light_tolerable) {
        const lightConditions = this.getLightToleranceConditions(filters.light_tolerable);
        if (lightConditions.length > 0) {
          const orConditions = lightConditions.map(c => `light_tolerable.ilike.%${escapeLike(c)}%`).join(',');
          queryBuilder = queryBuilder.or(orConditions);
        }
      }

      const { data, error } = await queryBuilder;

      if (error) {
        console.error('❌ Error fetching plants:', error);
        return null;
      }

      if (!data || data.length === 0) {
        console.log('🔍 No plants found matching DB filter');
        return null;
      }

      // Shuffle the data for variability across the dataset
      const shuffledData = data.sort(() => Math.random() - 0.5);
      let candidates = shuffledData;

      // Apply ALL active filters client-side (AND logic, no dependencies)
      
      // Category filter - apply if active and wasn't the DB filter
      if (filters.plant_category && candidates.length > 0) {
        const keywords = getCategoryFilterKeywords(filters.plant_category);
        candidates = candidates.filter(plant =>
          keywords.some(keyword =>
            plant.plant_category?.toLowerCase().includes(keyword.toLowerCase())
          )
        );
      }

      // Watering filter - ALWAYS apply if active
      if (filters.watering && candidates.length > 0) {
        const wateringConditions = this.getWateringConditions(filters.watering);
        candidates = candidates.filter(plant =>
          wateringConditions.some(cond =>
            plant.when_to_water?.toLowerCase().includes(cond.toLowerCase())
          )
        );
      }

      // Light filter - ALWAYS apply if active (check both light_tolerable AND light_preferred)
      if (filters.light_tolerable && candidates.length > 0) {
        const lightConditions = this.getLightToleranceConditions(filters.light_tolerable);
        candidates = candidates.filter(plant =>
          lightConditions.some(cond =>
            plant.light_tolerable?.toLowerCase().includes(cond.toLowerCase()) ||
            plant.light_preferred?.toLowerCase().includes(cond.toLowerCase())
          )
        );
      }

      // Return null if no matches after all filters (no fallback)
      if (candidates.length === 0) {
        console.log('🔍 No plants found matching all filters');
        return null;
      }

      // Pick a random plant from filtered candidates
      const randomIndex = Math.floor(Math.random() * candidates.length);
      const selectedPlant = candidates[randomIndex];

      const duration = performance.now() - startTime;
      console.log(`✅ [OPTIMIZED] Found random plant: ${selectedPlant.common_name} in ${duration.toFixed(0)}ms (from ${candidates.length} candidates after filtering ${data.length} fetched)`);
      
      return selectedPlant as unknown as TBPlant;
    } catch (err) {
      console.error('❌ Random plant fetch failed:', err);
      return null;
    }
  },

  async searchPlants(query: string, page: number = 1, filters: PlantFilters = {}): Promise<TBPlantSearchResponse> {
    console.log(`🔍 [PHASE 1] tb_plants search for: "${query}", page: ${page}, filters:`, filters);

    const perPage = 10;
    const from = (page - 1) * perPage;
    const to = from + perPage - 1;

    try {
      let queryBuilder = supabase
        .from('tb_plants')
        .select('*', { count: 'exact' });

      // Add text search if query is provided (using OR for name fields)
      if (query && query.trim()) {
        const safeQuery = escapeLike(query.trim());
        queryBuilder = queryBuilder.or(`common_name.ilike.%${safeQuery}%,scientific_name.ilike.%${safeQuery}%`);
      }

      // Apply filters with proper AND logic
      if (filters.plant_category) {
        const keywords = getCategoryFilterKeywords(filters.plant_category);
        if (keywords.length > 0) {
          const categoryConditions = keywords.map(keyword => `plant_category.ilike.%${escapeLike(keyword)}%`).join(',');
          queryBuilder = queryBuilder.or(categoryConditions);
        }
      }
      
      // Watering filter (AND with category)
      if (filters.watering) {
        const wateringConditions = this.getWateringConditions(filters.watering);
        if (wateringConditions.length > 0) {
          const orConditions = wateringConditions
            .map(c => `when_to_water.ilike.%${escapeLike(c)}%`)
            .join(',');
          queryBuilder = queryBuilder.or(orConditions);
        }
      }
      
      // Light filter (AND with previous)
      if (filters.light_tolerable) {
        const lightConditions = this.getLightToleranceConditions(filters.light_tolerable);
        if (lightConditions.length > 0) {
          const orConditions = lightConditions
            .map(c => `light_tolerable.ilike.%${escapeLike(c)}%`)
            .join(',');
          queryBuilder = queryBuilder.or(orConditions);
        }
      }

      const { data, error, count } = await queryBuilder
        .order('common_name', { ascending: true, nullsFirst: false })
        .range(from, to);

      if (error) {
        console.error('❌ tb_plants search error:', error);
        throw error;
      }

      const results: TBPlant[] = (data || []) as unknown as TBPlant[];
      const total = count || 0;
      const lastPage = Math.max(1, Math.ceil(total / perPage));

      console.log(`✅ Search returned ${results.length} results (${total} total)`);

      return {
        results,
        pagination: {
          current_page: page,
          last_page: lastPage,
          per_page: perPage,
          total,
          has_more: page < lastPage,
        },
      };
    } catch (err) {
      console.error('❌ tb_plants search failed:', err);
      return {
        results: [],
        pagination: {
          current_page: page,
          last_page: 1,
          per_page: perPage,
          total: 0,
          has_more: false,
        },
      };
    }
  },

  // Helper method to map watering filter to database search conditions
  getWateringConditions(wateringLevel: string): string[] {
    switch (wateringLevel) {
      case 'Low':
        return [
          'drought', 'sparse', 'dry completely', 'rarely', 'minimal',
          'allow soil to dry', 'when soil is dry', 'dry between',
          'tolerates dry', 'drought-tolerant', 'infrequent'
        ];
      case 'Moderate':
        return [
          'moderate', 'occasionally', 'top inch', 'top 2-3cm', 'top 1-2 inches',
          'when top', 'dry to the touch', 'evenly moist', 'when soil feels dry',
          'dry between watering', 'moderately moist'
        ];
      case 'Regular':
        return [
          'weekly', 'regularly', 'consistent', 'keep moist',
          'consistently moist', 'regular watering', 'maintain moisture',
          'evenly and moderately moist'
        ];
      case 'High':
        return [
          'frequent', 'daily', 'constantly moist', 'never dry', 'humid',
          'wet soil', 'saturated', 'keep wet', 'aquatic', 'bog',
          'medium to wet', 'consistently wet'
        ];
      default:
        return [];
    }
  },

  // Helper method to map light tolerance filter to database search conditions
  getLightToleranceConditions(lightLevel: string): string[] {
    // Normalize input to handle both emoji-prefixed and plain labels
    const normalized = (lightLevel || '')
      .toLowerCase()
      .replace(/^[^a-z]+/i, '') // Strip leading non-letters (emojis/symbols)
      .trim();

    if (normalized.startsWith('full sun')) {
      return ['full sun', 'direct sun', 'bright sun', '6+ hours', 'bright light'];
    }
    if (normalized.startsWith('partial sun') || normalized.startsWith('partial shade') || normalized.includes('partial')) {
      return ['partial sun', 'partial shade', 'part sun', 'part shade', 'dappled', '2-6 hours', 'morning sun', 'filtered light'];
    }
    if (normalized.startsWith('full shade') || normalized.includes('shade')) {
      return ['full shade', 'deep shade', 'shade', 'indirect', 'low light', 'less than 2 hours'];
    }
    return [];
  }
};
