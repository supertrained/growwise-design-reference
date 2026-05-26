export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      conversations: {
        Row: {
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      feedback: {
        Row: {
          created_at: string
          description: string
          email: string | null
          id: string
          title: string
          type: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          description: string
          email?: string | null
          id?: string
          title: string
          type: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          description?: string
          email?: string | null
          id?: string
          title?: string
          type?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      garden_locations: {
        Row: {
          address: string
          created_at: string
          hardiness_zone: string | null
          id: string
          latitude: number
          longitude: number
          user_id: string
        }
        Insert: {
          address: string
          created_at?: string
          hardiness_zone?: string | null
          id?: string
          latitude: number
          longitude: number
          user_id: string
        }
        Update: {
          address?: string
          created_at?: string
          hardiness_zone?: string | null
          id?: string
          latitude?: number
          longitude?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "garden_locations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string
          context_data: Json | null
          conversation_id: string
          created_at: string
          id: string
          sender: string
        }
        Insert: {
          content: string
          context_data?: Json | null
          conversation_id: string
          created_at?: string
          id?: string
          sender: string
        }
        Update: {
          content?: string
          context_data?: Json | null
          conversation_id?: string
          created_at?: string
          id?: string
          sender?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      plant_library: {
        Row: {
          api_plant_id: string | null
          common_name: string
          created_at: string
          cycle: string | null
          difficulty: string | null
          id: string
          image_url: string | null
          other_names: string[] | null
          plant_data: Json | null
          preferences: Json | null
          scientific_name: string
          source: string | null
          sunlight: string[] | null
          usage_count: number | null
          watering: string | null
        }
        Insert: {
          api_plant_id?: string | null
          common_name: string
          created_at?: string
          cycle?: string | null
          difficulty?: string | null
          id?: string
          image_url?: string | null
          other_names?: string[] | null
          plant_data?: Json | null
          preferences?: Json | null
          scientific_name: string
          source?: string | null
          sunlight?: string[] | null
          usage_count?: number | null
          watering?: string | null
        }
        Update: {
          api_plant_id?: string | null
          common_name?: string
          created_at?: string
          cycle?: string | null
          difficulty?: string | null
          id?: string
          image_url?: string | null
          other_names?: string[] | null
          plant_data?: Json | null
          preferences?: Json | null
          scientific_name?: string
          source?: string | null
          sunlight?: string[] | null
          usage_count?: number | null
          watering?: string | null
        }
        Relationships: []
      }
      plant_notes: {
        Row: {
          content: string
          created_at: string
          id: string
          updated_at: string
          user_id: string
          user_plant_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
          user_plant_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
          user_plant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plant_notes_user_plant_id_fkey"
            columns: ["user_plant_id"]
            isOneToOne: false
            referencedRelation: "user_plants"
            referencedColumns: ["id"]
          },
        ]
      }
      planting_spaces: {
        Row: {
          container_depth: string | null
          container_diameter: string | null
          container_has_drainage: boolean | null
          container_height: number | null
          container_material: string | null
          container_width: number | null
          created_at: string
          display_order: number
          draft_level: string | null
          ground_type: string | null
          has_drainage: boolean | null
          id: string
          irrigation: string | null
          is_humid_room: boolean | null
          is_indoor: boolean
          is_pinned: boolean
          light_distribution: Json | null
          light_type: string | null
          name: string
          overall_light_level: number | null
          pot_type: string | null
          rain_exposure: string | null
          room_type: string | null
          size: string | null
          size_dimensions: Json | null
          slope_grade: number | null
          soil_depth: number | null
          soil_ph: number | null
          soil_type: string | null
          sun_exposure: Json | null
          user_id: string
          water_retention: number | null
          wind_level: string | null
          window_directions: string[] | null
        }
        Insert: {
          container_depth?: string | null
          container_diameter?: string | null
          container_has_drainage?: boolean | null
          container_height?: number | null
          container_material?: string | null
          container_width?: number | null
          created_at?: string
          display_order?: number
          draft_level?: string | null
          ground_type?: string | null
          has_drainage?: boolean | null
          id?: string
          irrigation?: string | null
          is_humid_room?: boolean | null
          is_indoor: boolean
          is_pinned?: boolean
          light_distribution?: Json | null
          light_type?: string | null
          name: string
          overall_light_level?: number | null
          pot_type?: string | null
          rain_exposure?: string | null
          room_type?: string | null
          size?: string | null
          size_dimensions?: Json | null
          slope_grade?: number | null
          soil_depth?: number | null
          soil_ph?: number | null
          soil_type?: string | null
          sun_exposure?: Json | null
          user_id: string
          water_retention?: number | null
          wind_level?: string | null
          window_directions?: string[] | null
        }
        Update: {
          container_depth?: string | null
          container_diameter?: string | null
          container_has_drainage?: boolean | null
          container_height?: number | null
          container_material?: string | null
          container_width?: number | null
          created_at?: string
          display_order?: number
          draft_level?: string | null
          ground_type?: string | null
          has_drainage?: boolean | null
          id?: string
          irrigation?: string | null
          is_humid_room?: boolean | null
          is_indoor?: boolean
          is_pinned?: boolean
          light_distribution?: Json | null
          light_type?: string | null
          name?: string
          overall_light_level?: number | null
          pot_type?: string | null
          rain_exposure?: string | null
          room_type?: string | null
          size?: string | null
          size_dimensions?: Json | null
          slope_grade?: number | null
          soil_depth?: number | null
          soil_ph?: number | null
          soil_type?: string | null
          sun_exposure?: Json | null
          user_id?: string
          water_retention?: number | null
          wind_level?: string | null
          window_directions?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "planting_spaces_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          accessibility_mode: boolean | null
          answer_mode: string | null
          avatar_url: string | null
          created_at: string
          email: string
          first_name: string | null
          id: string
          last_name: string | null
          measurement_preferences: Json | null
          onboarding_completed: boolean | null
          text_size: string | null
          timezone: string | null
        }
        Insert: {
          accessibility_mode?: boolean | null
          answer_mode?: string | null
          avatar_url?: string | null
          created_at?: string
          email: string
          first_name?: string | null
          id: string
          last_name?: string | null
          measurement_preferences?: Json | null
          onboarding_completed?: boolean | null
          text_size?: string | null
          timezone?: string | null
        }
        Update: {
          accessibility_mode?: boolean | null
          answer_mode?: string | null
          avatar_url?: string | null
          created_at?: string
          email?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          measurement_preferences?: Json | null
          onboarding_completed?: boolean | null
          text_size?: string | null
          timezone?: string | null
        }
        Relationships: []
      }
      tb_plants: {
        Row: {
          adult_vegetative_to_budding_months: string | null
          budding_to_flowering_months: string | null
          common_name: string | null
          companion_plants: string[] | null
          container_suitable: string | null
          default_image: string | null
          disease_resistance: string | null
          dormant_period: string | null
          drought_tolerance: string | null
          fertilizer_avoid: string | null
          fertilizer_frequency_dormancy: string | null
          fertilizer_frequency_flowering_fruiting: string | null
          fertilizer_frequency_vegetative_growth: string | null
          fertilizer_suitable_types_dormancy: string | null
          fertilizer_suitable_types_flowering_fruiting: string | null
          fertilizer_suitable_types_vegetative_growth: string | null
          flowering_fruiting_period: string | null
          flowering_to_fruit_set_months: string | null
          fruit_set_to_ripening_months: string | null
          fun_facts: string[] | null
          germination_to_seedling_weeks: string | null
          growth_habit: string | null
          hardiness_zone_max: number | null
          hardiness_zone_min: number | null
          harvest_timing_by_season: string | null
          humidity_ideal_range: string | null
          image_migrated: boolean | null
          image_status: string | null
          indoor_outdoor_suitability: string | null
          juvenile_to_adult_vegetative_months: string | null
          lifecycle_category: string | null
          light_avoid: string | null
          light_hours_minimum: string | null
          light_hours_optimal: string | null
          light_preferred: string | null
          light_tolerable: string | null
          mature_height_cm: string | null
          mature_width_cm: string | null
          native_to: string | null
          other_names: string[] | null
          pest_resistance: string | null
          plant_category: string | null
          plant_id: number
          planting_mature_timing: string | null
          planting_seedlings_timing: string | null
          planting_seeds_timing: string | null
          propagation_methods: string[] | null
          pruning_avoid: string | null
          pruning_dormancy: string | null
          pruning_flowering_fruiting: string | null
          pruning_tips: string | null
          pruning_vegetative_growth: string | null
          ripening_to_maturity_months: string | null
          root_type: string | null
          scientific_name: string | null
          seed_to_germination_weeks: string | null
          seedling_to_juvenile_months: string | null
          soil_drainage: string | null
          soil_ph: string | null
          soil_type: string | null
          special_care_notes: string | null
          staking_support_needs: string | null
          temperature_max_celsius: string | null
          temperature_min_celsius: string | null
          total_lifecycle_months: string | null
          toxicity_humans: string | null
          toxicity_notes: string | null
          toxicity_pets: string | null
          vegetative_growth_period: string | null
          water_avoid: string | null
          when_to_water: string | null
          wind_tolerance: string | null
        }
        Insert: {
          adult_vegetative_to_budding_months?: string | null
          budding_to_flowering_months?: string | null
          common_name?: string | null
          companion_plants?: string[] | null
          container_suitable?: string | null
          default_image?: string | null
          disease_resistance?: string | null
          dormant_period?: string | null
          drought_tolerance?: string | null
          fertilizer_avoid?: string | null
          fertilizer_frequency_dormancy?: string | null
          fertilizer_frequency_flowering_fruiting?: string | null
          fertilizer_frequency_vegetative_growth?: string | null
          fertilizer_suitable_types_dormancy?: string | null
          fertilizer_suitable_types_flowering_fruiting?: string | null
          fertilizer_suitable_types_vegetative_growth?: string | null
          flowering_fruiting_period?: string | null
          flowering_to_fruit_set_months?: string | null
          fruit_set_to_ripening_months?: string | null
          fun_facts?: string[] | null
          germination_to_seedling_weeks?: string | null
          growth_habit?: string | null
          hardiness_zone_max?: number | null
          hardiness_zone_min?: number | null
          harvest_timing_by_season?: string | null
          humidity_ideal_range?: string | null
          image_migrated?: boolean | null
          image_status?: string | null
          indoor_outdoor_suitability?: string | null
          juvenile_to_adult_vegetative_months?: string | null
          lifecycle_category?: string | null
          light_avoid?: string | null
          light_hours_minimum?: string | null
          light_hours_optimal?: string | null
          light_preferred?: string | null
          light_tolerable?: string | null
          mature_height_cm?: string | null
          mature_width_cm?: string | null
          native_to?: string | null
          other_names?: string[] | null
          pest_resistance?: string | null
          plant_category?: string | null
          plant_id?: number
          planting_mature_timing?: string | null
          planting_seedlings_timing?: string | null
          planting_seeds_timing?: string | null
          propagation_methods?: string[] | null
          pruning_avoid?: string | null
          pruning_dormancy?: string | null
          pruning_flowering_fruiting?: string | null
          pruning_tips?: string | null
          pruning_vegetative_growth?: string | null
          ripening_to_maturity_months?: string | null
          root_type?: string | null
          scientific_name?: string | null
          seed_to_germination_weeks?: string | null
          seedling_to_juvenile_months?: string | null
          soil_drainage?: string | null
          soil_ph?: string | null
          soil_type?: string | null
          special_care_notes?: string | null
          staking_support_needs?: string | null
          temperature_max_celsius?: string | null
          temperature_min_celsius?: string | null
          total_lifecycle_months?: string | null
          toxicity_humans?: string | null
          toxicity_notes?: string | null
          toxicity_pets?: string | null
          vegetative_growth_period?: string | null
          water_avoid?: string | null
          when_to_water?: string | null
          wind_tolerance?: string | null
        }
        Update: {
          adult_vegetative_to_budding_months?: string | null
          budding_to_flowering_months?: string | null
          common_name?: string | null
          companion_plants?: string[] | null
          container_suitable?: string | null
          default_image?: string | null
          disease_resistance?: string | null
          dormant_period?: string | null
          drought_tolerance?: string | null
          fertilizer_avoid?: string | null
          fertilizer_frequency_dormancy?: string | null
          fertilizer_frequency_flowering_fruiting?: string | null
          fertilizer_frequency_vegetative_growth?: string | null
          fertilizer_suitable_types_dormancy?: string | null
          fertilizer_suitable_types_flowering_fruiting?: string | null
          fertilizer_suitable_types_vegetative_growth?: string | null
          flowering_fruiting_period?: string | null
          flowering_to_fruit_set_months?: string | null
          fruit_set_to_ripening_months?: string | null
          fun_facts?: string[] | null
          germination_to_seedling_weeks?: string | null
          growth_habit?: string | null
          hardiness_zone_max?: number | null
          hardiness_zone_min?: number | null
          harvest_timing_by_season?: string | null
          humidity_ideal_range?: string | null
          image_migrated?: boolean | null
          image_status?: string | null
          indoor_outdoor_suitability?: string | null
          juvenile_to_adult_vegetative_months?: string | null
          lifecycle_category?: string | null
          light_avoid?: string | null
          light_hours_minimum?: string | null
          light_hours_optimal?: string | null
          light_preferred?: string | null
          light_tolerable?: string | null
          mature_height_cm?: string | null
          mature_width_cm?: string | null
          native_to?: string | null
          other_names?: string[] | null
          pest_resistance?: string | null
          plant_category?: string | null
          plant_id?: number
          planting_mature_timing?: string | null
          planting_seedlings_timing?: string | null
          planting_seeds_timing?: string | null
          propagation_methods?: string[] | null
          pruning_avoid?: string | null
          pruning_dormancy?: string | null
          pruning_flowering_fruiting?: string | null
          pruning_tips?: string | null
          pruning_vegetative_growth?: string | null
          ripening_to_maturity_months?: string | null
          root_type?: string | null
          scientific_name?: string | null
          seed_to_germination_weeks?: string | null
          seedling_to_juvenile_months?: string | null
          soil_drainage?: string | null
          soil_ph?: string | null
          soil_type?: string | null
          special_care_notes?: string | null
          staking_support_needs?: string | null
          temperature_max_celsius?: string | null
          temperature_min_celsius?: string | null
          total_lifecycle_months?: string | null
          toxicity_humans?: string | null
          toxicity_notes?: string | null
          toxicity_pets?: string | null
          vegetative_growth_period?: string | null
          water_avoid?: string | null
          when_to_water?: string | null
          wind_tolerance?: string | null
        }
        Relationships: []
      }
      user_explorer_profiles: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          name: string
          settings: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          icon?: string | null
          id?: string
          name: string
          settings?: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          name?: string
          settings?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_favorites: {
        Row: {
          created_at: string
          id: string
          pinned: boolean
          plant_id: string | null
          space_id: string | null
          tb_plant_id: number | null
          updated_at: string
          user_id: string
          wishlist: boolean
        }
        Insert: {
          created_at?: string
          id?: string
          pinned?: boolean
          plant_id?: string | null
          space_id?: string | null
          tb_plant_id?: number | null
          updated_at?: string
          user_id: string
          wishlist?: boolean
        }
        Update: {
          created_at?: string
          id?: string
          pinned?: boolean
          plant_id?: string | null
          space_id?: string | null
          tb_plant_id?: number | null
          updated_at?: string
          user_id?: string
          wishlist?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "user_favorites_plant_id_fkey"
            columns: ["plant_id"]
            isOneToOne: false
            referencedRelation: "user_plants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_favorites_space_id_fkey"
            columns: ["space_id"]
            isOneToOne: false
            referencedRelation: "planting_spaces"
            referencedColumns: ["id"]
          },
        ]
      }
      user_plants: {
        Row: {
          created_at: string
          custom_image_url: string | null
          custom_plant_name: string | null
          custom_scientific_name: string | null
          id: string
          is_pinned: boolean
          maturity_stage: string | null
          notes: string | null
          plant_id: number
          planting_date: string | null
          space_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          custom_image_url?: string | null
          custom_plant_name?: string | null
          custom_scientific_name?: string | null
          id?: string
          is_pinned?: boolean
          maturity_stage?: string | null
          notes?: string | null
          plant_id: number
          planting_date?: string | null
          space_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          custom_image_url?: string | null
          custom_plant_name?: string | null
          custom_scientific_name?: string | null
          id?: string
          is_pinned?: boolean
          maturity_stage?: string | null
          notes?: string | null
          plant_id?: number
          planting_date?: string | null
          space_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plants_space_id_fkey"
            columns: ["space_id"]
            isOneToOne: false
            referencedRelation: "planting_spaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_plants_plant_id_fkey"
            columns: ["plant_id"]
            isOneToOne: false
            referencedRelation: "tb_plants"
            referencedColumns: ["plant_id"]
          },
        ]
      }
      user_stats: {
        Row: {
          created_at: string
          id: string
          sage_interactions: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          sage_interactions?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          sage_interactions?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_popular_plants: {
        Args: { limit_count?: number }
        Returns: {
          common_name: string
          id: string
          image_url: string
          scientific_name: string
          source: string
          usage_count: number
        }[]
      }
      get_user_stats: {
        Args: { target_user_id: string }
        Returns: {
          sage_interactions: number
          total_plants: number
          wishlist_plants: number
        }[]
      }
      get_user_wishlist_plants: {
        Args: { target_user_id: string }
        Returns: {
          common_name: string
          fun_facts: string[]
          humidity_ideal_range: string
          image_migrated: boolean
          image_status: string
          lifecycle_category: string
          light_preferred: string
          light_tolerable: string
          other_names: string[]
          plant_category: string
          plant_id: number
          scientific_name: string
        }[]
      }
      increment_sage_interactions: {
        Args: { target_user_id: string }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
