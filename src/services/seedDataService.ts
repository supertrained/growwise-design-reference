
import { supabase } from '@/integrations/supabase/client';

export const seedDataService = {
  async seedUserData(userId: string) {
    try {
      // Create garden location
      const { data: gardenLocationData, error: gardenLocationError } = await supabase
        .from('garden_locations')
        .insert({
          user_id: userId,
          latitude: 37.7749,
          longitude: -122.4194,
          address: 'San Francisco, CA',
          hardiness_zone: '10b'
        })
        .select()
        .single();

      if (gardenLocationError && gardenLocationError.code !== '23505') {
        console.error('Error creating garden location:', gardenLocationError);
        return { gardenLocation: null, spaces: [], plants: [] };
      }

      // Create diverse spaces
      const spacesData = [
        {
          user_id: userId,
          name: 'Kitchen Windowsill',
          is_indoor: true,
          size: 'small_pot',
          pot_type: 'ceramic',
          has_drainage: true,
          room_type: 'kitchen',
          draft_level: 'low',
          overall_light_level: 3,
          window_directions: ['south'],
          light_type: 'partial_shade'
        },
        {
          user_id: userId,
          name: 'Living Room Corner',
          is_indoor: true,
          size: 'large_pot',
          pot_type: 'ceramic',
          has_drainage: true,
          room_type: 'living_room',
          draft_level: 'none',
          overall_light_level: 2,
          window_directions: ['east'],
          light_type: 'partial_shade'
        },
        {
          user_id: userId,
          name: 'Backyard Garden Bed',
          is_indoor: false,
          size: 'medium_area',
          size_dimensions: { width: 24, length: 48 },
          soil_type: 'loam',
          soil_ph: 6.5,
          soil_depth: 2,
          rain_exposure: 'exposed',
          wind_level: 'low',
          sun_exposure: { summer: 7, winter: 5 },
          water_retention: 1,
          light_type: 'full_sun'
        },
        {
          user_id: userId,
          name: 'Patio Container Garden',
          is_indoor: false,
          size: 'large_container',
          container_height: 18,
          container_width: 24,
          container_material: 'ceramic',
          container_has_drainage: true,
          sun_exposure: { summer: 6, winter: 4 },
          wind_level: 'medium',
          light_type: 'full_sun'
        },
        {
          user_id: userId,
          name: 'Herb Garden Window Box',
          is_indoor: false,
          size: 'window_box',
          container_height: 8,
          container_width: 36,
          container_material: 'plastic',
          container_has_drainage: true,
          sun_exposure: { summer: 5, winter: 3 },
          wind_level: 'medium',
          light_type: 'partial_shade'
        }
      ];

      const { data: createdSpaces, error: spacesError } = await supabase
        .from('planting_spaces')
        .insert(spacesData)
        .select();

      if (spacesError) {
        console.error('Error creating spaces:', spacesError);
        return { gardenLocation: gardenLocationData, spaces: [], plants: [] };
      }

      // Build desired species by space
      const desired = [
        { space_id: createdSpaces[0].id, scientific_name: 'Ocimum basilicum' },
        { space_id: createdSpaces[1].id, scientific_name: 'Sansevieria trifasciata' },
        { space_id: createdSpaces[2].id, scientific_name: 'Solanum lycopersicum' },
        { space_id: createdSpaces[3].id, scientific_name: 'Lavandula angustifolia' },
        { space_id: createdSpaces[4].id, scientific_name: 'Fragaria × ananassa' },
        { space_id: createdSpaces[0].id, scientific_name: 'Fragaria × ananassa' },
      ];

      // Resolve species to plant_id from tb_plants
      const names = Array.from(new Set(desired.map(d => d.scientific_name).filter(Boolean)));
      const { data: species, error: speciesError } = await supabase
        .from('tb_plants')
        .select('plant_id, scientific_name, common_name')
        .in('scientific_name', names);

      if (speciesError) {
        console.error('Error fetching species from tb_plants:', speciesError);
      }

      const bySci = new Map((species || []).map(s => [s.scientific_name, s]));

      const insertRows = desired
        .map(d => {
          const sp = bySci.get(d.scientific_name);
          if (!sp) return null;
          return {
            user_id: userId,
            space_id: d.space_id,
            plant_id: sp.plant_id,
            is_pinned: false,
            notes: null,
          };
        })
        .filter(Boolean) as any[];

      if (insertRows.length === 0) {
        return { gardenLocation: gardenLocationData, spaces: createdSpaces, plants: [] };
      }

      const { data: createdPlants, error: plantsError } = await supabase
        .from('user_plants')
        .insert(insertRows)
        .select();

      if (plantsError) {
        console.error('Error creating plants:', plantsError);
        return { gardenLocation: gardenLocationData, spaces: createdSpaces, plants: [] };
      }

      return {
        gardenLocation: gardenLocationData,
        spaces: createdSpaces,
        plants: createdPlants
      };
    } catch (error) {
      console.error('Error seeding user data:', error);
      return { gardenLocation: null, spaces: [], plants: [] };
    }
  }
};
